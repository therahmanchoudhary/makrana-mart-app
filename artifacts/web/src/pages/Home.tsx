import { useState } from "react";
import { useLocation } from "wouter";
import { Bell, Search, ChevronRight, Star, MapPin, Layers, Grid, Home as HomeIcon, Feather, Aperture, Square, Droplet, Heart, TrendingUp } from "lucide-react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  layers: Layers, grid: Grid, home: HomeIcon, feather: Feather,
  star: Star, aperture: Aperture, square: Square, droplet: Droplet,
};

export default function HomePage() {
  const [, navigate] = useLocation();
  const { categories, products, suppliers, favorites, toggleFavorite } = useData();
  const { user } = useAuth();
  const [searchQ, setSearchQ] = useState("");

  const trending = products.filter(p => p.isTrending);
  const featured = suppliers.filter(s => s.isVerified).slice(0, 3);

  const handleSearch = () => {
    if (searchQ.trim()) navigate(`/browse?q=${encodeURIComponent(searchQ)}`);
  };

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#fff", padding: "52px 16px 16px", borderBottom: "1px solid #E8E0D5" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: navy }}>Namaste 🙏</div>
            <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 2 }}>India's Premium Marble Marketplace</div>
          </div>
          <button style={{ background: "#F8F6F3", border: "none", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
            <Bell size={20} color={navy} />
            <div style={{ position: "absolute", top: 8, right: 8, width: 8, height: 8, background: "#EF4444", borderRadius: "50%" }} />
          </button>
        </div>
        {/* Search */}
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", background: bg, borderRadius: 12, border: "1px solid #E8E0D5", padding: "0 12px", gap: 8 }}>
            <Search size={16} color="#9CA3AF" />
            <input
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="Search marble, granite, stone..."
              style={{ flex: 1, border: "none", background: "none", fontSize: 14, color: navy, outline: "none", padding: "12px 0", fontFamily: "Inter, sans-serif" }}
            />
          </div>
        </div>
      </div>

      <div style={{ padding: "0 0 16px" }}>
        {/* Hero Banner */}
        <div style={{ margin: "16px", borderRadius: 16, background: `linear-gradient(135deg, ${navy} 0%, #2D2D4E 100%)`, padding: "24px 20px 20px", position: "relative", overflow: "hidden", cursor: "pointer" }} onClick={() => navigate("/browse")}>
          <div style={{ position: "absolute", right: -20, top: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(201,168,76,0.15)" }} />
          <div style={{ position: "absolute", right: 20, bottom: -30, width: 80, height: 80, borderRadius: "50%", background: "rgba(201,168,76,0.1)" }} />
          <div style={{ fontSize: 11, fontWeight: 700, color: gold, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>PREMIUM QUALITY</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 6 }}>Makrana<br />Marble Direct</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginBottom: 16 }}>Verified suppliers · Best prices · 500+ products</div>
          <button style={{ background: gold, color: navy, border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
            Browse Now →
          </button>
        </div>

        {/* Stats */}
        <div style={{ margin: "0 16px 16px", background: "#fff", borderRadius: 12, padding: "16px", border: "1px solid #E8E0D5", display: "flex", justifyContent: "space-around" }}>
          {[["2,400+", "Suppliers"], ["15,000+", "Products"], ["50,000+", "Buyers"]].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: navy }}>{val}</div>
              <div style={{ fontSize: 11, color: "#6B6B7B", marginTop: 2 }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div style={{ padding: "0 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: navy }}>Browse Categories</div>
            <button onClick={() => navigate("/browse")} style={{ background: "none", border: "none", color: gold, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 2, fontFamily: "Inter, sans-serif" }}>See All <ChevronRight size={14} /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, overflowX: "auto" }}>
            {categories.map(cat => {
              const Icon = ICON_MAP[cat.icon] || Layers;
              return (
                <button key={cat.id} onClick={() => navigate(`/browse?category=${encodeURIComponent(cat.name)}`)}
                  style={{ background: cat.color, borderRadius: 12, padding: "12px 6px", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <Icon size={22} color={navy} />
                  <div style={{ fontSize: 10, fontWeight: 600, color: navy, textAlign: "center", lineHeight: 1.2, fontFamily: "Inter, sans-serif" }}>{cat.name}</div>
                  <div style={{ fontSize: 9, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{cat.productCount}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trending Products */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: navy }}>Trending Products</div>
            <button onClick={() => navigate("/browse")} style={{ background: "none", border: "none", color: gold, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 2, fontFamily: "Inter, sans-serif" }}>See All <ChevronRight size={14} /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {trending.map(product => (
              <div key={product.id} onClick={() => navigate(`/product/${product.id}`)}
                style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: "1px solid #E8E0D5", cursor: "pointer" }}>
                <div style={{ position: "relative" }}>
                  <img src={product.image} alt={product.title} style={{ width: "100%", height: 120, objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  <div style={{ position: "absolute", top: 8, left: 8, background: gold, borderRadius: 6, padding: "2px 6px" }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#fff", fontFamily: "Inter, sans-serif" }}>Trending</div>
                  </div>
                  <button onClick={e => { e.stopPropagation(); toggleFavorite(product.id); }}
                    style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <Heart size={14} fill={favorites.includes(product.id) ? "#EF4444" : "none"} color={favorites.includes(product.id) ? "#EF4444" : "#6B6B7B"} />
                  </button>
                </div>
                <div style={{ padding: "10px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: navy, lineHeight: 1.3, marginBottom: 4 }}>{product.title}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 6 }}>
                    <Star size={10} fill={gold} color={gold} />
                    <span style={{ fontSize: 10, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{product.rating} ({product.reviewCount})</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: gold }}>₹{product.price.toLocaleString()} <span style={{ fontSize: 10, fontWeight: 400, color: "#6B6B7B" }}>{product.priceUnit}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Suppliers */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: navy }}>Featured Suppliers</div>
          </div>
          {featured.map(sup => (
            <div key={sup.id} onClick={() => navigate(`/supplier/${sup.id}`)}
              style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "14px", marginBottom: 10, display: "flex", gap: 12, cursor: "pointer", alignItems: "center" }}>
              <img src={sup.image} alt={sup.businessName} style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover", border: "2px solid #E8E0D5" }} onError={e => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/50"; }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: navy }}>{sup.businessName}</div>
                  {sup.isVerified && <div style={{ background: "#10B981", borderRadius: 4, padding: "1px 5px" }}><span style={{ fontSize: 9, color: "#fff", fontWeight: 600 }}>✓ Verified</span></div>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                  <MapPin size={10} color="#6B6B7B" />
                  <span style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{sup.location}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Star size={10} fill={gold} color={gold} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: navy, fontFamily: "Inter, sans-serif" }}>{sup.rating}</span>
                  </div>
                  <span style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{sup.productCount} products</span>
                </div>
              </div>
              <ChevronRight size={16} color="#9CA3AF" />
            </div>
          ))}
        </div>

        {/* RFQ CTA */}
        <div style={{ margin: "20px 16px 0", background: `linear-gradient(135deg, ${gold} 0%, #B8922A 100%)`, borderRadius: 16, padding: "20px" }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Need Bulk Stone?</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", marginBottom: 14 }}>Post your RFQ and get quotes from 50+ verified suppliers</div>
          <button onClick={() => navigate("/rfq")} style={{ background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
            Post RFQ Free →
          </button>
        </div>

        {/* WhatsApp CTA */}
        <div style={{ margin: "16px 16px 0", background: "#25D366", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => window.open("https://wa.me/919876543210?text=Hi, I need marble sourcing help")}>
          <div style={{ fontSize: 24 }}>💬</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>WhatsApp Helpdesk</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.85)" }}>Chat with our marble experts</div>
          </div>
          <ChevronRight size={16} color="rgba(255,255,255,0.8)" style={{ marginLeft: "auto" }} />
        </div>
      </div>
    </div>
  );
}
