import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useData, type RFQ } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

export default function RFQScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { rfqs, addRFQ } = useData();
  const [showModal, setShowModal] = useState(false);
  const s = styles(colors);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[s.root, { paddingTop: topPad }]}>
      <View style={s.header}>
        <View>
          <Text style={s.title}>Request for Quotation</Text>
          <Text style={s.subtitle}>Post your bulk requirement & get quotes</Text>
        </View>
        <Pressable
          style={s.postBtn}
          onPress={() => {
            if (!user) {
              Alert.alert("Login Required", "Please login to post an RFQ.");
              return;
            }
            setShowModal(true);
          }}
        >
          <Feather name="plus" size={18} color="#fff" />
          <Text style={s.postBtnText}>Post RFQ</Text>
        </Pressable>
      </View>

      <FlatList
        data={rfqs}
        keyExtractor={(r) => r.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!rfqs.length}
        renderItem={({ item }) => <RFQCard rfq={item} colors={colors} />}
        ListHeaderComponent={
          <View style={s.infoBanner}>
            <Feather name="info" size={16} color={colors.gold} />
            <Text style={s.infoBannerText}>
              Post your bulk requirement and receive competitive quotes from verified suppliers within 24 hours.
            </Text>
          </View>
        }
      />

      {showModal && (
        <PostRFQModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={(data) => {
            addRFQ({ ...data, postedBy: user?.name ?? "Buyer" });
            setShowModal(false);
            if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert("RFQ Posted!", "Your requirement has been posted. Suppliers will send quotes soon.");
          }}
          colors={colors}
        />
      )}
    </View>
  );
}

function RFQCard({ rfq, colors }: { rfq: RFQ; colors: ReturnType<typeof useColors> }) {
  const s = cardStyles(colors);
  return (
    <View style={s.card}>
      <View style={s.catRow}>
        <View style={s.catBadge}>
          <Text style={s.catText}>{rfq.category}</Text>
        </View>
        <Text style={s.date}>{rfq.createdAt}</Text>
      </View>
      <Text style={s.title}>{rfq.title}</Text>
      <Text style={s.description} numberOfLines={2}>{rfq.description}</Text>
      <View style={s.detailsGrid}>
        <Detail icon="package" label="Quantity" value={rfq.quantity} colors={colors} />
        <Detail icon="dollar-sign" label="Budget" value={rfq.budget} colors={colors} />
        <Detail icon="map-pin" label="Location" value={rfq.location} colors={colors} />
        <Detail icon="calendar" label="Deadline" value={rfq.deadline} colors={colors} />
      </View>
      <View style={s.footer}>
        <View style={s.postedRow}>
          <Feather name="user" size={13} color={colors.mutedForeground} />
          <Text style={s.postedBy}>{rfq.postedBy}</Text>
        </View>
        <View style={s.quotesRow}>
          <Text style={s.quotesCount}>{rfq.quotesCount} Quotes</Text>
          <Pressable style={s.sendBtn}>
            <Text style={s.sendBtnText}>Send Quote</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function Detail({ icon, label, value, colors }: { icon: string; label: string; value: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 5, minWidth: "45%" }}>
      <Feather name={icon as any} size={12} color={colors.gold} />
      <View>
        <Text style={{ fontSize: 10, color: colors.mutedForeground, fontFamily: "Inter_400Regular" }}>{label}</Text>
        <Text style={{ fontSize: 12, color: colors.foreground, fontFamily: "Inter_600SemiBold" }}>{value}</Text>
      </View>
    </View>
  );
}

