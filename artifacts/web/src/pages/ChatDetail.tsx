import { useState, useRef, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, Send, Phone } from "lucide-react";
import { useData } from "../context/DataContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

export default function ChatDetailPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { conversations, chatMessages, sendMessage } = useData();
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const conv = conversations.find(c => c.id === params.id);
  const messages = chatMessages.filter(m => m.conversationId === params.id);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (!conv) {
    return (
      <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48 }}>💬</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: navy, marginTop: 12 }}>Conversation not found</div>
          <button onClick={() => navigate("/chat")} style={{ marginTop: 16, background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Back to Chat</button>
        </div>
      </div>
    );
  }

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(params.id!, text.trim());
    setText("");
  };

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ background: "#fff", padding: "52px 16px 12px", borderBottom: "1px solid #E8E0D5", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <button onClick={() => navigate("/chat")} style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ArrowLeft size={18} color={navy} />
        </button>
        <img src={conv.supplierImage} alt={conv.supplierName} style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: navy }}>{conv.supplierName}</div>
          <div style={{ fontSize: 11, color: "#10B981", fontFamily: "Inter, sans-serif" }}>Online</div>
        </div>
        <button style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Phone size={16} color={navy} />
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map(msg => {
          const isMe = msg.senderId === "me";
          return (
            <div key={msg.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%",
                background: isMe ? navy : "#fff",
                color: isMe ? "#fff" : navy,
                borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                padding: "10px 14px",
                border: isMe ? "none" : "1px solid #E8E0D5",
              }}>
                <div style={{ fontSize: 14, lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>{msg.text}</div>
                <div style={{ fontSize: 10, marginTop: 4, color: isMe ? "rgba(255,255,255,0.6)" : "#9CA3AF", textAlign: "right", fontFamily: "Inter, sans-serif" }}>{msg.timestamp}</div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ background: "#fff", borderTop: "1px solid #E8E0D5", padding: "12px 16px", display: "flex", gap: 10, alignItems: "flex-end", flexShrink: 0, paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0))" }}>
        <div style={{ flex: 1, background: bg, borderRadius: 24, border: "1px solid #E8E0D5", padding: "10px 16px" }}>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            style={{ width: "100%", border: "none", background: "none", fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none", color: navy }}
          />
        </div>
        <button onClick={handleSend} style={{ background: navy, border: "none", borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
          <Send size={18} color="#fff" />
        </button>
      </div>
    </div>
  );
}
