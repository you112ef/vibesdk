#!/bin/bash

# Script to verify Cloudflare API token and get Account ID
# Usage: ./verify-token.sh YOUR_API_TOKEN

if [ -z "$1" ]; then
    echo "Usage: ./verify-token.sh YOUR_API_TOKEN"
    echo "Example: ./verify-token.sh abc123def456..."
    exit 1
fi

API_TOKEN="$1"

echo "🔍 Verifying Cloudflare API token..."
echo "Token: ${API_TOKEN:0:10}..."

# Verify the token
RESPONSE=$(curl -s -X GET "https://api.cloudflare.com/client/v4/user/tokens/verify" \
  -H "Authorization: Bearer $API_TOKEN" \
  -H "Content-Type: application/json")

echo "Response: $RESPONSE"

# Check if verification was successful
if echo "$RESPONSE" | grep -q '"success":true'; then
    echo "✅ API token is valid!"
    
    # Extract account ID
    ACCOUNT_ID=$(echo "$RESPONSE" | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
    if [ ! -z "$ACCOUNT_ID" ]; then
        echo "📋 Account ID: $ACCOUNT_ID"
        echo ""
        echo "You can now set these environment variables:"
        echo "export CLOUDFLARE_API_TOKEN=\"$API_TOKEN\""
        echo "export CLOUDFLARE_ACCOUNT_ID=\"$ACCOUNT_ID\""
        echo ""
        echo "Or update your .prod.vars file with these values."
    else
        echo "⚠️  Could not extract Account ID from response"
    fi
else
    echo "❌ API token verification failed!"
    echo "Please check your token and try again."
    exit 1
fi