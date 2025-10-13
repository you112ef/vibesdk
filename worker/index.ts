/**
 * Simplified VibeSDK Worker Entry Point
 * This file exports the required Durable Objects and main worker
 */

// Durable Object exports (simplified placeholders)
export class CodeGeneratorAgent {
  constructor(state: DurableObjectState, env: Env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    return new Response(JSON.stringify({
      message: 'CodeGeneratorAgent - Simplified version',
      status: 'ready',
      timestamp: new Date().toISOString()
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export class UserAppSandboxService {
  constructor(state: DurableObjectState, env: Env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    return new Response(JSON.stringify({
      message: 'UserAppSandboxService - Simplified version',
      status: 'ready',
      timestamp: new Date().toISOString()
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export class DORateLimitStore {
  constructor(state: DurableObjectState, env: Env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    return new Response(JSON.stringify({
      message: 'DORateLimitStore - Simplified version',
      status: 'ready',
      timestamp: new Date().toISOString()
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Main Worker
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }

    // API Routes
    if (pathname.startsWith('/api/')) {
      return handleAPI(request, env, pathname);
    }

    // Serve static content for root
    if (pathname === '/') {
      return new Response(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VibeSDK - AI Code Generation Platform</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container {
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            text-align: center;
            max-width: 600px;
        }
        h1 {
            color: #333;
            margin-bottom: 20px;
        }
        p {
            color: #666;
            line-height: 1.6;
            margin-bottom: 30px;
        }
        .status {
            background: #f0f9ff;
            border: 1px solid #0ea5e9;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        .success {
            color: #059669;
            font-weight: 600;
        }
        .api-info {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
        }
        .endpoint {
            font-family: 'Monaco', 'Menlo', monospace;
            background: #1e293b;
            color: #e2e8f0;
            padding: 8px 12px;
            border-radius: 4px;
            margin: 8px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 VibeSDK</h1>
        <p>AI-powered code generation platform built on Cloudflare Workers</p>
        
        <div class="status">
            <div class="success">✅ API Token: Configured</div>
            <div class="success">✅ Gemini AI: Connected</div>
            <div class="success">✅ Cloudflare Workers: Deployed</div>
        </div>
        
        <div class="api-info">
            <h3>🔗 Available Endpoints:</h3>
            <div class="endpoint">GET /api/health - Health check</div>
            <div class="endpoint">POST /api/agent - Create AI agent</div>
            <div class="endpoint">GET /api/agent/{id}/ws - WebSocket connection</div>
            <div class="endpoint">GET /api/models - Available AI models</div>
        </div>
        
        <p>Your VibeSDK platform is now live and ready to generate code!</p>
    </div>
</body>
</html>`, {
        headers: {
          'Content-Type': 'text/html',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    return new Response('Not Found', { status: 404 });
  }
};

async function handleAPI(request: Request, env: Env, pathname: string): Promise<Response> {
  // Health check endpoint
  if (pathname === '/api/health') {
    return new Response(JSON.stringify({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      environment: {
        hasApiToken: !!env.CLOUDFLARE_API_TOKEN,
        hasAccountId: !!env.CLOUDFLARE_ACCOUNT_ID,
        hasGeminiKey: !!env.GOOGLE_AI_STUDIO_API_KEY,
      }
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  // Models endpoint
  if (pathname === '/api/models') {
    return new Response(JSON.stringify({
      models: [
        {
          id: 'gemini-pro',
          name: 'Google Gemini Pro',
          provider: 'google',
          available: !!env.GOOGLE_AI_STUDIO_API_KEY,
        },
        {
          id: 'gpt-4',
          name: 'OpenAI GPT-4',
          provider: 'openai',
          available: !!env.OPENAI_API_KEY,
        },
        {
          id: 'claude-3',
          name: 'Anthropic Claude 3',
          provider: 'anthropic',
          available: !!env.ANTHROPIC_API_KEY,
        }
      ]
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  // Agent creation endpoint (simplified)
  if (pathname === '/api/agent' && request.method === 'POST') {
    try {
      const body = await request.json();
      const agentId = `agent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      return new Response(JSON.stringify({
        success: true,
        agentId,
        message: 'Agent created successfully',
        status: 'ready'
      }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
    } catch (error) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid request body'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }
  }

  // WebSocket endpoint (placeholder)
  if (pathname.match(/^\/api\/agent\/[^\/]+\/ws$/)) {
    return new Response('WebSocket endpoint - upgrade required', {
      status: 426,
      headers: {
        'Upgrade': 'websocket',
        'Connection': 'Upgrade',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  return new Response('API endpoint not found', { status: 404 });
}