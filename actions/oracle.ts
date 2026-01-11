'use server'

import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from '@aws-sdk/client-bedrock-runtime';
import { OracleRequest, OracleResponse, Prophecy } from '@/lib/types';

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || 'us-east-1',
});

export async function invokeOracle(request: OracleRequest): Promise<OracleResponse> {
  const { reviews, venueId } = request;
  
  // Check if there are reviews to analyze
  if (!reviews || reviews.length === 0) {
    return {
      success: true,
      prophecy: {
        vibe: "The Oracle sees no tales from fellow travelers about this establishment.",
        feast: ["house specialties", "seasonal offerings"],
        warning: null
      }
    };
  }
  
  try {
    // Take the last 10 reviews (or all if fewer than 10)
    const reviewTexts = reviews
      .slice(-10)
      .map((r, i) => `Review ${i + 1} (${r.rating}/5): ${r.text}`)
      .join('\n');

    // Create system prompt for gastronomical sage persona
    const prompt = `You are a wise gastronomical sage analyzing restaurant reviews. Based on these reviews, provide a concise summary in JSON format.

Reviews to analyze:
${reviewTexts}

Respond ONLY with valid JSON in this exact format:
{
  "vibe": "One sentence describing the overall atmosphere and dining experience",
  "feast": ["First recommended dish", "Second recommended dish"],
  "warning": "One consistent complaint mentioned across reviews, or null if none"
}

Keep responses concise and helpful. If fewer than 2 dishes are mentioned, suggest general categories like "house specialties" or "seasonal offerings".`;

    const body = {
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    };

    const command = new InvokeModelCommand({
      modelId: "anthropic.claude-3-haiku-20240307-v1:0",
      body: JSON.stringify(body),
      contentType: "application/json",
      accept: "application/json",
    });

    console.log(`Invoking Oracle for venue ${venueId} with ${reviews.length} reviews...`);
    
    const response = await client.send(command);
    
    // Parse the response
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const completion = responseBody.content[0].text;

    console.log('Oracle raw response:', completion);

    // Clean up the response - sometimes it includes extra text
    const jsonMatch = completion.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : completion.trim();

    // Parse JSON response into Prophecy structure
    const prophecy: Prophecy = JSON.parse(jsonString);
    
    // Validate prophecy structure
    if (!prophecy.vibe || !Array.isArray(prophecy.feast) || prophecy.feast.length !== 2) {
      throw new Error('Invalid prophecy structure received from Oracle');
    }

    console.log('Oracle prophecy generated successfully:', prophecy);
    return { success: true, prophecy };
  } catch (error) {
    console.error('Oracle invocation error:', error);
    
    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes('AccessDenied') || error.message.includes('ExpiredToken')) {
        return { 
          success: false, 
          error: 'The Oracle requires proper AWS permissions. Please check your credentials.' 
        };
      }
      if (error.message.includes('ResourceNotFound')) {
        return { 
          success: false, 
          error: 'The Oracle cannot be found. Please verify your Bedrock configuration.' 
        };
      }
      if (error.message.includes('JSON')) {
        return { 
          success: false, 
          error: 'The Oracle speaks in riddles. Please try again.' 
        };
      }
    }
    
    return { 
      success: false, 
      error: 'The Oracle is silent. Please try again later.' 
    };
  }
}