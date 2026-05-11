import { useLocation } from "wouter";

const navy = "#1A1A2E";
const gold = "#C9A84C";

export default function NotFound() {
  const [, navigate] = useLocation();
  return (
    <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F8F6F3", fontFamily: "Inter, sans-serif" }}>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <div style={{ fontSize: 64 }}>🪨</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: navy, marginTop: 16 }}>Page Not Found</div>
        <div style={{ fontSize: 14, color: "#6B6B7B", marginTop: 8 }}>This page doesn't exist in the marketplace</div>
        <button onClick={() => navigate("/")} style={{ marginTop: 24, background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "13px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
          Go Home
        </button>
      </div>
    </div>
  );
}
