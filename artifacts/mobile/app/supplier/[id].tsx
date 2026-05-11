import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { InquiryModal } from "@/components/InquiryModal";
import { ProductCard } from "@/components/ProductCard";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

const PLAN_COLORS: Record<string, string> = {
  platinum: "#7C5CBF",
  gold: "#C9A84C",
  silver: "#9CA3AF",
  free: "#6B7280",
};

export default function SupplierDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { getSupplierById, products } = useData();
  const { isAuthenticated } = useAuth();
  const [inquiryVisible, setInquiryVisible] = useState(false);
  const s = styles(colors);

  const supplier = getSupplierById(id ?? "");
  const supplierProducts = products.filter((p) => p.supplierId === id).slice(0, 6);

  if (!supplier) {
    return (
      <View style={[s.root, s.center]}>
        <Text style={s.notFound}>Supplier not found</Text>
        <Pressable onPress={() => router.back()} style={s.backBtnAlt}>
          <Text style={s.backBtnAltText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const planColor = PLAN_COLORS[supplier.membershipPlan] ?? colors.mutedForeground;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={s.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Hero */}
        <View style={[s.hero, { paddingTop: Platform.OS === "web" ? 80 : insets.top + 20 }]}>
          <Pressable style={s.backBtn} onPress={() => router.back()}>
            <Feather name="arrow-left" size={22} color="#fff" />
          </Pressable>
          <View style={s.heroContent}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{supplier.businessName.charAt(0)}</Text>
            </View>
            <View style={s.nameSection}>
              <View style={s.nameRow}>
                <Text style={s.businessName}>{supplier.businessName}</Text>
                {supplier.isVerified && (
                  <Feather name="check-circle" size={16} color="#4ADE80" />
                )}
              </View>
              <Text style={s.ownerName}>{supplier.ownerName}</Text>
              <View style={s.locationRow}>
                <Feather name="map-pin" size={13} color="rgba(255,255,255,0.7)" />
                <Text style={s.location}>{supplier.location}</Text>
              </View>
            </View>
          </View>
          <View style={s.heroBadges}>
            <View style={[s.planBadge, { backgroundColor: planColor }]}>
              <Text style={s.planText}>{supplier.membershipPlan.charAt(0).toUpperCase() + supplier.membershipPlan.slice(1)} Member</Text>
            </View>
            {supplier.isFastResponder && (
              <View style={s.fastBadge}>
                <Feather name="zap" size={11} color={colors.gold} />
                <Text style={s.fastText}>Fast Responder</Text>
              </View>
            )}
          </View>
        </View>

        {/* Stats */}
        <View style={s.statsRow}>
          {[
            { value: `${supplier.productCount}+`, label: "Products" },
            { value: `${supplier.yearsExp}+`, label: "Yrs Exp" },
            { value: supplier.rating.toString(), label: "Rating" },
            { value: `${supplier.reviewCount}+`, label: "Reviews" },
          ].map((stat, i) => (
            <View key={i} style={s.statItem}>
              <Text style={s.statValue}>{stat.value}</Text>
              <Text style={s.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={s.content}>
          {/* About */}
          <Text style={s.sectionTitle}>About</Text>
          <Text style={s.description}>{supplier.description}</Text>

          {/* Details */}
          <Text style={s.sectionTitle}>Business Details</Text>
          <View style={s.detailCard}>
            {[
              { icon: "file-text", label: "GST Number", value: supplier.gstNumber },
              { icon: "clock", label: "Response Time", value: supplier.responseTime },
              { icon: "mail", label: "Email", value: supplier.email },
              { icon: "phone", label: "Phone", value: supplier.phone },
            ].map((d) => (
              <View key={d.label} style={s.detailRow}>
                <Feather name={d.icon as any} size={16} color={colors.gold} />
                <View>
                  <Text style={s.detailLabel}>{d.label}</Text>
                  <Text style={s.detailValue}>{d.value}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Categories */}
          <Text style={s.sectionTitle}>Specializations</Text>
          <View style={s.catsRow}>
            {supplier.categories.map((cat) => (
              <View key={cat} style={s.catChip}>
                <Text style={s.catChipText}>{cat}</Text>
              </View>
            ))}
          </View>

          {/* Products */}
          {supplierProducts.length > 0 && (
            <>
              <Text style={s.sectionTitle}>Products by {supplier.businessName}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                {supplierProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </ScrollView>
            </>
          )}
        </View>
      </ScrollView>

      {/* Bottom actions */}
      <View style={[s.bottomBar, { paddingBottom: bottomPad + 12 }]}>
        <Pressable
          style={s.waBtn}
          onPress={() => {
            const msg = encodeURIComponent(`Hi ${supplier.businessName}, I found your profile on Makrana Mart. I would like to discuss your products.`);
            const num = supplier.whatsapp.replace(/\D/g, "");
            Linking.openURL(`https://wa.me/${num}?text=${msg}`);
          }}
        >
          <Feather name="message-circle" size={20} color="#fff" />
          <Text style={s.waBtnText}>WhatsApp</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [s.inquiryBtn, pressed && { opacity: 0.85 }]}
          onPress={() => setInquiryVisible(true)}
        >
          <Feather name="send" size={18} color="#fff" />
          <Text style={s.inquiryBtnText}>Send Inquiry</Text>
        </Pressable>
      </View>

      <InquiryModal
        visible={inquiryVisible}
        onClose={() => setInquiryVisible(false)}
        supplierId={supplier.id}
        supplierName={supplier.businessName}
      />
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
    notFound: { fontSize: 18, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    backBtnAlt: { backgroundColor: colors.secondary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
    backBtnAltText: { fontSize: 14, color: colors.foreground, fontFamily: "Inter_500Medium" },
    hero: { backgroundColor: colors.navy, padding: 20, paddingBottom: 24, gap: 16 },
    backBtn: { alignSelf: "flex-start", marginBottom: 8 },
    heroContent: { flexDirection: "row", gap: 14, alignItems: "center" },
    avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" },
    avatarText: { fontSize: 28, fontFamily: "Inter_700Bold", color: colors.navy },
    nameSection: { flex: 1, gap: 4 },
    nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
    businessName: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#fff", flex: 1 },
    ownerName: { fontSize: 13, color: "rgba(255,255,255,0.7)", fontFamily: "Inter_400Regular" },
    locationRow: { flexDirection: "row", alignItems: "center", gap: 5 },
    location: { fontSize: 13, color: "rgba(255,255,255,0.7)", fontFamily: "Inter_400Regular" },
    heroBadges: { flexDirection: "row", gap: 8 },
    planBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    planText: { fontSize: 11, color: "#fff", fontFamily: "Inter_600SemiBold" },
    fastBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: colors.gold + "22", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    fastText: { fontSize: 11, color: colors.gold, fontFamily: "Inter_600SemiBold" },
    statsRow: { flexDirection: "row", backgroundColor: colors.card, marginHorizontal: 16, marginTop: -16, borderRadius: 14, padding: 16, justifyContent: "space-around", borderWidth: 1, borderColor: colors.border, elevation: 3, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8 },
    statItem: { alignItems: "center", gap: 3 },
    statValue: { fontSize: 18, fontFamily: "Inter_700Bold", color: colors.navy },
    statLabel: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    content: { padding: 16, gap: 12 },
    sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: colors.foreground, marginTop: 8 },
    description: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular", lineHeight: 22 },
    detailCard: { backgroundColor: colors.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border, gap: 12 },
    detailRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
    detailLabel: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    detailValue: { fontSize: 14, color: colors.foreground, fontFamily: "Inter_500Medium" },
    catsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    catChip: { backgroundColor: colors.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    catChipText: { fontSize: 13, color: colors.navy, fontFamily: "Inter_500Medium" },
    bottomBar: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", gap: 10, padding: 16, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
    waBtn: { flex: 1, backgroundColor: "#25D366", borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 48 },
    waBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
    inquiryBtn: { flex: 1, backgroundColor: colors.navy, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 48 },
    inquiryBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  });
