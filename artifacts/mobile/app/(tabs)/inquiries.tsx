import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useData, type Inquiry } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

const STATUS_COLORS: Record<string, string> = {
  new: "#2563EB",
  responded: "#16A34A",
  negotiating: "#D97706",
  closed: "#6B7280",
  rejected: "#DC2626",
};

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  responded: "Responded",
  negotiating: "Negotiating",
  closed: "Deal Closed",
  rejected: "Rejected",
};

export default function InquiriesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { inquiries } = useData();
  const s = styles(colors);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!user) {
    return (
      <View style={[s.root, s.center, { paddingTop: topPad }]}>
        <Feather name="inbox" size={56} color={colors.border} />
        <Text style={s.emptyTitle}>My Inquiries</Text>
        <Text style={s.emptyBody}>Login to track your inquiries</Text>
        <Pressable style={s.loginBtn} onPress={() => router.push("/auth/login" as never)}>
          <Text style={s.loginBtnText}>Login / Sign Up</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[s.root, { paddingTop: topPad }]}>
      <View style={s.header}>
        <Text style={s.title}>My Inquiries</Text>
        <Text style={s.count}>{inquiries.length} total</Text>
      </View>

      {inquiries.length === 0 && (
        <View style={s.center}>
          <Feather name="inbox" size={56} color={colors.border} />
          <Text style={s.emptyTitle}>No inquiries yet</Text>
          <Text style={s.emptyBody}>Send inquiries from product pages to track them here</Text>
          <Pressable style={s.browseBtn} onPress={() => router.push("/(tabs)/browse" as never)}>
            <Text style={s.browseBtnText}>Browse Products</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={inquiries}
        keyExtractor={(i) => i.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!inquiries.length}
        renderItem={({ item }) => <InquiryCard inquiry={item} colors={colors} />}
      />
    </View>
  );
}

function InquiryCard({ inquiry, colors }: { inquiry: Inquiry; colors: ReturnType<typeof useColors> }) {
  const s = cardStyles(colors);
  const statusColor = STATUS_COLORS[inquiry.status] ?? colors.mutedForeground;
  const statusLabel = STATUS_LABELS[inquiry.status] ?? inquiry.status;

  return (
    <View style={s.card}>
      <View style={s.topRow}>
        <View style={[s.statusBadge, { backgroundColor: statusColor + "18", borderColor: statusColor + "44" }]}>
          <View style={[s.statusDot, { backgroundColor: statusColor }]} />
          <Text style={[s.statusText, { color: statusColor }]}>{statusLabel}</Text>
        </View>
        <Text style={s.date}>{new Date(inquiry.createdAt).toLocaleDateString("en-IN")}</Text>
      </View>

      {inquiry.productTitle && (
        <Text style={s.productTitle} numberOfLines={1}>{inquiry.productTitle}</Text>
      )}

      <Text style={s.supplierName}>{inquiry.supplierName}</Text>

      <Text style={s.requirement} numberOfLines={2}>{inquiry.requirement}</Text>

      <View style={s.detailsRow}>
        {inquiry.quantity && (
          <View style={s.detail}>
            <Feather name="package" size={12} color={colors.gold} />
            <Text style={s.detailText}>{inquiry.quantity}</Text>
          </View>
        )}
        {inquiry.budget && (
          <View style={s.detail}>
            <Feather name="dollar-sign" size={12} color={colors.gold} />
            <Text style={s.detailText}>{inquiry.budget}</Text>
          </View>
        )}
        {inquiry.location && (
          <View style={s.detail}>
            <Feather name="map-pin" size={12} color={colors.gold} />
            <Text style={s.detailText}>{inquiry.location}</Text>
          </View>
        )}
      </View>

      <View style={s.actions}>
        <Pressable style={s.actionBtn}>
          <Feather name="message-circle" size={15} color={colors.navy} />
          <Text style={s.actionText}>Chat</Text>
        </Pressable>
        <Pressable style={s.actionBtn}>
          <Feather name="phone" size={15} color={colors.navy} />
          <Text style={s.actionText}>Call</Text>
        </Pressable>
        <Pressable style={[s.actionBtn, { backgroundColor: "#25D366" + "18" }]}>
          <Feather name="message-square" size={15} color="#25D366" />
          <Text style={[s.actionText, { color: "#25D366" }]}>WhatsApp</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingHorizontal: 40 },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, paddingBottom: 12 },
    title: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.foreground },
    count: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    list: { paddingHorizontal: 16, paddingBottom: 100, gap: 12 },
    emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold", color: colors.foreground, textAlign: "center" },
    emptyBody: { fontSize: 14, color: colors.mutedForeground, textAlign: "center", fontFamily: "Inter_400Regular", lineHeight: 20 },
    loginBtn: { backgroundColor: colors.navy, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10, marginTop: 8 },
    loginBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
    browseBtn: { backgroundColor: colors.secondary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10, marginTop: 8 },
    browseBtnText: { color: colors.navy, fontSize: 15, fontFamily: "Inter_600SemiBold" },
  });

const cardStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    card: { backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border, gap: 8 },
    topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    statusBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, borderWidth: 1 },
    statusDot: { width: 6, height: 6, borderRadius: 3 },
    statusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
    date: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    productTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    supplierName: { fontSize: 13, color: colors.gold, fontFamily: "Inter_500Medium" },
    requirement: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular", lineHeight: 18 },
    detailsRow: { flexDirection: "row", gap: 12, flexWrap: "wrap" },
    detail: { flexDirection: "row", alignItems: "center", gap: 4 },
    detailText: { fontSize: 12, color: colors.foreground, fontFamily: "Inter_400Regular" },
    actions: { flexDirection: "row", gap: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.border },
    actionBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: colors.secondary, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8, flex: 1, justifyContent: "center" },
    actionText: { fontSize: 12, color: colors.navy, fontFamily: "Inter_600SemiBold" },
  });
