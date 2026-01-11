#!/usr/bin/env node

/**
 * Fellowship of the Feast - Direct Bedrock Runtime Oracle Test
 * This script tests the direct Bedrock Runtime integration (bypassing agents)
 */

const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
require('dotenv').config({ path: '.env.local' });

async function testDirectOracle() {
  console.log('🧙‍♂️ Testing Fellowship Oracle (Direct Bedrock Runtime)...\n');

  // Check AWS region
  const region = process.env.AWS_REGION || 'us-east-1';
  console.log(`📍 Region: ${region}\n`);

  // Initialize Bedrock Runtime client
  const client = new BedrockRuntimeClient({
    region: region,
  });

  // Test data - sample restaurant reviews
  const testReviews = [
    "Amazing pasta! The carbonara was perfectly creamy and the service was excellent. 5/5",
    "Great atmosphere but the pizza was a bit cold when it arrived. Still tasty though. 4/5",
    "Best tiramisu I've ever had! The staff was very friendly and knowledgeable. 5/5",
    "Food was good but quite expensive for the portion size. The wine selection was impressive. 3/5",
    "Lovely romantic dinner spot. The seafood risotto was outstanding. Will definitely return! 5/5"
  ];

  const prompt = `You are a wise gastronomical sage analyzing restaurant reviews. Based on these reviews, provide a concise summary in JSON format.

Reviews to analyze:
${testReviews.map((review, i) => `Review ${i + 1}: ${review}`).join('\n')}

Respond ONLY with valid JSON in this exact format:
{
  "vibe": "One sentence describing the overall atmosphere and dining experience",
  "feast": ["First recommended dish", "Second recommended dish"],
  "warning": "One consistent complaint mentioned across reviews, or null if none"
}

Keep responses concise and helpful. If fewer than 2 dishes are mentioned, suggest general categories like "house specialties" or "seasonal offerings".`;

  try {
    console.log('🔮 Consulting the Oracle...\n');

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

    const response = await client.send(command);
    
    // Parse the response
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const completion = responseBody.content[0].text;

    console.log('📜 Raw Oracle Response:');
    console.log(completion);
    console.log('\n' + '='.repeat(50) + '\n');

    // Try to parse JSON
    const jsonMatch = completion.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : completion.trim();
    
    const prophecy = JSON.parse(jsonString);
    
    console.log('🎉 Oracle Test Successful!');
    console.log('📊 Parsed Prophecy:');
    console.log(`   Vibe: ${prophecy.vibe}`);
    console.log(`   Feast: ${prophecy.feast.join(', ')}`);
    console.log(`   Warning: ${prophecy.warning || 'None'}`);
    console.log('\n✅ Your Oracle is ready to provide prophecies in the app!');

  } catch (error) {
    console.error('❌ Oracle Test Failed:');
    console.error(error.message);
    
    if (error.message.includes('AccessDenied')) {
      console.error('\n💡 Troubleshooting: Check your AWS credentials and IAM permissions');
    } else if (error.message.includes('ValidationException')) {
      console.error('\n💡 Troubleshooting: Model may not be available in your region');
    } else if (error.message.includes('JSON')) {
      console.error('\n💡 Troubleshooting: The model response was not valid JSON');
    }
    
    console.error('\nFor help, see: scripts/setup-bedrock-manual.md');
    process.exit(1);
  }
}

testDirectOracle().catch(console.error);