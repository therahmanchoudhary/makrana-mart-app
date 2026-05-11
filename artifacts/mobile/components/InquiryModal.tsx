import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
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
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { useColors } from "@/hooks/useColors";

interface InquiryModalProps {
  visible: boolean;
  onClose: () => void;
  supplierId: string;
  supplierName: string;
  productId?: string;
  productTitle?: string;
}

export function InquiryModal({
  visible,
  onClose,
  supplierId,
  supplierName,
  productId,
  productTitle,
}: InquiryModalProps) {
  const colors = useColors();
  const { user } = useAuth();
  const { addInquiry } = useData();
  const s = styles(colors);

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [quantity, setQuantity] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState(user?.location ?? "");
  const [requirement, setRequirement] = useState(
    productTitle ? `I am interested in ${productTitle}. ` : ""
  );

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim() || !requirement.trim()) {
      Alert.alert("Required Fields", "Please fill in your name, phone, and requirement.");
      return;
    }
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addInquiry({
      productId,
      productTitle,
      supplierId,
      supplierName,
      buyerName: name,
      phone,
      requirement,
      quantity,
      budget,
      location,
      status: "new",
    });
    Alert.alert("Inquiry Sent!", `Your inquiry has been sent to ${supplierName}. They will respond within 24 hours.`, [
      { text: "OK", onPress: onClose },
    ]);
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView style={s.root} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={s.header}>
          <View>
            <Text style={s.headerTitle}>Send Inquiry</Text>
            <Text style={s.headerSub}>{supplierName}</Text>
          </View>
          <Pressable onPress={onClose} style={s.closeBtn}>
            <Feather name="x" size={22} color={colors.foreground} />
          </Pressable>
        </View>

        {productTitle && (
          <View style={s.productBanner}>
            <Feather name="package" size={14} color={colors.gold} />
            <Text style={s.productBannerText} numberOfLines={1}>{productTitle}</Text>
          </View>
        )}

        <ScrollView style={s.form} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Field label="Your Name *" value={name} onChange={setName} placeholder="Enter your full name" colors={colors} />
          <Field label="Phone Number *" value={phone} onChange={setPhone} placeholder="+91 XXXXX XXXXX" keyboardType="phone-pad" colors={colors} />
          <Field label="Your Requirement *" value={requirement} onChange={setRequirement} placeholder="Describe what you need..." multiline colors={colors} />
          <Field label="Quantity" value={quantity} onChange={setQuantity} placeholder="e.g. 500 sq ft, 10 pieces" colors={colors} />
          <Field label="Budget" value={budget} onChange={setBudget} placeholder="e.g. ₹50,000 - ₹1,00,000" colors={colors} />
          <Field label="Delivery Location" value={location} onChange={setLocation} placeholder="City, State" colors={colors} />
          <View style={{ height: 20 }} />
        </ScrollView>

        <View style={s.footer}>
          <Pressable style={({ pressed }) => [s.submitBtn, pressed && { opacity: 0.85 }]} onPress={handleSubmit}>
            <Feather name="send" size={18} color="#fff" />
            <Text style={s.submitText}>Send Inquiry</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Field({
  label, value, onChange, placeholder, multiline = false, keyboardType = "default", colors,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  multiline?: boolean;
  keyboardType?: "default" | "phone-pad";
  colors: ReturnType<typeof useColors>;
}) {
  const s = styles(colors);
  return (
    <View style={s.fieldContainer}>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput
        style={[s.fieldInput, multiline && s.fieldMultiline]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        keyboardType={keyboardType}
        textAlignVertical={multiline ? "top" : "center"}
      />
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      padding: 20,
      paddingTop: 24,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: colors.foreground },
    headerSub: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 2 },
    closeBtn: { padding: 4 },
    productBanner: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: colors.gold + "18",
      margin: 16,
      borderRadius: 8,
      padding: 10,
    },
    productBannerText: { fontSize: 13, color: colors.navy, fontFamily: "Inter_500Medium", flex: 1 },
    form: { flex: 1, paddingHorizontal: 16 },
    fieldContainer: { marginTop: 16 },
    fieldLabel: { fontSize: 13, fontFamily: "Inter_500Medium", color: colors.foreground, marginBottom: 6 },
    fieldInput: {
      backgroundColor: colors.card,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      color: colors.foreground,
      fontFamily: "Inter_400Regular",
    },
    fieldMultiline: { height: 90, paddingTop: 10 },
    footer: { padding: 16, paddingBottom: Platform.OS === "ios" ? 34 : 16, borderTopWidth: 1, borderTopColor: colors.border },
    submitBtn: {
      backgroundColor: colors.navy,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderRadius: 12,
      paddingVertical: 14,
    },
    submitText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  });
