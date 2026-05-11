import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useData } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";
import type { Product } from "@/context/DataContext";

interface ProductCardProps {
  product: Product;
  horizontal?: boolean;
}

export function ProductCard({ product, horizontal = false }: ProductCardProps) {
  const colors = useColors();
  const { favorites, toggleFavorite } = useData();
  const isFav = favorites.includes(product.id);

  const handleFavorite = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(product.id);
  };

  const s = styles(colors);

  if (horizontal) {
    return (
      <Pressable
        style={({ pressed }) => [s.hCard, pressed && { opacity: 0.9 }]}
        onPress={() => router.push(`/product/${product.id}` as never)}
      >
        <Image source={{ uri: product.image }} style={s.hImage} />
        <View style={s.hContent}>
          {product.isSponsored && (
            <View style={s.sponsoredBadge}>
              <Text style={s.sponsoredText}>Sponsored</Text>
            </View>
          )}
          <Text style={s.hTitle} numberOfLines={2}>{product.title}</Text>
          <Text style={s.supplier} numberOfLines={1}>{product.supplierName}</Text>
          <View style={s.priceRow}>
            <Text style={s.price}>₹{product.price.toLocaleString()}</Text>
            <Text style={s.priceUnit}> {product.priceUnit}</Text>
          </View>
          <Text style={s.moq}>MOQ: {product.moq} {product.moqUnit}</Text>
          <View style={s.ratingRow}>
            <Feather name="star" size={12} color={colors.gold} />
            <Text style={s.rating}>{product.rating} ({product.reviewCount})</Text>
          </View>
        </View>
        <Pressable style={s.favBtn} onPress={handleFavorite}>
          <Feather name="heart" size={16} color={isFav ? "#DC2626" : colors.mutedForeground} />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && { opacity: 0.9 }]}
      onPress={() => router.push(`/product/${product.id}` as never)}
    >
      <View style={s.imageContainer}>
        <Image source={{ uri: product.image }} style={s.image} />
        <Pressable style={s.favBtn} onPress={handleFavorite}>
          <Feather name="heart" size={16} color={isFav ? "#DC2626" : colors.mutedForeground} />
        </Pressable>
        {product.isTrending && (
          <View style={s.trendBadge}>
            <Text style={s.trendText}>Trending</Text>
          </View>
        )}
        {product.discount && (
          <View style={s.discountBadge}>
            <Text style={s.discountText}>{product.discount}% OFF</Text>
          </View>
        )}
      </View>
      <View style={s.content}>
        <Text style={s.title} numberOfLines={2}>{product.title}</Text>
        <Text style={s.supplier} numberOfLines={1}>{product.supplierName}</Text>
        <View style={s.priceRow}>
          <Text style={s.price}>₹{product.price.toLocaleString()}</Text>
          <Text style={s.priceUnit}> {product.priceUnit}</Text>
        </View>
        <View style={s.bottomRow}>
          <View style={s.ratingRow}>
            <Feather name="star" size={12} color={colors.gold} />
            <Text style={s.rating}>{product.rating}</Text>
          </View>
          <Text style={s.moq}>MOQ: {product.moq} {product.moqUnit}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: 12,
      overflow: "hidden",
      borderWidth: 1,
      borderColor: colors.border,
      width: 180,
    },
    imageContainer: { position: "relative" },
    image: { width: "100%", height: 140, backgroundColor: colors.muted },
    favBtn: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: "rgba(255,255,255,0.9)",
      borderRadius: 20,
      padding: 6,
    },
    trendBadge: {
      position: "absolute",
      top: 8,
      left: 8,
      backgroundColor: colors.gold,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
    },
    trendText: { color: "#fff", fontSize: 10, fontFamily: "Inter_600SemiBold" },
    discountBadge: {
      position: "absolute",
      bottom: 8,
      left: 8,
      backgroundColor: "#DC2626",
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
    },
    discountText: { color: "#fff", fontSize: 10, fontFamily: "Inter_600SemiBold" },
    content: { padding: 10, gap: 3 },
    title: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: colors.foreground, lineHeight: 18 },
    supplier: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    priceRow: { flexDirection: "row", alignItems: "baseline", marginTop: 2 },
    price: { fontSize: 15, fontFamily: "Inter_700Bold", color: colors.navy },
    priceUnit: { fontSize: 10, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    bottomRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 2 },
    ratingRow: { flexDirection: "row", alignItems: "center", gap: 3 },
    rating: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    moq: { fontSize: 10, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    sponsoredBadge: { backgroundColor: "#F3EDE4", borderRadius: 4, paddingHorizontal: 6, paddingVertical: 1, alignSelf: "flex-start", marginBottom: 2 },
    sponsoredText: { fontSize: 9, color: colors.stone, fontFamily: "Inter_500Medium" },
    hCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      flexDirection: "row",
      overflow: "hidden",
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 12,
    },
    hImage: { width: 110, height: 110, backgroundColor: colors.muted },
    hContent: { flex: 1, padding: 10, gap: 3 },
    hTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: colors.foreground, lineHeight: 19 },
  });
