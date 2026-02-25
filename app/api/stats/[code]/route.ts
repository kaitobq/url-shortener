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
    return Response.json({ error: "Code not found" }, { status: 404 });
  }

  const clickCount = await env.URL_KV.get(`clicks:${code}`);

  const { results } = await env.DB.prepare(
    "SELECT clicked_at, user_agent, country, referer FROM clicks WHERE code = ? ORDER BY clicked_at DESC LIMIT 100"
  )
    .bind(code)
    .all();

  return Response.json({
    code,
    url,
    clickCount: clickCount ? parseInt(clickCount, 10) : 0,
    logs: results,
  });
}
