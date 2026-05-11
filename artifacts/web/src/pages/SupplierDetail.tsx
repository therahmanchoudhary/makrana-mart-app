import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, Star, MapPin, Phone, Clock, Shield, Award, ChevronRight, MessageCircle } from "lucide-react";
import { useData } from "../context/DataContext";
import InquiryModal from "../components/InquiryModal";

const navy = "#1A1A2E";
const gold = "#C9A84C";
const bg = "#F8F6F3";

const PLAN_COLORS: Record<string, { bg: string; text: string }> = {
  free: { bg: "#6B6B7B", text: "#fff" },
  silver: { bg: "#94A3B8", text: "#fff" },
  gold: { bg: "#C9A84C", text: "#1A1A2E" },
  platinum: { bg: "#7C3AED", text: "#fff" },
};

export default function SupplierDetailPage() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { getSupplierById, products } = useData();
  const [showInquiry, setShowInquiry] = useState(false);

  const supplier = getSupplierById(params.id!);
  const supplierProducts = products.filter(p => p.supplierId === params.id);

  if (!supplier) {
    return (
      <div style={{ background: bg, minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48 }}>🏭</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: navy, marginTop: 12 }}>Supplier not found</div>
          <button onClick={() => navigate("/browse")} style={{ marginTop: 16, background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Browse</button>
        </div>
      </div>
    );
  }

  const plan = PLAN_COLORS[supplier.membershipPlan] || PLAN_COLORS.free;

  return (
    <div style={{ background: bg, minHeight: "100dvh", fontFamily: "Inter, sans-serif" }}>
      {/* Cover + Header */}
      <div style={{ height: 160, background: `linear-gradient(135deg, ${navy} 0%, #2D2D4E 100%)`, position: "relative" }}>
        <div style={{ position: "absolute", top: "52px", left: 16, display: "flex", gap: 8, zIndex: 10 }}>
          <button onClick={() => navigate(-1 as unknown as string)} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ArrowLeft size={18} color="#fff" />
          </button>
        </div>
      </div>

      {/* Avatar */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: -36 }}>
        <img src={supplier.image} alt={supplier.businessName} style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", border: "3px solid #fff", boxShadow: "0 2px 12px rgba(0,0,0,0.15)" }} onError={e => { (e.target as HTMLImageElement).src = ""; }} />
      </div>

      <div style={{ padding: "12px 16px 0", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 4 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: navy }}>{supplier.businessName}</div>
          {supplier.isVerified && <div style={{ background: "#10B981", borderRadius: 6, padding: "2px 6px" }}><span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>✓ Verified</span></div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginBottom: 6 }}>
          <MapPin size={12} color="#6B6B7B" />
          <span style={{ fontSize: 13, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{supplier.location}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
          <div style={{ background: plan.bg, borderRadius: 6, padding: "2px 10px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: plan.text, fontFamily: "Inter, sans-serif" }}>{supplier.membershipPlan.toUpperCase()}</span>
          </div>
          {supplier.isFastResponder && (
            <div style={{ background: gold + "22", borderRadius: 6, padding: "2px 10px" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: gold, fontFamily: "Inter, sans-serif" }}>⚡ Fast Responder</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={{ margin: "0 16px 12px", background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "16px", display: "flex", justifyContent: "space-around" }}>
        {[
          [`${supplier.rating}★`, "Rating"],
          [`${supplier.reviewCount}`, "Reviews"],
          [`${supplier.productCount}`, "Products"],
          [`${supplier.yearsExp}yr`, "Experience"],
        ].map(([val, lbl]) => (
          <div key={lbl} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: navy }}>{val}</div>
            <div style={{ fontSize: 10, color: "#6B6B7B", fontFamily: "Inter, sans-serif", marginTop: 2 }}>{lbl}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Description */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "14px", marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: navy, marginBottom: 8 }}>About</div>
          <div style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{supplier.description}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
            {supplier.categories.map(c => (
              <div key={c} style={{ background: bg, border: "1px solid #E8E0D5", borderRadius: 20, padding: "4px 10px" }}>
                <span style={{ fontSize: 11, color: "#6B6B7B", fontFamily: "Inter, sans-serif" }}>{c}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Business Info */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E8E0D5", padding: "14px", marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: navy, marginBottom: 10 }}>Business Details</div>
          {[
            [<Clock size={14} />, "Response Time", supplier.responseTime],
            [<Shield size={14} />, "GST Number", supplier.gstNumber],
            [<Award size={14} />, "Experience", `${supplier.yearsExp} years`],
            [<Phone size={14} />, "Phone", supplier.phone],
          ].map(([icon, label, val], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 3 ? "1px solid #F3F4F6" : "none" }}>
              <span style={{ color: gold }}>{icon as React.ReactNode}</span>
              <span style={{ fontSize: 12, color: "#6B6B7B", flex: 1, fontFamily: "Inter, sans-serif" }}>{label as string}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: navy, fontFamily: "Inter, sans-serif" }}>{val as string}</span>
            </div>
          ))}
        </div>

        {/* Products */}
        {supplierProducts.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: navy, marginBottom: 10 }}>Products ({supplierProducts.length})</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {supplierProducts.map(p => (
                <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E8E0D5", overflow: "hidden", cursor: "pointer" }}>
                  <img src={p.image} alt={p.title} style={{ width: "100%", height: 100, objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  <div style={{ padding: "8px 10px" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: navy, lineHeight: 1.3 }}>{p.title}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: gold, marginTop: 4 }}>₹{p.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTAs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr", gap: 8, marginBottom: 24 }}>
          <button onClick={() => window.open(`tel:${supplier.phone}`)} style={{ background: "#fff", border: "1px solid #E8E0D5", borderRadius: 12, padding: "13px 0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Phone size={20} color={navy} />
          </button>
          <button onClick={() => window.open(`https://wa.me/${supplier.whatsapp.replace(/\D/g, "")}?text=Hi, I found your profile on Makrana Mart`)} style={{ background: "#25D366", border: "none", borderRadius: 12, padding: "13px 0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ fontSize: 20 }}>💬</span>
          </button>
          <button onClick={() => setShowInquiry(true)} style={{ background: navy, color: "#fff", border: "none", borderRadius: 12, padding: "13px 0", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <MessageCircle size={16} /> Send Inquiry
          </button>
        </div>
      </div>

      {showInquiry && (
        <InquiryModal supplierId={supplier.id} supplierName={supplier.businessName} onClose={() => setShowInquiry(false)} />
      )}
    </div>
  );
}
