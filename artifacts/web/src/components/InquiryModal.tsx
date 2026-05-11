import { useState } from "react";
import { X } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

interface Props {
  supplierId: string;
  supplierName: string;
  productId?: string;
  productTitle?: string;
  onClose: () => void;
}

const navy = "#1A1A2E";
const gold = "#C9A84C";

export default function InquiryModal({ supplierId, supplierName, productId, productTitle, onClose }: Props) {
  const { addInquiry } = useData();
  const { user } = useAuth();
  const [form, setForm] = useState({
    buyerName: user?.name || "",
    phone: user?.phone || "",
    requirement: productTitle ? `Interested in: ${productTitle}` : "",
    quantity: "",
    budget: "",
    location: user?.location || "",
  });
  const [sent, setSent] = useState(false);

  const handle = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.buyerName || !form.phone || !form.requirement) return;
    addInquiry({ supplierId, supplierName, productId, productTitle, ...form, status: "new" });
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #E8E0D5",
    fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none", background: "#F8F6F3",
    marginTop: 6, boxSizing: "border-box",
  };
  const labelStyle: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#6B6B7B", fontFamily: "Inter, sans-serif" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: "20px 20px 0 0", width: "100%", maxWidth: 430, padding: "20px 20px 32px", maxHeight: "90dvh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: navy, fontFamily: "Inter, sans-serif" }}>Send Inquiry</div>
            <div style={{ fontSize: 12, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{supplierName}</div>
          </div>
          <button onClick={onClose} style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        {sent ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: navy, fontFamily: "Inter, sans-serif" }}>Inquiry Sent!</div>
            <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 6, fontFamily: "Inter, sans-serif" }}>The supplier will respond within {supplierName === "Ramesh Marble Works" ? "1 hour" : "a few hours"}.</div>
            <button onClick={onClose} style={{ marginTop: 20, background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "12px 32px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Done</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div style={labelStyle}>Your Name *</div>
              <input style={inputStyle} value={form.buyerName} onChange={handle("buyerName")} placeholder="Full name" />
            </div>
            <div>
              <div style={labelStyle}>Phone *</div>
              <input style={inputStyle} value={form.phone} onChange={handle("phone")} placeholder="+91 XXXXXXXXXX" />
            </div>
            <div>
              <div style={labelStyle}>Requirement *</div>
              <textarea style={{ ...inputStyle, height: 80, resize: "none" }} value={form.requirement} onChange={handle("requirement")} placeholder="Describe what you need..." />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div style={labelStyle}>Quantity</div>
                <input style={inputStyle} value={form.quantity} onChange={handle("quantity")} placeholder="e.g. 500 sq ft" />
              </div>
              <div>
                <div style={labelStyle}>Budget</div>
                <input style={inputStyle} value={form.budget} onChange={handle("budget")} placeholder="e.g. ₹50,000" />
              </div>
            </div>
            <div>
              <div style={labelStyle}>Delivery Location</div>
              <input style={inputStyle} value={form.location} onChange={handle("location")} placeholder="City, State" />
            </div>
            <button onClick={submit} style={{ background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 4, fontFamily: "Inter, sans-serif" }}>
              Send Inquiry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
