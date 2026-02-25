function generateCode(): string {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

function getEnv(): Env {
  return (globalThis as any).__env__;
}

export async function GET() {
  const env = getEnv();
  const list = await env.URL_KV.list();
  const codes = list.keys
    .map((k) => k.name)
    .filter((name) => !name.startsWith("clicks:"));

  return Response.json({ codes });
}

export async function POST(request: Request) {
  const env = getEnv();

  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const url = body.url;
  if (!url) {
    return Response.json({ error: "url is required" }, { status: 400 });
  }

  try {
    new URL(url);
  } catch {
    return Response.json({ error: "Invalid URL" }, { status: 400 });
  }

  const code = generateCode();
  await env.URL_KV.put(code, url);
  await env.URL_KV.put(`clicks:${code}`, "0");

  const host = new URL(request.url).origin;
  return Response.json({
    code,
    shortUrl: `${host}/${code}`,
    originalUrl: url,
  });
}
