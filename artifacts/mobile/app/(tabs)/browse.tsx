import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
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
import { useData } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

const SORT_OPTIONS = ["Relevance", "Price: Low", "Price: High", "Top Rated"];

export default function BrowseScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ q?: string; category?: string }>();
  const { categories, searchProducts } = useData();
  const s = styles(colors);

  const [search, setSearch] = useState(params.q ?? "");
  const [selectedCategory, setSelectedCategory] = useState(params.category ?? "All");
  const [selectedSort, setSelectedSort] = useState("Relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  useEffect(() => {
    if (params.q) setSearch(params.q);
    if (params.category) setSelectedCategory(params.category);
  }, [params.q, params.category]);

  const allCategories = ["All", ...categories.map((c) => c.name)];
  let results = searchProducts(search, selectedCategory === "All" ? undefined : selectedCategory);

  if (verifiedOnly) {
    // for products, show supplier-verified ones (simulated)
    results = results.filter((p) => p.rating >= 4.5);
  }

  if (selectedSort === "Price: Low") results = [...results].sort((a, b) => a.price - b.price);
  else if (selectedSort === "Price: High") results = [...results].sort((a, b) => b.price - a.price);
  else if (selectedSort === "Top Rated") results = [...results].sort((a, b) => b.rating - a.rating);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[s.root, { paddingTop: topPad }]}>
      {/* Top bar */}
      <View style={s.topBar}>
        <View style={{ flex: 1 }}>
          <SearchBar value={search} onChangeText={setSearch} placeholder="Search products, suppliers..." />
        </View>
        <Pressable style={[s.filterBtn, showFilters && s.filterBtnActive]} onPress={() => setShowFilters(!showFilters)}>
          <Feather name="sliders" size={18} color={showFilters ? "#fff" : colors.foreground} />
        </Pressable>
      </View>

      {/* Filter panel */}
      {showFilters && (
        <View style={s.filterPanel}>
          <Text style={s.filterTitle}>Sort By</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {SORT_OPTIONS.map((opt) => (
              <Pressable
                key={opt}
                style={[s.chip, selectedSort === opt && s.chipActive]}
                onPress={() => setSelectedSort(opt)}
              >
                <Text style={[s.chipText, selectedSort === opt && s.chipTextActive]}>{opt}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <View style={s.filterRow}>
            <Text style={s.filterLabel}>Verified Sellers Only</Text>
            <Pressable
              style={[s.toggle, verifiedOnly && s.toggleActive]}
              onPress={() => setVerifiedOnly(!verifiedOnly)}
            >
              <View style={[s.toggleThumb, verifiedOnly && s.toggleThumbActive]} />
            </Pressable>
          </View>
        </View>
      )}

      {/* Category tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.catScroll}
        style={s.catBar}
      >
        {allCategories.map((cat) => (
          <Pressable
            key={cat}
            style={[s.catTab, selectedCategory === cat && s.catTabActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[s.catTabText, selectedCategory === cat && s.catTabTextActive]}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Results info */}
      <View style={s.resultsBar}>
        <Text style={s.resultsText}>{results.length} products found</Text>
        {(search || selectedCategory !== "All") && (
          <Pressable onPress={() => { setSearch(""); setSelectedCategory("All"); }}>
            <Text style={s.clearText}>Clear filters</Text>
          </Pressable>
        )}
      </View>

      {/* Product grid */}
      <FlatList
        data={results}
        keyExtractor={(p) => p.id}
        numColumns={2}
        contentContainerStyle={s.grid}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!results.length}
        renderItem={({ item }) => (
          <View style={s.gridItem}>
            <ProductCard product={item} />
          </View>
        )}
        ListEmptyComponent={
          <View style={s.empty}>
            <Feather name="search" size={48} color={colors.border} />
            <Text style={s.emptyTitle}>No products found</Text>
            <Text style={s.emptyBody}>Try different keywords or categories</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    topBar: { flexDirection: "row", gap: 10, paddingHorizontal: 16, paddingBottom: 12 },
    filterBtn: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12, width: 46, height: 46, alignItems: "center", justifyContent: "center" },
    filterBtnActive: { backgroundColor: colors.navy, borderColor: colors.navy },
    filterPanel: { backgroundColor: colors.card, marginHorizontal: 16, borderRadius: 12, padding: 14, gap: 10, marginBottom: 8, borderWidth: 1, borderColor: colors.border },
    filterTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: colors.secondary, borderWidth: 1, borderColor: colors.border },
    chipActive: { backgroundColor: colors.navy, borderColor: colors.navy },
    chipText: { fontSize: 12, color: colors.foreground, fontFamily: "Inter_500Medium" },
    chipTextActive: { color: "#fff" },
    filterRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    filterLabel: { fontSize: 13, color: colors.foreground, fontFamily: "Inter_400Regular" },
    toggle: { width: 44, height: 24, borderRadius: 12, backgroundColor: colors.border, padding: 2 },
    toggleActive: { backgroundColor: colors.navy },
    toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#fff" },
    toggleThumbActive: { transform: [{ translateX: 20 }] },
    catBar: { maxHeight: 46, marginBottom: 4 },
    catScroll: { paddingHorizontal: 16, gap: 8, alignItems: "center" },
    catTab: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: colors.secondary },
    catTabActive: { backgroundColor: colors.navy },
    catTabText: { fontSize: 13, color: colors.foreground, fontFamily: "Inter_500Medium" },
    catTabTextActive: { color: "#fff" },
    resultsBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8 },
    resultsText: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    clearText: { fontSize: 13, color: colors.gold, fontFamily: "Inter_500Medium" },
    grid: { paddingHorizontal: 16, paddingBottom: 100 },
    row: { justifyContent: "space-between", marginBottom: 12 },
    gridItem: { width: "48%" },
    empty: { alignItems: "center", paddingTop: 60, gap: 10 },
    emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    emptyBody: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
  });
