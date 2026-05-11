import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../context/AuthContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

export default function RegisterPage() {
  const [, navigate] = useLocation();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "buyer" as UserRole, businessName: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    setError("");
    if (!form.name || !form.email || !form.phone || !form.password) { setError("Please fill all required fields"); return; }
    setLoading(true);
    await register(form);
    setLoading(false);
    navigate("/profile");
  };

  const inputStyle: React.CSSProperties = { width: "100%", padding: "13px 16px", borderRadius: 12, border: "1px solid #E8E0D5", fontSize: 15, fontFamily: "Inter, sans-serif", outline: "none", background: "#fff", boxSizing: "border-box", color: navy };
  const labelStyle: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 600, color: "#6B6B7B", marginBottom: 6 };

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => navigate("/login")} style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ArrowLeft size={18} color={navy} />
        </button>
        <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Create Account</div>
      </div>

      <div style={{ padding: "24px 20px" }}>
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "24px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Role Selection */}
          <div>
            <label style={labelStyle}>I am a *</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["buyer", "🛒 Buyer", "I want to source stone"], ["seller", "🏭 Supplier", "I want to sell stone"]].map(([r, lbl, sub]) => (
                <button key={r} onClick={() => setForm(f => ({ ...f, role: r as UserRole }))} style={{ background: form.role === r ? navy : "#fff", border: `2px solid ${form.role === r ? navy : "#E8E0D5"}`, borderRadius: 12, padding: "12px 10px", cursor: "pointer", textAlign: "left" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: form.role === r ? "#fff" : navy, fontFamily: "Inter, sans-serif" }}>{lbl}</div>
                  <div style={{ fontSize: 10, color: form.role === r ? "rgba(255,255,255,0.7)" : "#6B6B7B", marginTop: 2, fontFamily: "Inter, sans-serif" }}>{sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Full Name *</label>
            <input style={inputStyle} value={form.name} onChange={handle("name")} placeholder="Rajesh Kumar" />
          </div>
          <div>
            <label style={labelStyle}>Email *</label>
            <input type="email" style={inputStyle} value={form.email} onChange={handle("email")} placeholder="you@email.com" />
          </div>
          <div>
            <label style={labelStyle}>Phone *</label>
            <input type="tel" style={inputStyle} value={form.phone} onChange={handle("phone")} placeholder="+91 9876543210" />
          </div>
          {form.role === "seller" && (
            <div>
              <label style={labelStyle}>Business Name</label>
              <input style={inputStyle} value={form.businessName} onChange={handle("businessName")} placeholder="Your Company Name" />
            </div>
          )}
          <div>
            <label style={labelStyle}>Password *</label>
            <input type="password" style={inputStyle} value={form.password} onChange={handle("password")} placeholder="Create a password" />
          </div>

          {error && <div style={{ background: "#FEF2F2", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#EF4444" }}>{error}</div>}

          <button onClick={submit} disabled={loading} style={{ background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, fontFamily: "Inter, sans-serif", marginTop: 4 }}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <span style={{ fontSize: 14, color: "#6B6B7B" }}>Already have an account? </span>
          <button onClick={() => navigate("/login")} style={{ background: "none", border: "none", color: gold, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Login</button>
        </div>
      </div>
    </div>
  );
}
