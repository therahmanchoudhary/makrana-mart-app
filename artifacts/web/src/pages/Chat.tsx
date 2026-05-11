import { useLocation } from "wouter";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

export default function ChatPage() {
  const [, navigate] = useLocation();
  const { conversations } = useData();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
        <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => navigate("/")} style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ArrowLeft size={18} color={navy} />
          </button>
          <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Messages</div>
        </div>
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: 48 }}>💬</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: navy, marginTop: 16 }}>Login to Chat</div>
          <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 8 }}>Connect with suppliers directly</div>
          <button onClick={() => navigate("/login")} style={{ marginTop: 24, background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "13px 32px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => navigate(-1 as unknown as string)} style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ArrowLeft size={18} color={navy} />
        </button>
        <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>Messages</div>
        <div style={{ marginLeft: "auto", background: gold + "22", borderRadius: 20, padding: "4px 10px" }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: gold }}>{conversations.reduce((s, c) => s + c.unreadCount, 0)} unread</span>
        </div>
      </div>

      <div style={{ padding: "8px 0" }}>
        {conversations.map(conv => (
          <div key={conv.id} onClick={() => navigate(`/chat/${conv.id}`)}
            style={{ background: "#fff", padding: "14px 16px", borderBottom: "1px solid #F3F4F6", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <img src={conv.supplierImage} alt={conv.supplierName} style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover", border: "1px solid #E8E0D5" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
              {conv.unreadCount > 0 && (
                <div style={{ position: "absolute", top: -2, right: -2, width: 18, height: 18, background: "#EF4444", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #fff" }}>
                  <span style={{ fontSize: 9, color: "#fff", fontWeight: 700 }}>{conv.unreadCount}</span>
                </div>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: navy }}>{conv.supplierName}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "Inter, sans-serif" }}>{conv.lastMessageTime}</div>
              </div>
              <div style={{ fontSize: 13, color: "#6B6B7B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "Inter, sans-serif" }}>{conv.lastMessage}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
