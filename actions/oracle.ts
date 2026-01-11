'use server'

import {
  BedrockAgentRuntimeClient,
  InvokeAgentCommand,
} from '@aws-sdk/client-bedrock-agent-runtime';
import { OracleRequest, OracleResponse, Prophecy } from '@/lib/types';

const client = new BedrockAgentRuntimeClient({
  region: process.env.AWS_REGION || 'us-east-1',
});

export async function invokeOracle(request: OracleRequest): Promise<OracleResponse> {
  const { reviews, venueId } = request;
  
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

    const command = new InvokeAgentCommand({
      agentId: process.env.BEDROCK_AGENT_ID!,
      agentAliasId: process.env.BEDROCK_AGENT_ALIAS_ID!,
      sessionId: `oracle-${venueId}-${Date.now()}`,
      inputText: prompt,
    });

    const response = await client.send(command);
    let completion = '';

    // Handle streaming response and aggregate completion
    if (response.completion) {
      for await (const chunkEvent of response.completion) {
        const chunk = chunkEvent.chunk;
        if (chunk?.bytes) {
          completion += new TextDecoder('utf-8').decode(chunk.bytes);
        }
      }
    }

    // Parse JSON response into Prophecy structure
    const prophecy: Prophecy = JSON.parse(completion.trim());
    
    // Validate prophecy structure
    if (!prophecy.vibe || !Array.isArray(prophecy.feast) || prophecy.feast.length !== 2) {
      throw new Error('Invalid prophecy structure received from Oracle');
    }

    return { success: true, prophecy };
  } catch (error) {
    console.error('Oracle invocation error:', error);
    
    // Handle errors gracefully
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return { 
      success: false, 
      error: 'The Oracle is silent. Please try again later.' 
    };
  }
}