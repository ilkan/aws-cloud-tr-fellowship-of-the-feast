# Manual Bedrock Agent Setup Guide

If you prefer to set up the Bedrock agent manually through the AWS Console, follow these steps:

## Prerequisites

1. **AWS Account** with Bedrock access
2. **AWS CLI** configured with appropriate permissions
3. **Bedrock enabled** in your chosen region (us-east-1, us-west-2, eu-west-1, etc.)

## Step 1: Enable Bedrock Models

1. Go to [AWS Bedrock Console](https://console.aws.amazon.com/bedrock/)
2. Navigate to **Model access** in the left sidebar
3. Click **Enable specific models**
4. Enable **Anthropic Claude 3 Sonnet** (recommended) or **Claude 3 Haiku** (faster, cheaper)
5. Wait for model access to be granted (may take a few minutes)

## Step 2: Create IAM Role

1. Go to [IAM Console](https://console.aws.amazon.com/iam/)
2. Click **Roles** → **Create role**
3. Select **AWS service** → **Bedrock**
4. Choose **Bedrock - Agent**
5. Attach policy: **AmazonBedrockFullAccess**
6. Name the role: `FellowshipBedrockAgentRole`
7. Create the role and copy the **Role ARN**

## Step 3: Create Bedrock Agent

1. Go to [Bedrock Console](https://console.aws.amazon.com/bedrock/) → **Agents**
2. Click **Create Agent**
3. Fill in the details:
   - **Agent name**: `fellowship-oracle-agent`
   - **Description**: `AI agent for Fellowship of the Feast app that provides restaurant review summaries`
   - **Agent resource role**: Select the role created in Step 2
   - **Model**: `Anthropic Claude 3 Sonnet` (or your preferred model)

4. **Agent instructions** (copy this exactly):
```
You are a wise gastronomical sage analyzing restaurant reviews. Based on the reviews provided, create a concise summary in JSON format.

Always respond with valid JSON in this exact structure:
{
  "vibe": "One sentence describing the overall atmosphere and dining experience",
  "feast": ["First recommended dish", "Second recommended dish"],
  "warning": "One consistent complaint mentioned across reviews, or null if none"
}

Guidelines:
- Keep responses concise and helpful
- If fewer than 2 dishes are mentioned, suggest general categories like "house specialties" or "seasonal offerings"
- Focus on the most common themes across reviews
- Be objective and balanced in your assessment
```

5. Click **Create Agent**

## Step 4: Create Agent Alias

1. After agent creation, click **Create alias**
2. **Alias name**: `fellowship-oracle-alias`
3. **Description**: `Alias for Fellowship Oracle agent`
4. Click **Create alias**

## Step 5: Update Environment Variables

Copy the following values from the AWS Console:

1. **Agent ID**: Found in the agent details page
2. **Alias ID**: Found in the alias details page
3. **Region**: The AWS region where you created the agent

Update your `.env.local` file:

```bash
# AWS Bedrock Configuration
BEDROCK_AGENT_ID=your_actual_agent_id_here
BEDROCK_AGENT_ALIAS_ID=your_actual_alias_id_here
AWS_REGION=your_aws_region_here
```

## Step 6: Test the Setup

1. Restart your development server: `npm run dev`
2. Navigate to a venue with reviews in your app
3. Click the "Consult the Oracle" button
4. Verify that you receive a prophecy (JSON response with vibe, feast, and warning)

## Troubleshooting

### Common Issues:

1. **"Agent not found" error**:
   - Verify the BEDROCK_AGENT_ID is correct
   - Ensure the agent is in the same region as specified in AWS_REGION

2. **"Access denied" error**:
   - Check that your AWS credentials have Bedrock permissions
   - Verify the IAM role has the correct policies attached

3. **"Model not available" error**:
   - Ensure you've enabled model access in the Bedrock console
   - Wait for model access approval (can take several minutes)

4. **"Invalid JSON response" error**:
   - The agent instructions may need adjustment
   - Check the agent logs in CloudWatch for detailed error messages

### Testing AWS Credentials

Run this command to verify your AWS setup:

```bash
aws bedrock-agent get-agent --agent-id YOUR_AGENT_ID --region YOUR_REGION
```

If this works, your credentials and agent are properly configured.

## Cost Considerations

- **Claude 3 Sonnet**: ~$3 per 1M input tokens, ~$15 per 1M output tokens
- **Claude 3 Haiku**: ~$0.25 per 1M input tokens, ~$1.25 per 1M output tokens

For development and testing, costs should be minimal (< $1/month for typical usage).