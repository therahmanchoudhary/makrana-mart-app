import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { useLocation } from "wouter";
import { MessageCircle, Clock, CheckCircle, X } from "lucide-react";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

const STATUS_CONFIG = {
  new: { label: "New", color: "#3B82F6", bg: "#EFF6FF" },
  responded: { label: "Responded", color: "#10B981", bg: "#ECFDF5" },
  negotiating: { label: "Negotiating", color: "#F59E0B", bg: "#FFFBEB" },
  closed: { label: "Closed", color: "#6B6B7B", bg: "#F3F4F6" },
  rejected: { label: "Rejected", color: "#EF4444", bg: "#FEF2F2" },
};

export default function InquiriesPage() {
  const { inquiries } = useData();
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (!isAuthenticated) {
    return (
      <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
        <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>My Inquiries</div>
        </div>
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: 48 }}>💬</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: navy, marginTop: 16 }}>Track Your Inquiries</div>
          <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 8, lineHeight: 1.6 }}>Login to view and manage your supplier inquiries</div>
          <button onClick={() => navigate("/login")} style={{ marginTop: 24, background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "13px 32px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
            Login to Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>My Inquiries</div>
          <div style={{ background: gold + "22", borderRadius: 20, padding: "4px 10px" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: gold, fontFamily: "Inter, sans-serif" }}>{inquiries.length} total</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px" }}>
        {inquiries.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 48 }}>📋</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: navy, marginTop: 16 }}>No Inquiries Yet</div>
            <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 8 }}>Browse products and send inquiries to suppliers</div>
            <button onClick={() => navigate("/browse")} style={{ marginTop: 20, background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
              Browse Products
            </button>
          </div>
        ) : (
          inquiries.map(inq => {
            const sc = STATUS_CONFIG[inq.status] || STATUS_CONFIG.new;
            return (
              <div key={inq.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: navy }}>{inq.supplierName}</div>
                    {inq.productTitle && <div style={{ fontSize: 12, color: "#6B6B7B", marginTop: 2 }}>{inq.productTitle}</div>}
                  </div>
                  <div style={{ background: sc.bg, borderRadius: 8, padding: "4px 10px" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: sc.color, fontFamily: "Inter, sans-serif" }}>{sc.label}</span>
                  </div>
                </div>

                {/* Status Pipeline */}
                <div style={{ display: "flex", alignItems: "center", gap: 2, marginBottom: 12 }}>
                  {["new", "responded", "negotiating", "closed"].map((s, i) => {
                    const statuses = ["new", "responded", "negotiating", "closed", "rejected"];
                    const currentIdx = statuses.indexOf(inq.status);
                    const thisIdx = statuses.indexOf(s);
                    const active = thisIdx <= currentIdx;
                    return (
                      <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                        <div style={{ width: "100%", height: 3, background: active ? gold : "#E8E0D5", borderRadius: 2 }} />
                        {i < 3 && <div style={{ width: 6, height: 6, borderRadius: "50%", background: active ? gold : "#E8E0D5", flexShrink: 0 }} />}
                      </div>
                    );
                  })}
                </div>

                <div style={{ fontSize: 12, color: "#6B6B7B", lineHeight: 1.4, marginBottom: 10 }}>
                  <strong>Requirement:</strong> {inq.requirement}
                </div>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {inq.quantity && <div style={{ fontSize: 11, color: "#6B6B7B" }}>📦 {inq.quantity}</div>}
                  {inq.budget && <div style={{ fontSize: 11, color: "#6B6B7B" }}>💰 {inq.budget}</div>}
                  {inq.location && <div style={{ fontSize: 11, color: "#6B6B7B" }}>📍 {inq.location}</div>}
                </div>
                <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 10, display: "flex", alignItems: "center", gap: 4 }}>
                  <Clock size={10} />
                  {new Date(inq.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
