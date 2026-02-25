export { ClickAnalyticsWorkflow } from "../src/workflow";
import handler from "vinext/server/app-router-entry";

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // Store env globally so route handlers can access it
    (globalThis as any).__env__ = env;
    (globalThis as any).__ctx__ = ctx;
    return handler.fetch(request);
  },
};
