import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useData } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { conversations, chatMessages, sendMessage } = useData();
  const [text, setText] = useState("");
  const flatRef = useRef<FlatList>(null);
  const s = styles(colors);

  const conv = conversations.find((c) => c.id === id);
  const messages = chatMessages.filter((m) => m.conversationId === id);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(id ?? "", text.trim());
    setText("");
  };

  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <KeyboardAvoidingView
      style={[s.root, { paddingTop: Platform.OS === "web" ? 67 : insets.top }]}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={s.header}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{conv?.supplierName?.charAt(0) ?? "S"}</Text>
        </View>
        <View style={s.headerInfo}>
          <Text style={s.headerName}>{conv?.supplierName ?? "Supplier"}</Text>
          <View style={s.onlineRow}>
            <View style={s.onlineDot} />
            <Text style={s.onlineText}>Online</Text>
          </View>
        </View>
        <Pressable style={s.callBtn}>
          <Feather name="phone" size={20} color={colors.navy} />
        </Pressable>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={s.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: true })}
        scrollEnabled={!!messages.length}
        renderItem={({ item }) => {
          const isMe = item.senderId === "me";
          return (
            <View style={[s.msgWrapper, isMe && s.msgWrapperMe]}>
              <View style={[s.bubble, isMe ? s.bubbleMe : s.bubbleThem]}>
                <Text style={[s.msgText, isMe && s.msgTextMe]}>{item.text}</Text>
              </View>
              <Text style={[s.msgTime, isMe && { textAlign: "right" }]}>{item.timestamp}</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={s.emptyChat}>
            <Feather name="message-circle" size={40} color={colors.border} />
            <Text style={s.emptyChatText}>Start a conversation</Text>
          </View>
        }
      />

      {/* Input */}
      <View style={[s.inputBar, { paddingBottom: bottomPad + 8 }]}>
        <Pressable style={s.attachBtn}>
          <Feather name="paperclip" size={20} color={colors.mutedForeground} />
        </Pressable>
        <TextInput
          style={s.input}
          value={text}
          onChangeText={setText}
          placeholder="Type a message..."
          placeholderTextColor={colors.mutedForeground}
          multiline
          returnKeyType="send"
          onSubmitEditing={handleSend}
        />
        <Pressable
          style={[s.sendBtn, !text.trim() && s.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!text.trim()}
        >
          <Feather name="send" size={18} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.card },
    backBtn: { padding: 4 },
    avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
    avatarText: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#fff" },
    headerInfo: { flex: 1 },
    headerName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    onlineRow: { flexDirection: "row", alignItems: "center", gap: 4 },
    onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#16A34A" },
    onlineText: { fontSize: 12, color: "#16A34A", fontFamily: "Inter_400Regular" },
    callBtn: { backgroundColor: colors.secondary, width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
    messagesList: { padding: 16, gap: 12, flexGrow: 1 },
    msgWrapper: { maxWidth: "78%", alignSelf: "flex-start" },
    msgWrapperMe: { alignSelf: "flex-end" },
    bubble: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
    bubbleThem: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 4 },
    bubbleMe: { backgroundColor: colors.navy, borderBottomRightRadius: 4 },
    msgText: { fontSize: 14, color: colors.foreground, fontFamily: "Inter_400Regular", lineHeight: 20 },
    msgTextMe: { color: "#fff" },
    msgTime: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 3, paddingHorizontal: 4 },
    emptyChat: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 10 },
    emptyChatText: { fontSize: 15, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    inputBar: { flexDirection: "row", gap: 8, paddingHorizontal: 12, paddingTop: 10, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, alignItems: "flex-end" },
    attachBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
    input: { flex: 1, backgroundColor: colors.background, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: colors.foreground, fontFamily: "Inter_400Regular", maxHeight: 100, borderWidth: 1, borderColor: colors.border },
    sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
    sendBtnDisabled: { opacity: 0.5 },
  });
