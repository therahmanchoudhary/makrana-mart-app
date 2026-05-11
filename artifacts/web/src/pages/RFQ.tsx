import { useState } from "react";
import { Plus, X, MapPin, Calendar, FileText, Package, DollarSign } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { useLocation } from "wouter";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

const CATEGORIES = ["Marble Slabs", "Granite", "Marble Temple", "Handicrafts", "Inlay Work", "Stone Jali", "Flooring", "Fountains"];

export default function RFQPage() {
  const { rfqs, addRFQ } = useData();
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<"browse"|"post">("browse");
  const [form, setForm] = useState({ title: "", category: "", quantity: "", budget: "", location: "", description: "", deadline: "" });
  const [posted, setPosted] = useState(false);

  const handle = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!isAuthenticated) { navigate("/login"); return; }
    if (!form.title || !form.category || !form.quantity) return;
    addRFQ({ ...form, postedBy: user?.businessName || user?.name || "Anonymous" });
    setPosted(true);
    setTimeout(() => { setPosted(false); setForm({ title: "", category: "", quantity: "", budget: "", location: "", description: "", deadline: "" }); setTab("browse"); }, 2000);
  };

  const inputStyle: React.CSSProperties = { width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #E8E0D5", fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none", background: "#fff", boxSizing: "border-box", color: navy };
  const labelStyle: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#6B6B7B", fontFamily: "Inter, sans-serif", marginBottom: 4, display: "block" };

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ background: "#fff", padding: "52px 16px 0", borderBottom: "1px solid #E8E0D5" }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: navy, marginBottom: 16 }}>RFQ Board</div>
        <div style={{ display: "flex", borderBottom: "2px solid #E8E0D5" }}>
          {[["browse", "Browse RFQs"], ["post", "Post RFQ"]].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t as "browse"|"post")} style={{ flex: 1, padding: "10px 0", background: "none", border: "none", fontSize: 14, fontWeight: tab === t ? 700 : 500, color: tab === t ? gold : "#6B6B7B", borderBottom: tab === t ? `2px solid ${gold}` : "2px solid transparent", marginBottom: -2, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {tab === "browse" ? (
        <div style={{ padding: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 13, color: "#6B6B7B" }}>{rfqs.length} active RFQs</div>
            <button onClick={() => setTab("post")} style={{ background: navy, color: "#fff", border: "none", borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "Inter, sans-serif" }}>
              <Plus size={14} /> Post RFQ
            </button>
          </div>
          {rfqs.map(rfq => (
            <div key={rfq.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ flex: 1, marginRight: 8 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: navy, lineHeight: 1.3 }}>{rfq.title}</div>
                  <div style={{ display: "inline-block", background: "#EDE8F0", borderRadius: 6, padding: "2px 8px", marginTop: 6 }}>
                    <span style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{rfq.category}</span>
                  </div>
                </div>
                <div style={{ background: gold + "22", borderRadius: 8, padding: "4px 8px", flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: gold }}>{rfq.quotesCount}</div>
                  <div style={{ fontSize: 9, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>quotes</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: "#6B6B7B", marginBottom: 10, lineHeight: 1.5 }}>{rfq.description}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
                {[
                  [<Package size={12} />, rfq.quantity],
                  [<DollarSign size={12} />, rfq.budget],
                  [<MapPin size={12} />, rfq.location],
                  [<Calendar size={12} />, `Deadline: ${rfq.deadline}`],
                ].map(([icon, text], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: "#6B6B7B" }}>{icon as React.ReactNode}</span>
                    <span style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{text as string}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>By {rfq.postedBy} · {rfq.createdAt}</div>
                <button style={{ background: navy, color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
                  Send Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: "16px" }}>
          {posted ? (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: 50, marginBottom: 16 }}>✅</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: navy }}>RFQ Posted!</div>
              <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 6 }}>Suppliers will respond within 24 hours</div>
            </div>
          ) : (
            <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: navy }}>Post a Bulk Requirement</div>
              <div>
                <label style={labelStyle}>Requirement Title *</label>
                <input style={inputStyle} value={form.title} onChange={handle("title")} placeholder="e.g. 500 sq ft Makrana White Marble" />
              </div>
              <div>
                <label style={labelStyle}>Category *</label>
                <select style={inputStyle} value={form.category} onChange={handle("category")}>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={labelStyle}>Quantity *</label>
                  <input style={inputStyle} value={form.quantity} onChange={handle("quantity")} placeholder="e.g. 500 sq ft" />
                </div>
                <div>
                  <label style={labelStyle}>Budget</label>
                  <input style={inputStyle} value={form.budget} onChange={handle("budget")} placeholder="e.g. ₹1,00,000" />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Delivery Location</label>
                <input style={inputStyle} value={form.location} onChange={handle("location")} placeholder="City, State" />
              </div>
              <div>
                <label style={labelStyle}>Deadline</label>
                <input type="date" style={inputStyle} value={form.deadline} onChange={handle("deadline")} />
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <textarea style={{ ...inputStyle, height: 90, resize: "none" }} value={form.description} onChange={handle("description")} placeholder="Describe your exact requirements, grade, finish, thickness..." />
              </div>
              <button onClick={submit} style={{ background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
                Post RFQ Free
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
