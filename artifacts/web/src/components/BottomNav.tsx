import { useLocation } from "wouter";
import { Home, Search, ClipboardList, MessageCircle, User } from "lucide-react";

const TABS = [
  { path: "/", label: "Home", icon: Home },
  { path: "/browse", label: "Browse", icon: Search },
  { path: "/rfq", label: "RFQ", icon: ClipboardList },
  { path: "/inquiries", label: "Inquiries", icon: MessageCircle },
  { path: "/profile", label: "Profile", icon: User },
];

const navy = "#1A1A2E";
const gold = "#C9A84C";

export default function BottomNav() {
  const [loc, navigate] = useLocation();

  return (
    <div style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: "430px", background: "#fff",
      borderTop: "1px solid #E8E0D5", height: "64px", display: "flex",
      alignItems: "center", justifyContent: "space-around", zIndex: 100,
      paddingBottom: "env(safe-area-inset-bottom, 0)",
    }}>
      {TABS.map(({ path, label, icon: Icon }) => {
        const active = loc === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: "3px", flex: 1, height: "100%",
              background: "none", border: "none", cursor: "pointer",
              color: active ? gold : "#9CA3AF",
              transition: "color 0.15s",
            }}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span style={{ fontSize: "10px", fontWeight: active ? 600 : 400, fontFamily: "Inter, sans-serif", color: active ? gold : "#9CA3AF" }}>
              {label}
            </span>
            {active && (
              <div style={{ position: "absolute", bottom: 0, width: "32px", height: "2px", background: gold, borderRadius: "2px 2px 0 0" }} />
            )}
          </button>
        );
      })}
    </div>
  );
}
