import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setInstalled(true);
      return;
    }
    const dismissed = sessionStorage.getItem("@makrana_install_dismissed");
    if (dismissed) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (installed || !show || !deferredPrompt) return null;

  const handleInstall = async () => {
    await deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === "accepted") setInstalled(true);
    setShow(false);
  };

  const handleDismiss = () => {
    sessionStorage.setItem("@makrana_install_dismissed", "1");
    setShow(false);
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: "430px", zIndex: 200,
      background: "#1A1A2E", color: "#fff",
      padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
    }}>
      <div style={{ width: 36, height: 36, borderRadius: 8, background: "#C9A84C", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Download size={18} color="#fff" />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "Inter, sans-serif" }}>Install Makrana Mart</div>
        <div style={{ fontSize: 11, color: "#C9A84C", fontFamily: "Inter, sans-serif" }}>Add to home screen for quick access</div>
      </div>
      <button onClick={handleInstall} style={{ background: "#C9A84C", color: "#1A1A2E", border: "none", borderRadius: 6, padding: "6px 12px", fontWeight: 600, fontSize: 12, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
        Install
      </button>
      <button onClick={handleDismiss} style={{ background: "none", border: "none", cursor: "pointer", color: "#aaa", padding: 4 }}>
        <X size={16} />
      </button>
    </div>
  );
}
