/**
 * Cloudflare Workers Environment Types
 * This file defines the environment bindings for the VibeSDK Worker
 */

export interface Env {
  // Durable Objects
  CodeGenObject: DurableObjectNamespace;
  Sandbox: DurableObjectNamespace;
  DORateLimitStore: DurableObjectNamespace;

  // Storage
  VibecoderStore: KVNamespace;

  // Database (commented out for now)
  // DB: D1Database;

  // R2 Bucket (commented out for now)
  // TEMPLATES_BUCKET: R2Bucket;

  // Cloudflare Services
  IMAGES: any;
  AI: any;
  ASSETS: Fetcher;
  CF_VERSION_METADATA: any;

  // Rate Limiting
  API_RATE_LIMITER: any;
  AUTH_RATE_LIMITER: any;

  // Environment Variables
  TEMPLATES_REPOSITORY: string;
  ALLOWED_EMAIL: string;
  DISPATCH_NAMESPACE: string;
  CLOUDFLARE_AI_GATEWAY: string;
  CUSTOM_DOMAIN: string;
  MAX_SANDBOX_INSTANCES: string;
  SANDBOX_INSTANCE_TYPE: string;

  // API Keys (secrets)
  CLOUDFLARE_API_TOKEN: string;
  CLOUDFLARE_ACCOUNT_ID: string;
  GOOGLE_AI_STUDIO_API_KEY: string;
  ANTHROPIC_API_KEY?: string;
  OPENAI_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
  GROQ_API_KEY?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  JWT_SECRET?: string;
  WEBHOOK_SECRET?: string;
}