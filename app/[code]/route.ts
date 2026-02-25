function getEnv(): Env {
  return (globalThis as any).__env__;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const env = getEnv();

  const url = await env.URL_KV.get(code);
  if (!url) {
    return new Response("Not Found", { status: 404 });
  }

  // Workflow起動（非同期、レスポンスをブロックしない）
  try {
    await env.CLICK_ANALYTICS.create({
      params: {
        code,
        userAgent: request.headers.get("user-agent"),
        country: request.headers.get("cf-ipcountry"),
        referer: request.headers.get("referer"),
        timestamp: new Date().toISOString(),
      },
    });
  } catch (e) {
    console.error("Failed to start workflow:", e);
  }

  return Response.redirect(url, 302);
}
