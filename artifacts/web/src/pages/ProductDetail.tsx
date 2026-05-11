import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, Heart, Star, MapPin, Truck, Shield, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { useData } from "../context/DataContext";
import InquiryModal from "../components/InquiryModal";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { getProductById, getSupplierById, favorites, toggleFavorite, products } = useData();
  const [showInquiry, setShowInquiry] = useState(false);

  const product = getProductById(params.id!);
  const supplier = product ? getSupplierById(product.supplierId) : undefined;
  const related = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  if (!product) {
    return (
      <div style={{ background: bg, minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48 }}>🔍</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: navy, marginTop: 12 }}>Product not found</div>
          <button onClick={() => navigate("/browse")} style={{ marginTop: 16, background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Browse Products</button>
        </div>
      </div>
    );
  }

  const isFav = favorites.includes(product.id);

  const SPECS = [
    ["Material", product.material],
    ["Color", product.color],
    ["Dimensions", product.dimensions],
    ["MOQ", `${product.moq} ${product.moqUnit}`],
    ["Delivery", `${product.deliveryDays} days`],
    ["Stock", product.stock === "available" ? "In Stock" : product.stock === "limited" ? "Limited Stock" : "Out of Stock"],
  ];

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      {/* Top Nav */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10, padding: "52px 16px 0", display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => navigate(-1 as unknown as string)} style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ArrowLeft size={18} color={navy} />
        </button>
        <button onClick={() => toggleFavorite(product.id)} style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Heart size={18} fill={isFav ? "#EF4444" : "none"} color={isFav ? "#EF4444" : navy} />
        </button>
      </div>

      {/* Image */}
      <div style={{ height: 280, background: "#E8E0D5", position: "relative", overflow: "hidden" }}>
        <img src={product.image} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
        {product.isTrending && (
          <div style={{ position: "absolute", bottom: 12, left: 12, background: gold, borderRadius: 8, padding: "4px 10px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>🔥 Trending</span>
          </div>
        )}
        {product.discount && (
          <div style={{ position: "absolute", bottom: 12, right: 12, background: "#EF4444", borderRadius: 8, padding: "4px 10px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{product.discount}% OFF</span>
          </div>
        )}
      </div>

      <div style={{ padding: "16px" }}>
        {/* Title + Price */}
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: "#6B6B7B", marginBottom: 4, fontFamily: "Inter, sans-serif" }}>{product.category} · {product.subcategory}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: navy, lineHeight: 1.3, marginBottom: 8 }}>{product.title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
              {[1,2,3,4,5].map(n => <Star key={n} size={12} fill={n <= Math.floor(product.rating) ? gold : "#E8E0D5"} color={n <= Math.floor(product.rating) ? gold : "#E8E0D5"} />)}
            </div>
            <span style={{ fontSize: 12, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{product.rating} ({product.reviewCount} reviews)</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: gold }}>₹{product.price.toLocaleString()}</div>
            <div style={{ fontSize: 13, color: "#6B6B7B" }}>{product.priceUnit}</div>
          </div>
          <div style={{ fontSize: 12, color: "#6B6B7B", marginTop: 4 }}>MOQ: {product.moq} {product.moqUnit}</div>
        </div>

        {/* Supplier */}
        {supplier && (
          <div onClick={() => navigate(`/supplier/${supplier.id}`)}
            style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "14px", marginBottom: 12, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
            <img src={supplier.image} alt={supplier.businessName} style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: "1px solid #E8E0D5" }} onError={e => { (e.target as HTMLImageElement).src = ""; }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: navy }}>{supplier.businessName}</div>
                {supplier.isVerified && <div style={{ background: "#10B981", borderRadius: 4, padding: "1px 5px" }}><span style={{ fontSize: 9, color: "#fff", fontWeight: 600 }}>✓</span></div>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}>
                <MapPin size={10} color="#6B6B7B" />
                <span style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{supplier.location}</span>
              </div>
              <div style={{ fontSize: 11, color: "#6B6B7B", marginTop: 2 }}>Responds {supplier.responseTime}</div>
            </div>
            <ChevronRight size={16} color="#9CA3AF" />
          </div>
        )}

        {/* Specs */}
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 12 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: navy, marginBottom: 12 }}>Specifications</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {SPECS.map(([k, v]) => (
              <div key={k} style={{ background: bg, borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: "#6B6B7B", fontFamily: "Inter, sans-serif", marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: navy, fontFamily: "Inter, sans-serif" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E0D5", padding: "16px", marginBottom: 12 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: navy, marginBottom: 8 }}>Description</div>
          <div style={{ fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{product.description}</div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {product.tags.map(tag => (
            <div key={tag} style={{ background: "#fff", border: "1px solid #E8E0D5", borderRadius: 20, padding: "4px 12px" }}>
              <span style={{ fontSize: 12, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>#{tag}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr", gap: 8, marginBottom: 16 }}>
          <button onClick={() => supplier && window.open(`tel:${supplier.phone}`)} style={{ background: "#fff", border: "1px solid #E8E0D5", borderRadius: 12, padding: "13px 0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Phone size={20} color={navy} />
          </button>
          <button onClick={() => supplier && window.open(`https://wa.me/${supplier.whatsapp.replace(/\D/g, "")}?text=Hi, I'm interested in ${product.title}`)} style={{ background: "#25D366", border: "none", borderRadius: 12, padding: "13px 0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ fontSize: 20 }}>💬</span>
          </button>
          <button onClick={() => setShowInquiry(true)} style={{ background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "13px 0", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <MessageCircle size={16} /> Send Inquiry
          </button>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: navy, marginBottom: 12 }}>Related Products</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {related.map(p => (
                <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E8E0D5", overflow: "hidden", cursor: "pointer" }}>
                  <img src={p.image} alt={p.title} style={{ width: "100%", height: 100, objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  <div style={{ padding: "8px" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: navy, lineHeight: 1.3 }}>{p.title}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: gold, marginTop: 4 }}>₹{p.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showInquiry && supplier && (
        <InquiryModal supplierId={supplier.id} supplierName={supplier.businessName} productId={product.id} productTitle={product.title} onClose={() => setShowInquiry(false)} />
      )}
    </div>
  );
}
