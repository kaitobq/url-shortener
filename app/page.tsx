"use client";

import { useState } from "react";

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{
    shortUrl: string;
    code: string;
  } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to shorten URL");
        return;
      }
      setResult(data);
      setUrl("");
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;
    await navigator.clipboard.writeText(result.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <h1 style={{ marginBottom: "8px" }}>URL Shortener</h1>
      <p style={{ color: "#666", marginBottom: "24px" }}>
        長い URL を短縮して共有できます
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/very/long/url..."
          style={{
            flex: 1,
            padding: "12px 16px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            outline: "none",
          }}
        />
        <button
          type="submit"
          disabled={loading || !url}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            backgroundColor: "#1a1a2e",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: loading || !url ? "not-allowed" : "pointer",
            opacity: loading || !url ? 0.6 : 1,
          }}
        >
          {loading ? "..." : "短縮"}
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "12px" }}>{error}</p>
      )}

      {result && (
        <div
          style={{
            marginTop: "24px",
            padding: "20px",
            backgroundColor: "#fff",
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
          }}
        >
          <p style={{ margin: "0 0 8px", color: "#666", fontSize: "14px" }}>
            短縮 URL:
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a
              href={result.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "20px",
                color: "#1a1a2e",
                fontWeight: "bold",
                wordBreak: "break-all",
              }}
            >
              {result.shortUrl}
            </a>
            <button
              onClick={handleCopy}
              style={{
                padding: "8px 16px",
                fontSize: "14px",
                backgroundColor: copied ? "#4caf50" : "#e0e0e0",
                color: copied ? "#fff" : "#333",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
