#!/bin/bash

# Fellowship of the Feast - AWS Bedrock Agent Setup Script
# This script helps you create and configure a Bedrock agent for the Oracle functionality

set -e

echo "🧙‍♂️ Fellowship of the Feast - Bedrock Agent Setup"
echo "=================================================="
echo ""

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first:"
    echo "   https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
    exit 1
fi

# Check if AWS CLI is configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS CLI is not configured. Please run 'aws configure' first."
    exit 1
fi

echo "✅ AWS CLI is configured"

# Get current AWS account and region
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
REGION=${AWS_REGION:-us-east-1}

echo "📍 Account ID: $ACCOUNT_ID"
echo "📍 Region: $REGION"
echo ""

# Check if Bedrock is available in the region
echo "🔍 Checking Bedrock availability in $REGION..."
if ! aws bedrock list-foundation-models --region $REGION &> /dev/null; then
    echo "❌ Bedrock is not available in region $REGION"
    echo "   Available regions: us-east-1, us-west-2, eu-west-1, ap-southeast-1, ap-northeast-1"
    exit 1
fi

echo "✅ Bedrock is available in $REGION"
echo ""

# Create IAM role for Bedrock agent
ROLE_NAME="FellowshipBedrockAgentRole"
TRUST_POLICY='{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "bedrock.amazonaws.com"
      },
      "Action": "sts:AssumeRole"
    }
  ]
}'

echo "🔐 Creating IAM role: $ROLE_NAME"
if aws iam get-role --role-name $ROLE_NAME &> /dev/null; then
    echo "✅ Role $ROLE_NAME already exists"
else
    aws iam create-role \
        --role-name $ROLE_NAME \
        --assume-role-policy-document "$TRUST_POLICY" \
        --description "IAM role for Fellowship of the Feast Bedrock Agent"
    
    # Attach necessary policies
    aws iam attach-role-policy \
        --role-name $ROLE_NAME \
        --policy-arn arn:aws:iam::aws:policy/AmazonBedrockFullAccess
    
    echo "✅ Created role $ROLE_NAME"
fi

ROLE_ARN="arn:aws:iam::$ACCOUNT_ID:role/$ROLE_NAME"
echo "📋 Role ARN: $ROLE_ARN"
echo ""

# Wait for role to be available
echo "⏳ Waiting for IAM role to be available..."
sleep 10

# Create Bedrock agent
AGENT_NAME="fellowship-oracle-agent"
AGENT_DESCRIPTION="AI agent for Fellowship of the Feast app that provides restaurant review summaries"

echo "🤖 Creating Bedrock agent: $AGENT_NAME"

# Check if agent already exists
if aws bedrock-agent list-agents --region $REGION --query "agentSummaries[?agentName=='$AGENT_NAME'].agentId" --output text | grep -q .; then
    AGENT_ID=$(aws bedrock-agent list-agents --region $REGION --query "agentSummaries[?agentName=='$AGENT_NAME'].agentId" --output text)
    echo "✅ Agent $AGENT_NAME already exists with ID: $AGENT_ID"
else
    # Create the agent
    AGENT_RESPONSE=$(aws bedrock-agent create-agent \
        --region $REGION \
        --agent-name "$AGENT_NAME" \
        --description "$AGENT_DESCRIPTION" \
        --agent-resource-role-arn "$ROLE_ARN" \
        --foundation-model "anthropic.claude-3-sonnet-20240229-v1:0" \
        --instruction "You are a wise gastronomical sage analyzing restaurant reviews. Provide concise summaries in JSON format with vibe, recommended dishes, and warnings based on customer reviews." \
        --output json)
    
    AGENT_ID=$(echo $AGENT_RESPONSE | jq -r '.agent.agentId')
    echo "✅ Created agent with ID: $AGENT_ID"
fi

# Create agent alias
ALIAS_NAME="fellowship-oracle-alias"
echo "🏷️  Creating agent alias: $ALIAS_NAME"

if aws bedrock-agent list-agent-aliases --region $REGION --agent-id $AGENT_ID --query "agentAliasSummaries[?agentAliasName=='$ALIAS_NAME'].agentAliasId" --output text | grep -q .; then
    ALIAS_ID=$(aws bedrock-agent list-agent-aliases --region $REGION --agent-id $AGENT_ID --query "agentAliasSummaries[?agentAliasName=='$ALIAS_NAME'].agentAliasId" --output text)
    echo "✅ Alias $ALIAS_NAME already exists with ID: $ALIAS_ID"
else
    # Prepare the agent first
    echo "⚙️  Preparing agent..."
    aws bedrock-agent prepare-agent --region $REGION --agent-id $AGENT_ID > /dev/null
    
    # Wait for preparation to complete
    echo "⏳ Waiting for agent preparation..."
    sleep 30
    
    ALIAS_RESPONSE=$(aws bedrock-agent create-agent-alias \
        --region $REGION \
        --agent-id $AGENT_ID \
        --agent-alias-name "$ALIAS_NAME" \
        --description "Alias for Fellowship Oracle agent" \
        --output json)
    
    ALIAS_ID=$(echo $ALIAS_RESPONSE | jq -r '.agentAlias.agentAliasId')
    echo "✅ Created alias with ID: $ALIAS_ID"
fi

echo ""
echo "🎉 Setup Complete!"
echo "=================="
echo ""
echo "Update your .env.local file with these values:"
echo ""
echo "BEDROCK_AGENT_ID=$AGENT_ID"
echo "BEDROCK_AGENT_ALIAS_ID=$ALIAS_ID"
echo "AWS_REGION=$REGION"
echo ""
echo "Your Oracle is ready to provide prophecies! 🔮"
echo ""
echo "Next steps:"
echo "1. Update .env.local with the values above"
echo "2. Restart your development server: npm run dev"
echo "3. Test the Oracle functionality in your app"
echo ""