import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import type { Supplier } from "@/context/DataContext";

const PLAN_COLORS: Record<string, string> = {
  platinum: "#7C5CBF",
  gold: "#C9A84C",
  silver: "#9CA3AF",
  free: "#6B7280",
};

const PLAN_LABELS: Record<string, string> = {
  platinum: "Platinum",
  gold: "Gold",
  silver: "Silver",
  free: "Free",
};

interface SupplierCardProps {
  supplier: Supplier;
  compact?: boolean;
}

export function SupplierCard({ supplier, compact = false }: SupplierCardProps) {
  const colors = useColors();
  const s = styles(colors);
  const planColor = PLAN_COLORS[supplier.membershipPlan] ?? colors.mutedForeground;

  if (compact) {
    return (
      <Pressable
        style={({ pressed }) => [s.compactCard, pressed && { opacity: 0.9 }]}
        onPress={() => router.push(`/supplier/${supplier.id}` as never)}
      >
        <Image source={{ uri: supplier.image }} style={s.compactAvatar} />
        <View style={s.compactContent}>
          <Text style={s.businessName} numberOfLines={1}>{supplier.businessName}</Text>
          <View style={s.locationRow}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={s.location} numberOfLines={1}>{supplier.location}</Text>
          </View>
          <View style={s.ratingRow}>
            <Feather name="star" size={12} color={colors.gold} />
            <Text style={s.rating}>{supplier.rating}</Text>
            <Text style={s.reviews}>({supplier.reviewCount})</Text>
          </View>
        </View>
        {supplier.isVerified && (
          <View style={s.verifiedBadge}>
            <Feather name="check-circle" size={14} color="#16A34A" />
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && { opacity: 0.9 }]}
      onPress={() => router.push(`/supplier/${supplier.id}` as never)}
    >
      <View style={s.header}>
        <Image source={{ uri: supplier.image }} style={s.avatar} />
        <View style={s.headerContent}>
          <View style={s.nameRow}>
            <Text style={s.businessName} numberOfLines={1}>{supplier.businessName}</Text>
            {supplier.isVerified && (
              <Feather name="check-circle" size={14} color="#16A34A" />
            )}
          </View>
          <View style={s.locationRow}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={s.location}>{supplier.location}</Text>
          </View>
          <View style={s.badgesRow}>
            <View style={[s.planBadge, { backgroundColor: planColor + "22", borderColor: planColor }]}>
              <Text style={[s.planText, { color: planColor }]}>{PLAN_LABELS[supplier.membershipPlan]}</Text>
            </View>
            {supplier.isFastResponder && (
              <View style={s.fastBadge}>
                <Feather name="zap" size={10} color={colors.gold} />
                <Text style={s.fastText}>Fast Responder</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <Text style={s.description} numberOfLines={2}>{supplier.description}</Text>

      <View style={s.statsRow}>
        <View style={s.statItem}>
          <Text style={s.statValue}>{supplier.productCount}+</Text>
          <Text style={s.statLabel}>Products</Text>
        </View>
        <View style={s.divider} />
        <View style={s.statItem}>
          <Text style={s.statValue}>{supplier.yearsExp}+</Text>
          <Text style={s.statLabel}>Years Exp</Text>
        </View>
        <View style={s.divider} />
        <View style={s.statItem}>
          <Feather name="star" size={12} color={colors.gold} />
          <Text style={s.statValue}>{supplier.rating}</Text>
          <Text style={s.statLabel}>({supplier.reviewCount})</Text>
        </View>
      </View>

      <View style={s.responseRow}>
        <Feather name="clock" size={12} color={colors.mutedForeground} />
        <Text style={s.responseText}>Responds in {supplier.responseTime}</Text>
      </View>
    </Pressable>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 14,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 12,
      gap: 10,
    },
    header: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
    avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.muted },
    headerContent: { flex: 1, gap: 3 },
    nameRow: { flexDirection: "row", alignItems: "center", gap: 5 },
    businessName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground, flex: 1 },
    locationRow: { flexDirection: "row", alignItems: "center", gap: 3 },
    location: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    badgesRow: { flexDirection: "row", gap: 6, flexWrap: "wrap", marginTop: 2 },
    planBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 4, borderWidth: 1 },
    planText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
    fastBadge: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: colors.gold + "22", paddingHorizontal: 7, paddingVertical: 2, borderRadius: 4 },
    fastText: { fontSize: 10, color: colors.gold, fontFamily: "Inter_600SemiBold" },
    description: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular", lineHeight: 18 },
    statsRow: { flexDirection: "row", alignItems: "center", backgroundColor: colors.secondary, borderRadius: 8, padding: 10, justifyContent: "space-around" },
    statItem: { flexDirection: "row", alignItems: "center", gap: 3 },
    statValue: { fontSize: 14, fontFamily: "Inter_700Bold", color: colors.foreground },
    statLabel: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    divider: { width: 1, height: 20, backgroundColor: colors.border },
    responseRow: { flexDirection: "row", alignItems: "center", gap: 5 },
    responseText: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    verifiedBadge: { position: "absolute", top: 8, right: 8 },
    // compact
    compactCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      width: 200,
    },
    compactAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.muted },
    compactContent: { flex: 1, gap: 3 },
    ratingRow: { flexDirection: "row", alignItems: "center", gap: 3 },
    rating: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    reviews: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
  });
