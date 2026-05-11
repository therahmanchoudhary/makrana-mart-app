import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { Search, Filter, Star, Heart, SlidersHorizontal, X } from "lucide-react";
import { useData } from "../context/DataContext";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

export default function BrowsePage() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const { categories, searchProducts, favorites, toggleFavorite } = useData();
  const params = new URLSearchParams(search);

  const [query, setQuery] = useState(params.get("q") || "");
  const [selectedCategory, setSelectedCategory] = useState(params.get("category") || "All");
  const [sortBy, setSortBy] = useState("default");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  let products = searchProducts(query, selectedCategory === "All" ? undefined : selectedCategory);
  if (verifiedOnly) products = products.filter(p => p.rating >= 4.5);
  if (sortBy === "price_asc") products = [...products].sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc") products = [...products].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") products = [...products].sort((a, b) => b.rating - a.rating);

  const allCategories = ["All", ...categories.map(c => c.name)];

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#fff", padding: "52px 16px 12px", borderBottom: "1px solid #E8E0D5" }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: navy, marginBottom: 12 }}>Browse Products</div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", background: bg, borderRadius: 12, border: "1px solid #E8E0D5", padding: "0 12px", gap: 8 }}>
            <Search size={16} color="#9CA3AF" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." style={{ flex: 1, border: "none", background: "none", fontSize: 14, outline: "none", padding: "11px 0", fontFamily: "Inter, sans-serif", color: navy }} />
            {query && <button onClick={() => setQuery("")} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><X size={14} color="#9CA3AF" /></button>}
          </div>
          <button onClick={() => setShowFilter(!showFilter)} style={{ background: showFilter ? navy : bg, border: "1px solid #E8E0D5", borderRadius: 12, width: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <SlidersHorizontal size={18} color={showFilter ? "#fff" : navy} />
          </button>
        </div>

        {/* Filter Panel */}
        {showFilter && (
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #E8E0D5" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7B", width: "100%" }}>Sort by:</div>
              {[["default", "Default"], ["price_asc", "Price ↑"], ["price_desc", "Price ↓"], ["rating", "Rating"]].map(([val, lbl]) => (
                <button key={val} onClick={() => setSortBy(val)} style={{ background: sortBy === val ? navy : "#fff", color: sortBy === val ? "#fff" : navy, border: `1px solid ${sortBy === val ? navy : "#E8E0D5"}`, borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
                  {lbl}
                </button>
              ))}
            </div>
            <button onClick={() => setVerifiedOnly(!verifiedOnly)} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "Inter, sans-serif" }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${verifiedOnly ? gold : "#E8E0D5"}`, background: verifiedOnly ? gold : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {verifiedOnly && <span style={{ color: "#fff", fontSize: 12, lineHeight: 1 }}>✓</span>}
              </div>
              <span style={{ fontSize: 13, color: navy, fontWeight: 500 }}>Top Rated Only (4.5+)</span>
            </button>
          </div>
        )}

        {/* Category chips */}
        <div style={{ display: "flex", gap: 8, marginTop: 12, overflowX: "auto", paddingBottom: 2 }}>
          {allCategories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} style={{ background: selectedCategory === cat ? navy : "#fff", color: selectedCategory === cat ? "#fff" : navy, border: `1px solid ${selectedCategory === cat ? navy : "#E8E0D5"}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "Inter, sans-serif", flexShrink: 0 }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 13, color: "#6B6B7B", marginBottom: 12 }}>{products.length} products found</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {products.map(product => (
            <div key={product.id} onClick={() => navigate(`/product/${product.id}`)}
              style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: "1px solid #E8E0D5", cursor: "pointer" }}>
              <div style={{ position: "relative" }}>
                <img src={product.image} alt={product.title} style={{ width: "100%", height: 130, objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.background = "#E8E0D5"; (e.target as HTMLImageElement).removeAttribute("src"); }} />
                {product.isSponsored && (
                  <div style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,0.6)", borderRadius: 4, padding: "2px 6px" }}>
                    <span style={{ fontSize: 9, color: "#fff", fontFamily: "Inter, sans-serif" }}>Sponsored</span>
                  </div>
                )}
                {product.discount && (
                  <div style={{ position: "absolute", top: 8, left: product.isSponsored ? 70 : 8, background: "#EF4444", borderRadius: 4, padding: "2px 6px" }}>
                    <span style={{ fontSize: 9, color: "#fff", fontWeight: 700, fontFamily: "Inter, sans-serif" }}>{product.discount}% OFF</span>
                  </div>
                )}
                <button onClick={e => { e.stopPropagation(); toggleFavorite(product.id); }}
                  style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Heart size={14} fill={favorites.includes(product.id) ? "#EF4444" : "none"} color={favorites.includes(product.id) ? "#EF4444" : "#6B6B7B"} />
                </button>
                <div style={{ position: "absolute", bottom: 8, left: 8, background: product.stock === "available" ? "#10B981" : product.stock === "limited" ? "#F59E0B" : "#EF4444", borderRadius: 4, padding: "2px 6px" }}>
                  <span style={{ fontSize: 9, color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>{product.stock === "available" ? "In Stock" : product.stock === "limited" ? "Limited" : "Out"}</span>
                </div>
              </div>
              <div style={{ padding: "10px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: navy, lineHeight: 1.3, marginBottom: 3 }}>{product.title}</div>
                <div style={{ fontSize: 10, color: "#6B6B7B", marginBottom: 5 }}>{product.supplierName}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 5 }}>
                  <Star size={10} fill={gold} color={gold} />
                  <span style={{ fontSize: 10, fontFamily: "Inter, sans-serif", color: "#6B6B7B" }}>{product.rating} ({product.reviewCount})</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: gold }}>₹{product.price.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{product.priceUnit} · MOQ: {product.moq} {product.moqUnit}</div>
              </div>
            </div>
          ))}
        </div>
        {products.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 40 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: navy, marginTop: 12 }}>No products found</div>
            <div style={{ fontSize: 13, color: "#6B6B7B", marginTop: 6 }}>Try different search terms</div>
          </div>
        )}
      </div>
    </div>
  );
}
