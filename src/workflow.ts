import {
  WorkflowEntrypoint,
  WorkflowEvent,
  WorkflowStep,
} from "cloudflare:workers";

export interface ClickAnalyticsParams {
  code: string;
  userAgent: string | null;
  country: string | null;
  referer: string | null;
  timestamp: string;
}

export class ClickAnalyticsWorkflow extends WorkflowEntrypoint<
  Env,
  ClickAnalyticsParams
> {
  async run(event: WorkflowEvent<ClickAnalyticsParams>, step: WorkflowStep) {
    const { code, userAgent, country, referer, timestamp } = event.payload;

    // Step 1: メタデータ整形
    const metadata = await step.do("collect-metadata", async () => {
      return {
        code,
        clickedAt: timestamp,
        userAgent: userAgent || "Unknown",
        country: country || "Unknown",
        referer: referer || "Direct",
      };
    });

    // Step 2: D1にアクセスログ保存
    await step.do("save-to-d1", async () => {
      await this.env.DB.prepare(
        "INSERT INTO clicks (code, clicked_at, user_agent, country, referer) VALUES (?, ?, ?, ?, ?)"
      )
        .bind(
          metadata.code,
          metadata.clickedAt,
          metadata.userAgent,
          metadata.country,
          metadata.referer
        )
        .run();
    });

    // Step 3: KVのクリック数カウンタ更新
    await step.do("increment-counter", async () => {
      const key = `clicks:${metadata.code}`;
      const current = await this.env.URL_KV.get(key);
      const count = current ? parseInt(current, 10) + 1 : 1;
      await this.env.URL_KV.put(key, count.toString());
    });
  }
}
