import { useLocation } from "wouter";
import { User, LogOut, Settings, Star, Package, MessageCircle, ChevronRight, Shield, Award, HelpCircle, Edit } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

const PLAN_COLORS: Record<string, string> = { free: "#6B6B7B", silver: "#94A3B8", gold: "#C9A84C", platinum: "#7C3AED" };

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const { inquiries, favorites } = useData();
  const [, navigate] = useLocation();

  if (!isAuthenticated || !user) {
    return (
      <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
        <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Profile</div>
        </div>
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ width: 80, height: 80, background: "#E8E0D5", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <User size={36} color="#9CA3AF" />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Join Makrana Mart</div>
          <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 8, lineHeight: 1.6 }}>Login to access your profile, track inquiries, and connect with suppliers</div>
          <button onClick={() => navigate("/login")} style={{ marginTop: 24, background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "13px 40px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "Inter, sans-serif", display: "block", width: "100%" }}>
            Login
          </button>
          <button onClick={() => navigate("/register")} style={{ marginTop: 10, background: "transparent", color: navy, border: `2px solid ${navy}`, borderRadius: 12, padding: "13px 40px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "Inter, sans-serif", display: "block", width: "100%" }}>
            Create Account
          </button>
        </div>
      </div>
    );
  }

  const plan = user.membershipPlan || "free";
  const planColor = PLAN_COLORS[plan];

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Profile</div>
        <button style={{ background: "#F8F6F3", border: "none", borderRadius: 10, padding: "8px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          <Settings size={16} color={navy} />
        </button>
      </div>

      <div style={{ padding: "16px" }}>
        {/* User Card */}
        <div style={{ background: `linear-gradient(135deg, ${navy} 0%, #2D2D4E 100%)`, borderRadius: 16, padding: "20px", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 60, height: 60, background: gold + "33", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${gold}` }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: gold }}>{user.name[0]}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{user.name}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>{user.email}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                <div style={{ background: gold, borderRadius: 6, padding: "2px 8px" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: navy, fontFamily: "Inter, sans-serif" }}>{user.role.toUpperCase()}</span>
                </div>
                {user.isVerified && <div style={{ background: "#10B981", borderRadius: 6, padding: "2px 8px" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>✓ Verified</span>
                </div>}
              </div>
            </div>
          </div>
          {user.businessName && (
            <div style={{ marginTop: 12, background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px 12px" }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Business</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{user.businessName}</div>
            </div>
          )}
        </div>

        {/* Stats */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[
            [inquiries.length.toString(), "Inquiries"],
            [favorites.length.toString(), "Saved"],
            [user.role === "seller" ? "0" : "0", "Orders"],
          ].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: navy }}>{val}</div>
              <div style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif", marginTop: 2 }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Membership */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: navy }}>Membership Plan</div>
            <div style={{ background: planColor + "22", borderRadius: 8, padding: "4px 10px" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: planColor, fontFamily: "Inter, sans-serif" }}>{plan.toUpperCase()}</span>
            </div>
          </div>
          {plan === "free" && (
            <div style={{ background: gold + "15", borderRadius: 10, padding: "12px", border: `1px solid ${gold}33` }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: navy }}>Upgrade to Gold</div>
              <div style={{ fontSize: 11, color: "#6B6B7B", marginTop: 4 }}>Get priority listing, verified badge & unlimited inquiries</div>
              <button style={{ marginTop: 10, background: gold, color: navy, border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
                Upgrade Now →
              </button>
            </div>
          )}
        </div>

        {/* Menu */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", overflow: "hidden", marginBottom: 16 }}>
          {[
            { icon: MessageCircle, label: "My Inquiries", action: () => navigate("/inquiries") },
            { icon: Package, label: "My RFQs", action: () => navigate("/rfq") },
            { icon: Star, label: "Saved Products", action: () => navigate("/browse") },
            ...(user.role === "seller" ? [{ icon: Award, label: "Seller Dashboard", action: () => {} }] : []),
            { icon: HelpCircle, label: "Help & Support", action: () => {} },
            { icon: Shield, label: "Privacy Policy", action: () => {} },
          ].map(({ icon: Icon, label, action }, i, arr) => (
            <button key={label} onClick={action} style={{ width: "100%", display: "flex", alignItems: "center", padding: "14px 16px", background: "none", border: "none", borderBottom: i < arr.length - 1 ? "1px solid #F3F4F6" : "none", cursor: "pointer", gap: 12, textAlign: "left" }}>
              <div style={{ width: 34, height: 34, background: "#F8F6F3", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={16} color={navy} />
              </div>
              <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: navy, fontFamily: "Inter, sans-serif" }}>{label}</span>
              <ChevronRight size={16} color="#9CA3AF" />
            </button>
          ))}
        </div>

        <button onClick={() => { logout(); navigate("/"); }} style={{ width: "100%", background: "#FEF2F2", color: "#EF4444", border: "1px solid #FECACA", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
