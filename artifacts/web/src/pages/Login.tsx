import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

export default function LoginPage() {
  const [, navigate] = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError("");
    if (!email || !password) { setError("Please fill all fields"); return; }
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) navigate("/profile");
    else setError("Invalid credentials. Try buyer@demo.com or seller@demo.com");
  };

  const inputStyle: React.CSSProperties = { width: "100%", padding: "13px 16px", borderRadius: 12, border: "1px solid #E8E0D5", fontSize: 15, fontFamily: "Inter, sans-serif", outline: "none", background: "#fff", boxSizing: "border-box", color: navy };

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => navigate("/")} style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ArrowLeft size={18} color={navy} />
        </button>
        <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Login</div>
      </div>

      <div style={{ padding: "32px 20px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 70, height: 70, background: navy, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: gold }}>M</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: navy }}>Makrana Mart</div>
          <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 4 }}>India's Premier Marble Marketplace</div>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "24px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Demo hint */}
          <div style={{ background: gold + "15", borderRadius: 10, padding: "10px 14px", border: `1px solid ${gold}33` }}>
            <div style={{ fontSize: 12, color: "#6B6B7B", fontFamily: "Inter, sans-serif", lineHeight: 1.5 }}>
              <strong style={{ color: navy }}>Demo:</strong> Use buyer@demo.com or seller@demo.com with any password
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#6B6B7B", marginBottom: 6 }}>Email Address</label>
            <input type="email" style={inputStyle} value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" onKeyDown={e => e.key === "Enter" && submit()} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#6B6B7B", marginBottom: 6 }}>Password</label>
            <div style={{ position: "relative" }}>
              <input type={showPass ? "text" : "password"} style={{ ...inputStyle, paddingRight: 48 }} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" onKeyDown={e => e.key === "Enter" && submit()} />
              <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>
                {showPass ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
              </button>
            </div>
          </div>

          {error && <div style={{ background: "#FEF2F2", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#EF4444", fontFamily: "Inter, sans-serif" }}>{error}</div>}

          <button onClick={submit} disabled={loading} style={{ background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, fontFamily: "Inter, sans-serif" }}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <span style={{ fontSize: 14, color: "#6B6B7B" }}>Don't have an account? </span>
          <button onClick={() => navigate("/register")} style={{ background: "none", border: "none", color: gold, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Register</button>
        </div>
      </div>
    </div>
  );
}