function PostRFQModal({
  visible, onClose, onSubmit, colors,
}: {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  colors: ReturnType<typeof useColors>;
}) {
  const s = modalStyles(colors);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !category.trim() || !description.trim()) {
      Alert.alert("Required", "Please fill in title, category, and description.");
      return;
    }
    onSubmit({ title, category, quantity, budget, location, description, deadline });
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView style={s.root} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={s.header}>
          <Text style={s.headerTitle}>Post RFQ</Text>
          <Pressable onPress={onClose}><Feather name="x" size={22} color={colors.foreground} /></Pressable>
        </View>
        <ScrollView style={{ flex: 1, padding: 16 }} keyboardShouldPersistTaps="handled">
          {[
            { label: "Requirement Title *", value: title, set: setTitle, placeholder: "e.g. Need 500 sq ft Makrana Marble" },
            { label: "Category *", value: category, set: setCategory, placeholder: "e.g. Marble Slabs, Granite" },
            { label: "Quantity", value: quantity, set: setQuantity, placeholder: "e.g. 500 sq ft, 100 pieces" },
            { label: "Budget", value: budget, set: setBudget, placeholder: "e.g. ₹50,000 - ₹1,00,000" },
            { label: "Delivery Location", value: location, set: setLocation, placeholder: "City, State" },
            { label: "Deadline", value: deadline, set: setDeadline, placeholder: "e.g. 2026-06-30" },
          ].map((f) => (
            <View key={f.label} style={{ marginBottom: 14 }}>
              <Text style={s.fieldLabel}>{f.label}</Text>
              <TextInput
                style={s.input}
                value={f.value}
                onChangeText={f.set}
                placeholder={f.placeholder}
                placeholderTextColor={colors.mutedForeground}
              />
            </View>
          ))}
          <View style={{ marginBottom: 14 }}>
            <Text style={s.fieldLabel}>Description *</Text>
            <TextInput
              style={[s.input, { height: 90, textAlignVertical: "top", paddingTop: 10 }]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your requirement in detail..."
              placeholderTextColor={colors.mutedForeground}
              multiline
            />
          </View>
          <View style={{ height: 20 }} />
        </ScrollView>
        <View style={s.footer}>
          <Pressable style={({ pressed }) => [s.submitBtn, pressed && { opacity: 0.85 }]} onPress={handleSubmit}>
            <Text style={s.submitText}>Post Requirement</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, paddingBottom: 12 },
    title: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.foreground },
    subtitle: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 2 },
    postBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: colors.navy, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
    postBtnText: { color: "#fff", fontSize: 14, fontFamily: "Inter_600SemiBold" },
    list: { paddingHorizontal: 16, paddingBottom: 100, gap: 12 },
    infoBanner: { flexDirection: "row", gap: 10, backgroundColor: colors.gold + "18", padding: 12, borderRadius: 10, marginBottom: 12, alignItems: "flex-start" },
    infoBannerText: { flex: 1, fontSize: 13, color: colors.navy, fontFamily: "Inter_400Regular", lineHeight: 18 },
  });

const cardStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    card: { backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border, gap: 10 },
    catRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    catBadge: { backgroundColor: colors.secondary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    catText: { fontSize: 11, color: colors.navy, fontFamily: "Inter_600SemiBold" },
    date: { fontSize: 11, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    title: { fontSize: 15, fontFamily: "Inter_700Bold", color: colors.foreground, lineHeight: 21 },
    description: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular", lineHeight: 18 },
    detailsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
    footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.border },
    postedRow: { flexDirection: "row", alignItems: "center", gap: 5 },
    postedBy: { fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    quotesRow: { flexDirection: "row", alignItems: "center", gap: 10 },
    quotesCount: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: colors.gold },
    sendBtn: { backgroundColor: colors.navy, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 8 },
    sendBtnText: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
  });

const modalStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, paddingTop: 24, borderBottomWidth: 1, borderBottomColor: colors.border },
    headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: colors.foreground },
    fieldLabel: { fontSize: 13, fontFamily: "Inter_500Medium", color: colors.foreground, marginBottom: 6 },
    input: { backgroundColor: colors.card, borderRadius: 10, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: colors.foreground, fontFamily: "Inter_400Regular" },
    footer: { padding: 16, paddingBottom: Platform.OS === "ios" ? 34 : 16 },
    submitBtn: { backgroundColor: colors.navy, borderRadius: 12, paddingVertical: 14, alignItems: "center" },
    submitText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  });
