import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { getProductById, getSupplierById, favorites, toggleFavorite, products } = useData();
  const { isAuthenticated } = useAuth();
  const [inquiryVisible, setInquiryVisible] = useState(false);
  const s = styles(colors);

  const product = getProductById(id ?? "");
  const supplier = product ? getSupplierById(product.supplierId) : undefined;
  const isFav = product ? favorites.includes(product.id) : false;
  const related = products.filter((p) => p.id !== id && p.category === product?.category).slice(0, 4);

  if (!product) {
    return (
      <View style={[s.root, s.center]}>
        <Feather name="alert-circle" size={40} color={colors.border} />
        <Text style={s.notFound}>Product not found</Text>
        <Pressable style={s.backBtnAlt} onPress={() => router.back()}>
          <Text style={s.backBtnAltText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Hi, I am interested in your product: ${product.title}. Please share more details and best price.`);
    const num = supplier?.whatsapp?.replace(/\D/g, "") ?? "";
    Linking.openURL(`https://wa.me/${num}?text=${msg}`).catch(() => Alert.alert("Error", "Could not open WhatsApp"));
  };

  const handleCall = () => {
    Linking.openURL(`tel:${supplier?.phone ?? ""}`).catch(() => Alert.alert("Error", "Could not initiate call"));
  };

  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={s.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Back + Actions header */}
        <View style={[s.topNav, { paddingTop: Platform.OS === "web" ? 67 : insets.top + 10 }]}>
          <Pressable style={s.navBtn} onPress={() => router.back()}>
            <Feather name="arrow-left" size={22} color={colors.foreground} />
          </Pressable>
          <Pressable
            style={s.navBtn}
            onPress={() => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              toggleFavorite(product.id);
            }}
          >
            <Feather name="heart" size={22} color={isFav ? "#DC2626" : colors.foreground} />
          </Pressable>
        </View>

        {/* Product image */}
        <View style={s.imageContainer}>
          {/* Using a colored placeholder since images come from unsplash */}
          <View style={[s.imagePlaceholder, { backgroundColor: colors.muted }]}>
            <Feather name="image" size={48} color={colors.mutedForeground} />
          </View>
          {product.isTrending && (
            <View style={s.trendBadge}>
              <Text style={s.trendText}>Trending</Text>
            </View>
          )}
          {product.isSponsored && (
            <View style={s.sponsoredBadge}>
              <Text style={s.sponsoredText}>Sponsored</Text>
            </View>
          )}
        </View>

        <View style={s.content}>
          {/* Category + Rating */}
          <View style={s.metaRow}>
            <View style={s.catChip}>
              <Text style={s.catChipText}>{product.category}</Text>
            </View>
            <View style={s.ratingRow}>
              <Feather name="star" size={14} color={colors.gold} />
              <Text style={s.rating}>{product.rating} ({product.reviewCount} reviews)</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={s.title}>{product.title}</Text>

          {/* Price */}
          <View style={s.priceRow}>
            <Text style={s.price}>₹{product.price.toLocaleString()}</Text>
            <Text style={s.priceUnit}> {product.priceUnit}</Text>
            {product.discount && (
              <View style={s.discountBadge}>
                <Text style={s.discountText}>{product.discount}% OFF</Text>
              </View>
            )}
          </View>

          <Text style={s.moq}>Minimum Order: {product.moq} {product.moqUnit}</Text>

          {/* Specs Grid */}
          <View style={s.specsGrid}>
            {[
              { icon: "layers", label: "Material", value: product.material },
              { icon: "droplet", label: "Color", value: product.color },
              { icon: "maximize", label: "Dimensions", value: product.dimensions },
              { icon: "clock", label: "Delivery", value: `${product.deliveryDays} days` },
              { icon: "map-pin", label: "Origin", value: product.supplierLocation },
              { icon: "check-square", label: "Stock", value: product.stock === "available" ? "In Stock" : product.stock === "limited" ? "Limited Stock" : "Out of Stock" },
            ].map((spec) => (
              <View key={spec.label} style={s.specItem}>
                <Feather name={spec.icon as any} size={14} color={colors.gold} />
                <View>
                  <Text style={s.specLabel}>{spec.label}</Text>
                  <Text style={s.specValue}>{spec.value}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Description */}
          <Text style={s.sectionTitle}>Description</Text>
          <Text style={s.description}>{product.description}</Text>

          {/* Tags */}
          <View style={s.tagsRow}>
            {product.tags.map((tag) => (
              <View key={tag} style={s.tag}>
                <Text style={s.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>

          {/* Supplier Card */}
          {supplier && (
            <View style={s.supplierCard}>
              <Text style={s.sectionTitle}>Supplier</Text>
              <Pressable
                style={s.supplierRow}
                onPress={() => router.push(`/supplier/${supplier.id}` as never)}
              >
                <View style={s.supplierAvatar}>
                  <Text style={s.supplierAvatarText}>{supplier.businessName.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                    <Text style={s.supplierName}>{supplier.businessName}</Text>
                    {supplier.isVerified && <Feather name="check-circle" size={14} color="#16A34A" />}
                  </View>
                  <Text style={s.supplierLocation}>{supplier.location}</Text>
                  <View style={s.supplierMeta}>
                    <Feather name="star" size={12} color={colors.gold} />
                    <Text style={s.supplierRating}>{supplier.rating}</Text>
                    <Text style={s.supplierSep}>·</Text>
                    <Feather name="clock" size={12} color={colors.mutedForeground} />
                    <Text style={s.supplierResponse}>{supplier.responseTime}</Text>
                  </View>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>
            </View>
          )}

          {/* Related Products */}
          {related.length > 0 && (
            <>
              <Text style={[s.sectionTitle, { marginTop: 20 }]}>Related Products</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </ScrollView>
            </>
          )}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[s.bottomBar, { paddingBottom: bottomPad + 12 }]}>
        <Pressable style={s.waBtn} onPress={handleWhatsApp}>
          <Feather name="message-circle" size={20} color="#fff" />
        </Pressable>
        <Pressable style={s.callBtn} onPress={handleCall}>
          <Feather name="phone" size={20} color="#fff" />
        </Pressable>
        <Pressable
          style={({ pressed }) => [s.inquiryBtn, pressed && { opacity: 0.85 }]}
          onPress={() => {
            if (!isAuthenticated) {
              Alert.alert("Login Required", "Please login to send inquiries.", [
                { text: "Login", onPress: () => router.push("/auth/login" as never) },
                { text: "Cancel", style: "cancel" },
              ]);
              return;
            }
            setInquiryVisible(true);
          }}
        >
          <Feather name="send" size={18} color="#fff" />
          <Text style={s.inquiryBtnText}>Get Best Price</Text>
        </Pressable>
      </View>

      {supplier && (
        <InquiryModal
          visible={inquiryVisible}
          onClose={() => setInquiryVisible(false)}
          supplierId={supplier.id}
          supplierName={supplier.businessName}
          productId={product.id}
          productTitle={product.title}
        />
      )}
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
    topNav: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, paddingBottom: 10, position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 },
    navBtn: { backgroundColor: "rgba(255,255,255,0.9)", borderRadius: 20, width: 40, height: 40, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
    imageContainer: { height: 280, backgroundColor: colors.muted, position: "relative" },
    imagePlaceholder: { flex: 1, alignItems: "center", justifyContent: "center" },
    trendBadge: { position: "absolute", bottom: 12, left: 12, backgroundColor: colors.gold, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    trendText: { color: "#fff", fontSize: 12, fontFamily: "Inter_600SemiBold" },
    sponsoredBadge: { position: "absolute", bottom: 12, right: 12, backgroundColor: "rgba(0,0,0,0.6)", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    sponsoredText: { color: "#fff", fontSize: 11, fontFamily: "Inter_400Regular" },
    content: { padding: 16, gap: 12 },
    metaRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    catChip: { backgroundColor: colors.secondary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    catChipText: { fontSize: 12, color: colors.navy, fontFamily: "Inter_600SemiBold" },
    ratingRow: { flexDirection: "row", alignItems: "center", gap: 5 },
    rating: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    title: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.foreground, lineHeight: 28 },
    priceRow: { flexDirection: "row", alignItems: "baseline", gap: 4 },
    price: { fontSize: 28, fontFamily: "Inter_700Bold", color: colors.navy },
    priceUnit: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    discountBadge: { backgroundColor: "#DC2626", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, alignSelf: "center" },
    discountText: { color: "#fff", fontSize: 11, fontFamily: "Inter_600SemiBold" },
    moq: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    specsGrid: { flexDirection: "row", flexWrap: "wrap", backgroundColor: colors.card, borderRadius: 12, padding: 14, gap: 14, borderWidth: 1, borderColor: colors.border },
    specItem: { flexDirection: "row", alignItems: "flex-start", gap: 8, minWidth: "44%" },
    specLabel: { fontSize: 10, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    specValue: { fontSize: 13, color: colors.foreground, fontFamily: "Inter_600SemiBold" },
    sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: colors.foreground, marginTop: 4 },
    description: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular", lineHeight: 22 },
    tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    tag: { backgroundColor: colors.secondary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16 },
    tagText: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    supplierCard: { backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border, gap: 10 },
    supplierRow: { flexDirection: "row", alignItems: "center", gap: 12 },
    supplierAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
    supplierAvatarText: { color: "#fff", fontSize: 18, fontFamily: "Inter_700Bold" },
    supplierName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    supplierLocation: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 1 },
    supplierMeta: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
    supplierRating: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    supplierSep: { color: colors.mutedForeground, fontSize: 12 },
    supplierResponse: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    bottomBar: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", gap: 10, padding: 16, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
    waBtn: { width: 48, height: 48, borderRadius: 12, backgroundColor: "#25D366", alignItems: "center", justifyContent: "center" },
    callBtn: { width: 48, height: 48, borderRadius: 12, backgroundColor: "#2563EB", alignItems: "center", justifyContent: "center" },
    inquiryBtn: { flex: 1, backgroundColor: colors.navy, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 48 },
    inquiryBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  });
