"use client";

import { useEffect, useState } from "react";

interface ClickLog {
  clicked_at: string;
  user_agent: string;
  country: string;
  referer: string;
}

interface UrlStats {
  code: string;
  url: string;
  clickCount: number;
  logs: ClickLog[];
}

export default function DashboardPage() {
  const [codes, setCodes] = useState<string[]>([]);
  const [stats, setStats] = useState<Record<string, UrlStats>>({});
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCodes();
  }, []);

  async function loadCodes() {
    setLoading(true);
    try {
      const res = await fetch("/api/shorten", { method: "GET" });
      if (res.ok) {
        const data = await res.json();
        setCodes(data.codes || []);
        // 各コードの統計を取得
        for (const code of data.codes || []) {
          loadStats(code);
        }
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  async function loadStats(code: string) {
    try {
      const res = await fetch(`/api/stats/${code}`);
      if (res.ok) {
        const data = await res.json();
        setStats((prev) => ({ ...prev, [code]: data }));
      }
    } catch {
      // ignore
    }
  }

  const selected = selectedCode ? stats[selectedCode] : null;

  return (
    <div>
      <h1 style={{ marginBottom: "8px" }}>Dashboard</h1>
      <p style={{ color: "#666", marginBottom: "24px" }}>
        短縮 URL のクリック統計
      </p>

      {loading && <p>Loading...</p>}

      {!loading && codes.length === 0 && (
        <p style={{ color: "#999" }}>
          まだ短縮 URL がありません。
          <a href="/" style={{ color: "#1a1a2e" }}>
            トップページ
          </a>
          で URL を短縮してください。
        </p>
      )}

      {codes.length > 0 && (
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
            overflow: "hidden",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "14px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f9f9f9" }}>
                <th style={thStyle}>Code</th>
                <th style={thStyle}>URL</th>
                <th style={thStyle}>Clicks</th>
                <th style={thStyle}>Details</th>
              </tr>
            </thead>
            <tbody>
              {codes.map((code) => {
                const s = stats[code];
                return (
                  <tr key={code} style={{ borderTop: "1px solid #eee" }}>
                    <td style={tdStyle}>
                      <code>{code}</code>
                    </td>
                    <td
                      style={{
                        ...tdStyle,
                        maxWidth: "300px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {s?.url || "..."}
                    </td>
                    <td style={tdStyle}>
                      <strong>{s?.clickCount ?? "..."}</strong>
                    </td>
                    <td style={tdStyle}>
                      <button
                        onClick={() =>
                          setSelectedCode(
                            selectedCode === code ? null : code
                          )
                        }
                        style={{
                          padding: "4px 12px",
                          fontSize: "13px",
                          backgroundColor:
                            selectedCode === code ? "#1a1a2e" : "#e0e0e0",
                          color: selectedCode === code ? "#fff" : "#333",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        {selectedCode === code ? "Close" : "View"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div
          style={{
            marginTop: "24px",
            backgroundColor: "#fff",
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
            padding: "20px",
          }}
        >
          <h2 style={{ margin: "0 0 4px", fontSize: "18px" }}>
            <code>{selected.code}</code> - Access Logs
          </h2>
          <p style={{ margin: "0 0 16px", color: "#666", fontSize: "13px" }}>
            {selected.url}
          </p>

          {selected.logs.length === 0 ? (
            <p style={{ color: "#999" }}>No access logs yet.</p>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "13px",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f9f9f9" }}>
                  <th style={thStyle}>Time</th>
                  <th style={thStyle}>Country</th>
                  <th style={thStyle}>Referer</th>
                  <th style={thStyle}>User Agent</th>
                </tr>
              </thead>
              <tbody>
                {selected.logs.map((log, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #eee" }}>
                    <td style={tdStyle}>
                      {new Date(log.clicked_at).toLocaleString()}
                    </td>
                    <td style={tdStyle}>{log.country}</td>
                    <td style={tdStyle}>{log.referer}</td>
                    <td
                      style={{
                        ...tdStyle,
                        maxWidth: "200px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {log.user_agent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: "10px 14px",
  textAlign: "left",
  fontWeight: 600,
};

const tdStyle: React.CSSProperties = {
  padding: "10px 14px",
};
