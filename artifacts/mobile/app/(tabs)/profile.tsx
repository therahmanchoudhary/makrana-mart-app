import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const PLAN_COLORS: Record<string, string> = {
  platinum: "#7C5CBF",
  gold: "#C9A84C",
  silver: "#9CA3AF",
  free: "#6B7280",
};

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout, isAuthenticated } = useAuth();
  const s = styles(colors);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!isAuthenticated) {
    return (
      <View style={[s.root, s.center, { paddingTop: topPad }]}>
        <View style={s.avatarPlaceholder}>
          <Feather name="user" size={40} color={colors.mutedForeground} />
        </View>
        <Text style={s.signInTitle}>Join Makrana Mart</Text>
        <Text style={s.signInBody}>Sign in to manage inquiries, track orders, and connect with suppliers</Text>
        <Pressable style={s.loginBtn} onPress={() => router.push("/auth/login" as never)}>
          <Text style={s.loginBtnText}>Login / Sign Up</Text>
        </Pressable>
        <Text style={s.demoHint}>Demo: use buyer@demo.com or seller@demo.com</Text>
      </View>
    );
  }

  const planColor = PLAN_COLORS[user?.membershipPlan ?? "free"] ?? colors.mutedForeground;

  return (
    <ScrollView
      style={[s.root, { paddingTop: topPad }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      {/* Profile Card */}
      <View style={s.profileCard}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={s.profileInfo}>
          <View style={s.nameRow}>
            <Text style={s.name}>{user?.name}</Text>
            {user?.isVerified && (
              <Feather name="check-circle" size={16} color="#16A34A" />
            )}
          </View>
          <Text style={s.email}>{user?.email}</Text>
          <View style={s.roleRow}>
            <View style={s.roleBadge}>
              <Text style={s.roleText}>{user?.role?.toUpperCase()}</Text>
            </View>
            {user?.membershipPlan && user.membershipPlan !== "free" && (
              <View style={[s.planBadge, { backgroundColor: planColor + "22" }]}>
                <Text style={[s.planText, { color: planColor }]}>
                  {user.membershipPlan.charAt(0).toUpperCase() + user.membershipPlan.slice(1)} Member
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Seller Info */}
      {user?.role === "seller" && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Business Details</Text>
          {user.businessName && <InfoRow icon="briefcase" label="Business" value={user.businessName} colors={colors} />}
          {user.gstNumber && <InfoRow icon="file-text" label="GST Number" value={user.gstNumber} colors={colors} />}
          {user.location && <InfoRow icon="map-pin" label="Location" value={user.location} colors={colors} />}
        </View>
      )}

      {/* Buyer Quick Stats */}
      {user?.role === "buyer" && (
        <View style={s.statsRow}>
          {[
            { icon: "send", label: "Inquiries", value: "0" },
            { icon: "heart", label: "Favorites", value: "0" },
            { icon: "shopping-bag", label: "Orders", value: "0" },
          ].map((stat) => (
            <View key={stat.label} style={s.statCard}>
              <Feather name={stat.icon as any} size={22} color={colors.gold} />
              <Text style={s.statValue}>{stat.value}</Text>
              <Text style={s.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Membership Upgrade */}
      <Pressable style={s.upgradeBanner}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={s.upgradeTitle}>Upgrade Membership</Text>
          <Text style={s.upgradeBody}>Get more visibility, leads, and features</Text>
        </View>
        <View style={s.upgradeBtn}>
          <Text style={s.upgradeBtnText}>View Plans</Text>
        </View>
      </Pressable>

      {/* Menu Items */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>Account</Text>
        {[
          { icon: "user", label: "Edit Profile", onPress: () => {} },
          { icon: "inbox", label: "My Inquiries", onPress: () => router.push("/(tabs)/inquiries" as never) },
          { icon: "heart", label: "Saved Products", onPress: () => {} },
          { icon: "star", label: "My Reviews", onPress: () => {} },
          { icon: "bell", label: "Notifications", onPress: () => {} },
        ].map((item) => (
          <Pressable
            key={item.label}
            style={({ pressed }) => [s.menuItem, pressed && { opacity: 0.7 }]}
            onPress={item.onPress}
          >
            <View style={s.menuLeft}>
              <View style={s.menuIcon}>
                <Feather name={item.icon as any} size={18} color={colors.navy} />
              </View>
              <Text style={s.menuLabel}>{item.label}</Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </Pressable>
        ))}
      </View>

      {user?.role === "seller" && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Seller Tools</Text>
          {[
            { icon: "plus-circle", label: "Add Product", onPress: () => {} },
            { icon: "bar-chart-2", label: "Analytics", onPress: () => {} },
            { icon: "layers", label: "Manage Products", onPress: () => {} },
            { icon: "users", label: "Lead CRM", onPress: () => {} },
          ].map((item) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => [s.menuItem, pressed && { opacity: 0.7 }]}
              onPress={item.onPress}
            >
              <View style={s.menuLeft}>
                <View style={s.menuIcon}>
                  <Feather name={item.icon as any} size={18} color={colors.gold} />
                </View>
                <Text style={s.menuLabel}>{item.label}</Text>
              </View>
              <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
            </Pressable>
          ))}
        </View>
      )}

      <View style={s.section}>
        <Text style={s.sectionTitle}>Support</Text>
        {[
          { icon: "help-circle", label: "Help & Support" },
          { icon: "info", label: "About Makrana Mart" },
          { icon: "shield", label: "Privacy Policy" },
        ].map((item) => (
          <Pressable key={item.label} style={s.menuItem}>
            <View style={s.menuLeft}>
              <View style={s.menuIcon}>
                <Feather name={item.icon as any} size={18} color={colors.mutedForeground} />
              </View>
              <Text style={s.menuLabel}>{item.label}</Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </Pressable>
        ))}
      </View>

      <Pressable
        style={s.logoutBtn}
        onPress={() => {
          Alert.alert("Logout", "Are you sure you want to logout?", [
            { text: "Cancel", style: "cancel" },
            { text: "Logout", style: "destructive", onPress: logout },
          ]);
        }}
      >
        <Feather name="log-out" size={18} color="#DC2626" />
        <Text style={s.logoutText}>Logout</Text>
      </Pressable>
    </ScrollView>
  );
}

function InfoRow({ icon, label, value, colors }: { icon: string; label: string; value: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <Feather name={icon as any} size={16} color={colors.gold} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" }}>{label}</Text>
        <Text style={{ fontSize: 14, color: colors.foreground, fontFamily: "Inter_500Medium" }}>{value}</Text>
      </View>
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingHorizontal: 40 },
    avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.secondary, alignItems: "center", justifyContent: "center" },
    signInTitle: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.foreground },
    signInBody: { fontSize: 14, color: colors.mutedForeground, textAlign: "center", fontFamily: "Inter_400Regular", lineHeight: 20 },
    loginBtn: { backgroundColor: colors.navy, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12, marginTop: 8 },
    loginBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
    demoHint: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 4 },
    profileCard: { flexDirection: "row", gap: 14, alignItems: "center", padding: 16, backgroundColor: colors.card, marginHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 16 },
    avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
    avatarText: { fontSize: 24, fontFamily: "Inter_700Bold", color: "#fff" },
    profileInfo: { flex: 1, gap: 4 },
    nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
    name: { fontSize: 18, fontFamily: "Inter_700Bold", color: colors.foreground },
    email: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    roleRow: { flexDirection: "row", gap: 8, marginTop: 2 },
    roleBadge: { backgroundColor: colors.navy + "18", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    roleText: { fontSize: 10, color: colors.navy, fontFamily: "Inter_700Bold", letterSpacing: 0.5 },
    planBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    planText: { fontSize: 10, fontFamily: "Inter_700Bold" },
    statsRow: { flexDirection: "row", marginHorizontal: 16, marginBottom: 16, gap: 10 },
    statCard: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 14, alignItems: "center", gap: 4, borderWidth: 1, borderColor: colors.border },
    statValue: { fontSize: 20, fontFamily: "Inter_700Bold", color: colors.foreground },
    statLabel: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    upgradeBanner: { marginHorizontal: 16, marginBottom: 16, backgroundColor: colors.gold, borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", gap: 10 },
    upgradeTitle: { fontSize: 15, fontFamily: "Inter_700Bold", color: colors.navy },
    upgradeBody: { fontSize: 12, color: colors.navy, fontFamily: "Inter_400Regular", opacity: 0.7 },
    upgradeBtn: { backgroundColor: colors.navy, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
    upgradeBtnText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
    section: { marginHorizontal: 16, marginBottom: 16, backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 4 },
    sectionTitle: { fontSize: 14, fontFamily: "Inter_700Bold", color: colors.foreground, marginBottom: 8 },
    menuItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 10 },
    menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
    menuIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.secondary, alignItems: "center", justifyContent: "center" },
    menuLabel: { fontSize: 14, color: colors.foreground, fontFamily: "Inter_500Medium" },
    logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginHorizontal: 16, marginBottom: 16, paddingVertical: 14, borderRadius: 12, backgroundColor: "#DC262618", borderWidth: 1, borderColor: "#DC262630" },
    logoutText: { fontSize: 15, color: "#DC2626", fontFamily: "Inter_600SemiBold" },
  });
