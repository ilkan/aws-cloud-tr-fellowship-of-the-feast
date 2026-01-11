#!/usr/bin/env node

/**
 * Fellowship of the Feast - Oracle Test Script
 * This script tests the Bedrock agent configuration
 */

const { BedrockAgentRuntimeClient, InvokeAgentCommand } = require('@aws-sdk/client-bedrock-agent-runtime');
require('dotenv').config({ path: '.env.local' });

async function testOracle() {
  console.log('🧙‍♂️ Testing Fellowship Oracle...\n');

  // Check environment variables
  const requiredVars = ['BEDROCK_AGENT_ID', 'BEDROCK_AGENT_ALIAS_ID', 'AWS_REGION'];
  const missing = requiredVars.filter(varName => !process.env[varName]);
  
  if (missing.length > 0) {
    console.error('❌ Missing environment variables:', missing.join(', '));
    console.error('Please update your .env.local file with the correct values.\n');
    process.exit(1);
  }

  console.log('✅ Environment variables configured');
  console.log(`📍 Agent ID: ${process.env.BEDROCK_AGENT_ID}`);
  console.log(`📍 Alias ID: ${process.env.BEDROCK_AGENT_ALIAS_ID}`);
  console.log(`📍 Region: ${process.env.AWS_REGION}\n`);

  // Initialize Bedrock client
  const client = new BedrockAgentRuntimeClient({
    region: process.env.AWS_REGION,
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

    const command = new InvokeAgentCommand({
      agentId: process.env.BEDROCK_AGENT_ID,
      agentAliasId: process.env.BEDROCK_AGENT_ALIAS_ID,
      sessionId: `test-oracle-${Date.now()}`,
      inputText: prompt,
    });

    const response = await client.send(command);
    let completion = '';

    // Handle streaming response
    if (response.completion) {
      for await (const chunkEvent of response.completion) {
        const chunk = chunkEvent.chunk;
        if (chunk?.bytes) {
          completion += new TextDecoder('utf-8').decode(chunk.bytes);
        }
      }
    }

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
    } else if (error.message.includes('ResourceNotFound')) {
      console.error('\n💡 Troubleshooting: Verify your agent ID and alias ID are correct');
    } else if (error.message.includes('JSON')) {
      console.error('\n💡 Troubleshooting: The agent may need better instructions or a different model');
    }
    
    console.error('\nFor help, see: scripts/setup-bedrock-manual.md');
    process.exit(1);
  }
}

testOracle().catch(console.error);