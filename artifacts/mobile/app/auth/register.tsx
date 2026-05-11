import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth, type UserRole } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function RegisterScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { register } = useAuth();
  const [role, setRole] = useState<UserRole>("buyer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [loading, setLoading] = useState(false);
  const s = styles(colors);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      Alert.alert("Required", "Please fill all required fields.");
      return;
    }
    setLoading(true);
    const success = await register({ name, email, phone, password, role, businessName });
    setLoading(false);
    if (success) {
      router.replace("/(tabs)" as never);
    } else {
      Alert.alert("Error", "Registration failed. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView style={[s.root, { paddingTop: topPad }]} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Pressable style={s.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>

        <Text style={s.title}>Create Account</Text>
        <Text style={s.subtitle}>Join 50,000+ marble industry professionals</Text>

        {/* Role Toggle */}
        <View style={s.roleToggle}>
          {(["buyer", "seller"] as UserRole[]).map((r) => (
            <Pressable
              key={r}
              style={[s.roleBtn, role === r && s.roleBtnActive]}
              onPress={() => setRole(r)}
            >
              <Feather
                name={r === "buyer" ? "shopping-bag" : "briefcase"}
                size={18}
                color={role === r ? "#fff" : colors.mutedForeground}
              />
              <Text style={[s.roleBtnText, role === r && s.roleBtnTextActive]}>
                {r === "buyer" ? "I am a Buyer" : "I am a Seller"}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={s.form}>
          <Field label="Full Name *" value={name} onChange={setName} placeholder="Enter your full name" icon="user" colors={colors} />
          <Field label="Email Address *" value={email} onChange={setEmail} placeholder="your@email.com" icon="mail" keyboardType="email-address" colors={colors} />
          <Field label="Phone Number *" value={phone} onChange={setPhone} placeholder="+91 XXXXX XXXXX" icon="phone" keyboardType="phone-pad" colors={colors} />
          <Field label="Password *" value={password} onChange={setPassword} placeholder="Create a strong password" icon="lock" secure colors={colors} />

          {role === "seller" && (
            <Field label="Business Name" value={businessName} onChange={setBusinessName} placeholder="Your company name" icon="briefcase" colors={colors} />
          )}
        </View>

        {role === "seller" && (
          <View style={s.sellerInfo}>
            <Feather name="check-circle" size={16} color={colors.gold} />
            <Text style={s.sellerInfoText}>
              As a seller you can list products, receive inquiries, and grow your marble business.
            </Text>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [s.registerBtn, loading && s.btnDisabled, pressed && { opacity: 0.85 }]}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={s.registerBtnText}>{loading ? "Creating Account..." : "Create Account"}</Text>
          {!loading && <Feather name="arrow-right" size={18} color="#fff" />}
        </Pressable>

        <Text style={s.terms}>
          By registering, you agree to our Terms of Service and Privacy Policy
        </Text>

        <View style={s.loginRow}>
          <Text style={s.loginText}>Already have an account? </Text>
          <Pressable onPress={() => router.push("/auth/login" as never)}>
            <Text style={s.loginLink}>Login</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label, value, onChange, placeholder, icon, keyboardType = "default", secure = false, colors,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  icon: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
  secure?: boolean;
  colors: ReturnType<typeof useColors>;
}) {
  const [showPass, setShowPass] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ fontSize: 13, fontFamily: "Inter_500Medium", color: colors.foreground }}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: colors.card, borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, paddingVertical: 12 }}>
        <Feather name={icon as any} size={18} color={colors.mutedForeground} />
        <TextInput
          style={{ flex: 1, fontSize: 15, color: colors.foreground, fontFamily: "Inter_400Regular" }}
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === "email-address" ? "none" : "words"}
          secureTextEntry={secure && !showPass}
        />
        {secure && (
          <Pressable onPress={() => setShowPass(!showPass)}>
            <Feather name={showPass ? "eye-off" : "eye"} size={18} color={colors.mutedForeground} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    scroll: { padding: 20, paddingBottom: 40 },
    backBtn: { marginBottom: 20, alignSelf: "flex-start" },
    title: { fontSize: 28, fontFamily: "Inter_700Bold", color: colors.foreground },
    subtitle: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 4, marginBottom: 24 },
    roleToggle: { flexDirection: "row", backgroundColor: colors.secondary, borderRadius: 12, padding: 4, marginBottom: 24, gap: 4 },
    roleBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 10, borderRadius: 10 },
    roleBtnActive: { backgroundColor: colors.navy },
    roleBtnText: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
    roleBtnTextActive: { color: "#fff" },
    form: { gap: 16, marginBottom: 16 },
    sellerInfo: { flexDirection: "row", gap: 8, backgroundColor: colors.gold + "18", padding: 12, borderRadius: 10, marginBottom: 16, alignItems: "flex-start" },
    sellerInfoText: { flex: 1, fontSize: 13, color: colors.navy, fontFamily: "Inter_400Regular", lineHeight: 18 },
    registerBtn: { backgroundColor: colors.navy, borderRadius: 14, paddingVertical: 15, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
    btnDisabled: { opacity: 0.6 },
    registerBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
    terms: { fontSize: 12, color: colors.mutedForeground, textAlign: "center", marginTop: 12, lineHeight: 17, fontFamily: "Inter_400Regular" },
    loginRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 20 },
    loginText: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    loginLink: { fontSize: 14, color: colors.gold, fontFamily: "Inter_700Bold" },
  });
