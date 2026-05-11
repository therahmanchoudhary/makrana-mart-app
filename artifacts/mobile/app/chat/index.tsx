import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useData, type Conversation } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

export default function ChatListScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuth();
  const { conversations } = useData();
  const s = styles(colors);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!isAuthenticated) {
    return (
      <View style={[s.root, s.center, { paddingTop: topPad }]}>
        <Feather name="message-circle" size={56} color={colors.border} />
        <Text style={s.emptyTitle}>Messages</Text>
        <Text style={s.emptyBody}>Login to chat with suppliers</Text>
        <Pressable style={s.loginBtn} onPress={() => router.push("/auth/login" as never)}>
          <Text style={s.loginBtnText}>Login</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[s.root, { paddingTop: topPad }]}>
      <View style={s.header}>
        <Text style={s.title}>Messages</Text>
        <Pressable style={s.composeBtn}>
          <Feather name="edit" size={20} color={colors.navy} />
        </Pressable>
      </View>

      <FlatList
        data={conversations}
        keyExtractor={(c) => c.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!conversations.length}
        renderItem={({ item }) => <ConversationItem item={item} colors={colors} />}
        ListEmptyComponent={
          <View style={s.center}>
            <Feather name="message-circle" size={48} color={colors.border} />
            <Text style={s.emptyTitle}>No conversations yet</Text>
            <Text style={s.emptyBody}>Browse products and contact suppliers to start chatting</Text>
          </View>
        }
      />
    </View>
  );
}

function ConversationItem({ item, colors }: { item: Conversation; colors: ReturnType<typeof useColors> }) {
  const s = itemStyles(colors);
  return (
    <Pressable
      style={({ pressed }) => [s.item, pressed && { opacity: 0.85 }]}
      onPress={() => router.push(`/chat/${item.id}` as never)}
    >
      <View style={s.avatarWrapper}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{item.supplierName.charAt(0)}</Text>
        </View>
        <View style={s.onlineDot} />
      </View>
      <View style={s.content}>
        <View style={s.topRow}>
          <Text style={s.name}>{item.supplierName}</Text>
          <Text style={s.time}>{item.lastMessageTime}</Text>
        </View>
        <View style={s.bottomRow}>
          <Text style={s.lastMsg} numberOfLines={1}>{item.lastMessage}</Text>
          {item.unreadCount > 0 && (
            <View style={s.badge}>
              <Text style={s.badgeText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingHorizontal: 40, paddingTop: 60 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, paddingBottom: 12 },
    title: { fontSize: 24, fontFamily: "Inter_700Bold", color: colors.foreground },
    composeBtn: { backgroundColor: colors.secondary, width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
    list: { paddingHorizontal: 16, paddingBottom: 100 },
    emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold", color: colors.foreground, textAlign: "center" },
    emptyBody: { fontSize: 14, color: colors.mutedForeground, textAlign: "center", fontFamily: "Inter_400Regular", lineHeight: 20 },
    loginBtn: { backgroundColor: colors.navy, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10, marginTop: 8 },
    loginBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_600SemiBold" },
  });

const itemStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    item: { flexDirection: "row", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, alignItems: "center" },
    avatarWrapper: { position: "relative" },
    avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
    avatarText: { fontSize: 20, fontFamily: "Inter_700Bold", color: "#fff" },
    onlineDot: { position: "absolute", bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: "#16A34A", borderWidth: 2, borderColor: colors.background },
    content: { flex: 1 },
    topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    name: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    time: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    bottomRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 3 },
    lastMsg: { flex: 1, fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    badge: { backgroundColor: colors.navy, borderRadius: 10, minWidth: 20, height: 20, alignItems: "center", justifyContent: "center", paddingHorizontal: 5, marginLeft: 8 },
    badgeText: { color: "#fff", fontSize: 11, fontFamily: "Inter_700Bold" },
  });
