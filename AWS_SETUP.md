# AWS Bedrock Setup for Fellowship of the Feast

This guide will help you set up AWS Bedrock to power the Oracle functionality in Fellowship of the Feast.

## Overview

The Oracle uses AWS Bedrock agents to analyze restaurant reviews and provide AI-generated summaries called "Prophecies". The setup involves:

1. **AWS Account Setup** - Configure AWS credentials and Bedrock access
2. **Bedrock Agent Creation** - Create an AI agent for review analysis
3. **Environment Configuration** - Update your app with the agent details
4. **Testing** - Verify everything works correctly

## Quick Setup (Automated)

If you have AWS CLI configured, use our automated setup script:

```bash
# Make sure AWS CLI is configured
aws configure

# Run the setup script
./scripts/setup-bedrock-agent.sh

# Test the configuration
node scripts/test-oracle.js
```

The script will:
- Create the necessary IAM role
- Set up a Bedrock agent with proper instructions
- Create an agent alias
- Provide you with the configuration values

## Manual Setup

If you prefer to set up manually or the script doesn't work, follow the [Manual Setup Guide](scripts/setup-bedrock-manual.md).

## Prerequisites

### 1. AWS Account
- Active AWS account with billing enabled
- Access to AWS Bedrock service
- Appropriate IAM permissions

### 2. AWS CLI
Install and configure the AWS CLI:

```bash
# Install AWS CLI (macOS)
brew install awscli

# Configure with your credentials
aws configure
```

You'll need:
- AWS Access Key ID
- AWS Secret Access Key
- Default region (recommend: us-east-1)
- Output format (json)

### 3. Bedrock Model Access
Enable model access in the AWS Bedrock console:

1. Go to [AWS Bedrock Console](https://console.aws.amazon.com/bedrock/)
2. Navigate to **Model access**
3. Enable **Anthropic Claude 3 Sonnet** (recommended)
4. Wait for approval (usually instant)

## Configuration

After setup, update your `.env.local` file:

```bash
# AWS Bedrock Configuration
BEDROCK_AGENT_ID=your_agent_id_here
BEDROCK_AGENT_ALIAS_ID=your_alias_id_here
AWS_REGION=us-east-1

# Optional: Direct credentials (not recommended for production)
# AWS_ACCESS_KEY_ID=your_access_key
# AWS_SECRET_ACCESS_KEY=your_secret_key
```

## Testing

Test your setup with the provided script:

```bash
node scripts/test-oracle.js
```

Expected output:
```
🧙‍♂️ Testing Fellowship Oracle...

✅ Environment variables configured
📍 Agent ID: ABCD1234...
📍 Alias ID: EFGH5678...
📍 Region: us-east-1

🔮 Consulting the Oracle...

🎉 Oracle Test Successful!
📊 Parsed Prophecy:
   Vibe: A charming Italian restaurant with excellent pasta and friendly service
   Feast: carbonara, seafood risotto
   Warning: Some dishes may arrive cold

✅ Your Oracle is ready to provide prophecies in the app!
```

## Troubleshooting

### Common Issues

#### 1. "AccessDenied" Error
**Problem**: AWS credentials don't have sufficient permissions.

**Solution**:
- Ensure your AWS user has `AmazonBedrockFullAccess` policy
- Check that your credentials are correctly configured: `aws sts get-caller-identity`

#### 2. "ResourceNotFound" Error
**Problem**: Agent ID or Alias ID is incorrect.

**Solution**:
- Verify the IDs in the AWS Bedrock console
- Ensure you're using the correct region
- Check that the agent is in "Prepared" status

#### 3. "Model not available" Error
**Problem**: Bedrock model access not enabled.

**Solution**:
- Go to Bedrock console → Model access
- Enable Anthropic Claude 3 Sonnet
- Wait for approval (can take a few minutes)

#### 4. "Invalid JSON response" Error
**Problem**: Agent is not following instructions properly.

**Solution**:
- Check the agent instructions in the Bedrock console
- Try using a different model (Claude 3 Haiku vs Sonnet)
- Review CloudWatch logs for detailed error messages

### Debug Commands

```bash
# Check AWS credentials
aws sts get-caller-identity

# List available Bedrock models
aws bedrock list-foundation-models --region us-east-1

# Check your agent status
aws bedrock-agent get-agent --agent-id YOUR_AGENT_ID --region us-east-1

# Test agent directly
aws bedrock-agent-runtime invoke-agent \
  --agent-id YOUR_AGENT_ID \
  --agent-alias-id YOUR_ALIAS_ID \
  --session-id test-session \
  --input-text "Test message" \
  --region us-east-1
```

## Cost Considerations

### Bedrock Pricing (as of 2024)
- **Claude 3 Sonnet**: ~$3 per 1M input tokens, ~$15 per 1M output tokens
- **Claude 3 Haiku**: ~$0.25 per 1M input tokens, ~$1.25 per 1M output tokens

### Typical Usage
- Each Oracle consultation uses ~500-1000 tokens
- For development/testing: < $1/month
- For production with moderate traffic: $5-20/month

### Cost Optimization
- Use Claude 3 Haiku for development (faster, cheaper)
- Use Claude 3 Sonnet for production (better quality)
- Implement caching for repeated queries
- Set up billing alerts in AWS

## Security Best Practices

### 1. IAM Roles (Recommended)
Use IAM roles instead of access keys when possible:
- For EC2: Attach IAM role to instance
- For Lambda: Use execution role
- For local development: Use AWS CLI profiles

### 2. Environment Variables
Never commit AWS credentials to version control:
- Use `.env.local` for local development
- Use environment variables in production
- Consider AWS Secrets Manager for sensitive data

### 3. Least Privilege
Grant minimal necessary permissions:
- Use `AmazonBedrockAgentRuntimeServiceRolePolicy` instead of full access
- Restrict to specific agents/models if possible
- Regularly audit permissions

## Support

If you encounter issues:

1. **Check the logs**: Look at browser console and server logs
2. **Test the setup**: Run `node scripts/test-oracle.js`
3. **Review AWS CloudWatch**: Check for detailed error messages
4. **Verify configuration**: Ensure all environment variables are set correctly

For AWS-specific issues, consult the [AWS Bedrock Documentation](https://docs.aws.amazon.com/bedrock/).