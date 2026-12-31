import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

// `||`, not `??`: docker compose passes an unset variable through as an empty
// string, and an empty string must fall back to the default just like a missing one.
export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  // Health-check port for the background worker process (src/worker.ts).
  // Separate from PORT so worker and API can share one .env on one host.
  workerPort: Number(process.env.WORKER_PORT || 4100),
  /** Reverse proxies in front of the API. 0 = reached directly. Behind nginx it
   *  must be 1, or every visitor appears to come from nginx's own address and
   *  the whole platform shares a single login rate limit. */
  trustProxyHops: Number(process.env.TRUST_PROXY_HOPS || 0),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',

  supabaseUrl: required('SUPABASE_URL'),
  /** Address BROWSERS reach Supabase at. In Docker the API talks to
   *  http://kong:8000, which exists only inside the Docker network, so links
   *  handed to a browser must use this one instead. */
  supabasePublicUrl: process.env.SUPABASE_PUBLIC_URL || required('SUPABASE_URL'),
  supabaseAnonKey: required('SUPABASE_ANON_KEY'),
  supabaseServiceKey: required('SUPABASE_SERVICE_KEY'),
  // Must match the local Supabase stack's GOTRUE_JWT_SECRET (see `supabase status`)
  // so hand-minted PIN-login tokens verify identically to GoTrue-issued ones.
  supabaseJwtSecret: required('SUPABASE_JWT_SECRET'),

  // ── Chat-completion provider ──────────────────────────────
  // With CLOUD_AI_API_KEY set, chat/grading/vision calls go to this
  // OpenAI-compatible endpoint (OpenRouter, Gemini, DeepSeek, Groq — or
  // later the org's own vLLM server, which speaks the same protocol).
  // Without it, everything runs on the local Ollama daemon as before.
  cloudAiBaseUrl: process.env.CLOUD_AI_BASE_URL || '',
  cloudAiApiKey: process.env.CLOUD_AI_API_KEY || '',
  // CLOUD_AI_API_KEY may be a comma-separated list — some free-tier providers
  // (Ollama Cloud included) rate-limit per key/account, not per app, so
  // several free keys round-robinned go further than one. lib/ai.ts rotates
  // to the next key on a 429/quota response instead of failing the request.
  get cloudAiApiKeys(): string[] {
    return this.cloudAiApiKey
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
  },

  // Per-task model tiers (see lib/ai.ts): the tutor optimizes for speed and
  // volume; grading/question-gen are rare, async, and accuracy-critical;
  // vision needs a multimodal model. Unset tiers fall back to AI_CHAT_MODEL.
  aiChatModel: process.env.AI_CHAT_MODEL || process.env.OLLAMA_CHAT_MODEL || 'gpt-oss:20b-cloud',
  /** Chat model on the local daemon, used when the cloud provider fails. */
  ollamaChatModel: process.env.OLLAMA_CHAT_MODEL || 'gpt-oss:20b-cloud',
  get aiGradingModel() {
    return process.env.AI_GRADING_MODEL || this.aiChatModel;
  },
  get aiQgenModel() {
    return process.env.AI_QGEN_MODEL || this.aiGradingModel;
  },
  get aiVisionModel() {
    return process.env.AI_VISION_MODEL || this.aiChatModel;
  },

  // ── Ollama (embeddings always; chat fallback when no cloud key) ──
  ollamaUrl: process.env.OLLAMA_URL || 'http://127.0.0.1:11434',
  ollamaEmbedModel: process.env.OLLAMA_EMBED_MODEL || 'mxbai-embed-large',

  // Shared AI gate across API replicas. Empty = in-process fallback only.
  redisUrl: process.env.REDIS_URL || '',
  aiChatMaxGlobal: Number(process.env.AI_CHAT_MAX_GLOBAL || 30),
  aiChatMaxPerSchool: Number(process.env.AI_CHAT_MAX_PER_SCHOOL || 12),
  aiChatMaxPerStudent: Number(process.env.AI_CHAT_MAX_PER_STUDENT || 1),
  aiVisionMaxGlobal: Number(process.env.AI_VISION_MAX_GLOBAL || 8),
  aiVisionMaxPerSchool: Number(process.env.AI_VISION_MAX_PER_SCHOOL || 4),
  aiVisionMaxPerStudent: Number(process.env.AI_VISION_MAX_PER_STUDENT || 1),
  aiSlotTtlSec: Number(process.env.AI_SLOT_TTL_SEC || 180),

  // ── Transactional email (credential mails etc.) ───────────
  // Unset SMTP_HOST disables sending entirely — credentials are still
  // shown once in the UI, so email is an enhancement, never a dependency.
  // Local dev: Supabase's Mailpit accepts SMTP on 54325 (UI at :54324).
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  smtpFrom: process.env.SMTP_FROM || 'EduAI <no-reply@eduai.local>',
  // Where a school admin's "Reply" actually lands. Falls back to SMTP_FROM
  // if unset, so this is opt-in — set it when the From address shouldn't
  // also be the inbox that receives replies (e.g. a no-reply From with a
  // monitored support address for replies).
  smtpReplyTo: process.env.SMTP_REPLY_TO || '',
  // Public URL of the frontend, used for links inside emails.
  appUrl: process.env.APP_URL || process.env.FRONTEND_URL || 'http://localhost:5173',
};
