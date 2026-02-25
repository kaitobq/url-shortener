import type { Workflow } from "cloudflare:workers";

interface Env {
  URL_KV: KVNamespace;
  DB: D1Database;
  CLICK_ANALYTICS: Workflow;
}
