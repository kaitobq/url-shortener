export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>URL Shortener</title>
      </head>
      <body
        style={{
          margin: 0,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          backgroundColor: "#f5f5f5",
          color: "#333",
        }}
      >
        <nav
          style={{
            backgroundColor: "#1a1a2e",
            padding: "12px 24px",
            display: "flex",
            gap: "24px",
            alignItems: "center",
          }}
        >
          <a
            href="/"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            URL Shortener
          </a>
          <a
            href="/dashboard"
            style={{ color: "#ccc", textDecoration: "none" }}
          >
            Dashboard
          </a>
        </nav>
        <main style={{ maxWidth: "800px", margin: "0 auto", padding: "32px 16px" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
