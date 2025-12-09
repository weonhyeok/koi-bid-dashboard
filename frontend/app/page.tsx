"use client";

import { useEffect, useState } from "react";

type Bid = {
  bid_id: number;
  country: string;
  budget_usd: number;
  num_bidders: number;
  winner: string;
  year: number;
};

type BidStats = {
  total_bids: number;
  avg_budget_usd: number;
  avg_num_bidders: number;
  top_countries: string[];
};

export default function HomePage() {
  const [bids, setBids] = useState<Bid[]>([]);
  const [stats, setStats] = useState<BidStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    async function fetchData() {
      try {
        const [bidsRes, statsRes] = await Promise.all([
          fetch(`${base}/bids`),
          fetch(`${base}/stats`),
        ]);
        const bidsData = await bidsRes.json();
        const statsData = await statsRes.json();
        setBids(bidsData);
        setStats(statsData);
      } catch (err) {
        console.error("API error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <main style={{ padding: 32 }}>Loading...</main>;
  }

  return (
    <main style={{ padding: 32, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>
        KOICA 입찰 대시보드 (예시)
      </h1>

      {/* 요약 통계 카드 */}
      {stats && (
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div style={cardStyle}>
            <h2 style={cardTitle}>총 입찰 건수</h2>
            <p style={cardValue}>{stats.total_bids}</p>
          </div>
          <div style={cardStyle}>
            <h2 style={cardTitle}>평균 예산(USD)</h2>
            <p style={cardValue}>
              {stats.avg_budget_usd.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          <div style={cardStyle}>
            <h2 style={cardTitle}>평균 경쟁업체 수</h2>
            <p style={cardValue}>
              {stats.avg_num_bidders.toFixed(1)}
            </p>
          </div>
          <div style={cardStyle}>
            <h2 style={cardTitle}>상위 국가</h2>
            <p style={cardValue}>{stats.top_countries.join(", ")}</p>
          </div>
        </section>
      )}

      {/* 입찰 리스트 테이블 */}
      <section>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>입찰 목록</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 14,
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>국가</th>
              <th style={thStyle}>연도</th>
              <th style={thStyle}>예산(USD)</th>
              <th style={thStyle}>경쟁업체 수</th>
              <th style={thStyle}>낙찰업체</th>
            </tr>
          </thead>
          <tbody>
            {bids.map((b) => (
              <tr key={b.bid_id}>
                <td style={tdStyle}>{b.bid_id}</td>
                <td style={tdStyle}>{b.country}</td>
                <td style={tdStyle}>{b.year}</td>
                <td style={tdStyle}>
                  {b.budget_usd.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </td>
                <td style={tdStyle}>{b.num_bidders}</td>
                <td style={tdStyle}>{b.winner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

const cardStyle: React.CSSProperties = {
  padding: 16,
  borderRadius: 12,
  border: "1px solid #ddd",
  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  backgroundColor: "#fff",
};

const cardTitle: React.CSSProperties = {
  fontSize: 14,
  color: "#666",
  marginBottom: 8,
};

const cardValue: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 600,
};

const thStyle: React.CSSProperties = {
  borderBottom: "1px solid #ccc",
  textAlign: "left",
  padding: "8px 4px",
};

const tdStyle: React.CSSProperties = {
  borderBottom: "1px solid #eee",
  padding: "8px 4px",
};
