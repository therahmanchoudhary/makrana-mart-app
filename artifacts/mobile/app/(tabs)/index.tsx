import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { SupplierCard } from "@/components/SupplierCard";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { categories, products, suppliers } = useData();
  const [search, setSearch] = useState("");
  const s = styles(colors);

  const trending = products.filter((p) => p.isTrending);
  const sponsored = products.filter((p) => p.isSponsored);
  const featuredSuppliers = suppliers.slice(0, 4);

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text.length > 1) {
      router.push({ pathname: "/(tabs)/browse", params: { q: text } } as never);
    }
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[s.root, { paddingTop: topPad }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.greeting}>
            {user ? `Namaste, ${user.name.split(" ")[0]}` : "Namaste"}
          </Text>
          <Text style={s.tagline}>India's Premium Marble Marketplace</Text>
        </View>
        <Pressable
          style={s.notifBtn}
          onPress={() => router.push("/chat" as never)}
        >
          <Feather name="bell" size={22} color={colors.foreground} />
          <View style={s.notifDot} />
        </Pressable>
      </View>

      {/* Search */}
      <View style={s.searchWrapper}>
        <SearchBar value={search} onChangeText={handleSearch} />
      </View>

      {/* Banner */}
      <View style={s.banner}>
        <View style={s.bannerContent}>
          <Text style={s.bannerSubtitle}>Premium Quality</Text>
          <Text style={s.bannerTitle}>Makrana{"\n"}Marble Direct</Text>
          <Text style={s.bannerBody}>
            Verified suppliers · Best prices · 500+ products
          </Text>
          <Pressable
            style={s.bannerBtn}
            onPress={() => router.push("/(tabs)/browse" as never)}
          >
            <Text style={s.bannerBtnText}>Browse Now</Text>
            <Feather name="arrow-right" size={14} color="#fff" />
          </Pressable>
        </View>
        <View style={s.bannerDecor}>
          <View style={s.bannerCircle1} />
          <View style={s.bannerCircle2} />
          <Feather name="layers" size={60} color="rgba(255,255,255,0.15)" />
        </View>
      </View>

      {/* Stats strip */}
      <View style={s.statsStrip}>
        {[
          { value: "2,400+", label: "Suppliers" },
          { value: "15,000+", label: "Products" },
          { value: "50,000+", label: "Buyers" },
        ].map((stat, i) => (
          <View key={i} style={s.statItem}>
            <Text style={s.statValue}>{stat.value}</Text>
            <Text style={s.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Categories */}
      <Section
        title="Browse Categories"
        onSeeAll={() => router.push("/(tabs)/browse" as never)}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.hScroll}
      >
        {categories.map((cat) => (
          <Pressable
            key={cat.id}
            style={({ pressed }) => [s.catCard, { backgroundColor: cat.color }, pressed && { opacity: 0.85 }]}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/browse",
                params: { category: cat.name },
              } as never)
            }
          >
            <Feather name={cat.icon as any} size={24} color={colors.navy} />
            <Text style={s.catName}>{cat.name}</Text>
            <Text style={s.catCount}>{cat.productCount} products</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Trending Products */}
      <Section
        title="Trending Products"
        onSeeAll={() => router.push("/(tabs)/browse" as never)}
      />
      <FlatList
        data={trending}
        keyExtractor={(p) => p.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.hScroll}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => <ProductCard product={item} />}
        scrollEnabled={!!trending.length}
      />

      {/* Featured Suppliers */}
      <Section
        title="Top Verified Suppliers"
        onSeeAll={() => router.push("/(tabs)/browse" as never)}
      />
      <View style={s.suppliersWrapper}>
        {featuredSuppliers.map((sup) => (
          <SupplierCard key={sup.id} supplier={sup} />
        ))}
      </View>

      {/* Sponsored Products */}
      <Section
        title="Sponsored Products"
        onSeeAll={() => router.push("/(tabs)/browse" as never)}
      />
      <FlatList
        data={sponsored}
        keyExtractor={(p) => p.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.hScroll}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => <ProductCard product={item} />}
        scrollEnabled={!!sponsored.length}
      />

      {/* Post RFQ banner */}
      <Pressable
        style={({ pressed }) => [s.rfqBanner, pressed && { opacity: 0.9 }]}
        onPress={() => router.push("/(tabs)/rfq" as never)}
      >
        <View>
          <Text style={s.rfqTitle}>Need Bulk Marble?</Text>
          <Text style={s.rfqBody}>Post your requirement and get quotes from 100+ suppliers</Text>
        </View>
        <View style={s.rfqBtn}>
          <Text style={s.rfqBtnText}>Post RFQ</Text>
          <Feather name="arrow-right" size={16} color={colors.navy} />
        </View>
      </Pressable>

      {/* WhatsApp CTA */}
      <Pressable style={s.waBtn} onPress={() => {}}>
        <Feather name="message-circle" size={20} color="#fff" />
        <Text style={s.waBtnText}>Chat on WhatsApp</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({ title, onSeeAll }: { title: string; onSeeAll: () => void }) {
  const colors = useColors();
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, marginTop: 24, marginBottom: 12 }}>
      <Text style={{ fontSize: 17, fontFamily: "Inter_700Bold", color: colors.foreground }}>{title}</Text>
      <Pressable onPress={onSeeAll}>
        <Text style={{ fontSize: 13, color: colors.gold, fontFamily: "Inter_600SemiBold" }}>See All</Text>
      </Pressable>
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingBottom: 12,
    },
    greeting: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.foreground },
    tagline: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 2 },
    notifBtn: { position: "relative", padding: 8 },
    notifDot: { position: "absolute", top: 6, right: 6, width: 8, height: 8, borderRadius: 4, backgroundColor: "#DC2626", borderWidth: 1, borderColor: colors.background },
    searchWrapper: { paddingHorizontal: 16, marginBottom: 16 },
    banner: {
      marginHorizontal: 16,
      borderRadius: 16,
      backgroundColor: colors.navy,
      padding: 20,
      flexDirection: "row",
      overflow: "hidden",
      position: "relative",
    },
    bannerContent: { flex: 1, gap: 6 },
    bannerSubtitle: { fontSize: 12, color: colors.gold, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 1 },
    bannerTitle: { fontSize: 26, fontFamily: "Inter_700Bold", color: "#fff", lineHeight: 32 },
    bannerBody: { fontSize: 12, color: "rgba(255,255,255,0.7)", fontFamily: "Inter_400Regular" },
    bannerBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: colors.gold, alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, marginTop: 4 },
    bannerBtnText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
    bannerDecor: { position: "absolute", right: 10, top: "50%", opacity: 0.3, alignItems: "center" },
    bannerCircle1: { width: 80, height: 80, borderRadius: 40, borderWidth: 20, borderColor: "rgba(255,255,255,0.1)", position: "absolute", top: -60, right: -20 },
    bannerCircle2: { width: 60, height: 60, borderRadius: 30, borderWidth: 15, borderColor: "rgba(255,255,255,0.08)", position: "absolute", bottom: -40, right: 20 },
    statsStrip: { flexDirection: "row", justifyContent: "space-around", marginHorizontal: 16, marginTop: 16, backgroundColor: colors.card, borderRadius: 12, paddingVertical: 14, borderWidth: 1, borderColor: colors.border },
    statItem: { alignItems: "center", gap: 2 },
    statValue: { fontSize: 18, fontFamily: "Inter_700Bold", color: colors.navy },
    statLabel: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    hScroll: { paddingHorizontal: 16 },
    catCard: { width: 100, borderRadius: 12, padding: 12, alignItems: "center", gap: 6, marginRight: 10 },
    catName: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: colors.navy, textAlign: "center" },
    catCount: { fontSize: 10, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    suppliersWrapper: { paddingHorizontal: 16 },
    rfqBanner: { marginHorizontal: 16, marginTop: 24, backgroundColor: colors.gold + "18", borderRadius: 14, padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderWidth: 1, borderColor: colors.gold + "40" },
    rfqTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: colors.navy },
    rfqBody: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 3, maxWidth: 200 },
    rfqBtn: { backgroundColor: colors.gold, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, alignItems: "center", gap: 4 },
    rfqBtnText: { fontSize: 13, fontFamily: "Inter_700Bold", color: colors.navy },
    waBtn: { marginHorizontal: 16, marginTop: 16, backgroundColor: "#25D366", borderRadius: 12, paddingVertical: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
    waBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  });
