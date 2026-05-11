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
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function LoginScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const s = styles(colors);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Required", "Please enter your email and password.");
      return;
    }
    setLoading(true);
    const success = await login(email.trim(), password);
    setLoading(false);
    if (success) {
      router.replace("/(tabs)" as never);
    } else {
      Alert.alert("Login Failed", "Invalid email or password. Try buyer@demo.com or seller@demo.com with any password.");
    }
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <KeyboardAvoidingView style={[s.root, { paddingTop: topPad }]} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {/* Back */}
        <Pressable style={s.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>

        {/* Brand */}
        <View style={s.brand}>
          <View style={s.logoBox}>
            <Feather name="layers" size={32} color={colors.gold} />
          </View>
          <Text style={s.brandName}>Makrana Mart</Text>
          <Text style={s.brandTagline}>India's Marble B2B Marketplace</Text>
        </View>

        {/* Title */}
        <Text style={s.title}>Welcome Back</Text>
        <Text style={s.subtitle}>Login to your account</Text>

        {/* Form */}
        <View style={s.form}>
          <View style={s.field}>
            <Text style={s.fieldLabel}>Email</Text>
            <View style={s.inputWrapper}>
              <Feather name="mail" size={18} color={colors.mutedForeground} />
              <TextInput
                style={s.input}
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={s.field}>
            <Text style={s.fieldLabel}>Password</Text>
            <View style={s.inputWrapper}>
              <Feather name="lock" size={18} color={colors.mutedForeground} />
              <TextInput
                style={s.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor={colors.mutedForeground}
                secureTextEntry={!showPass}
              />
              <Pressable onPress={() => setShowPass(!showPass)}>
                <Feather name={showPass ? "eye-off" : "eye"} size={18} color={colors.mutedForeground} />
              </Pressable>
            </View>
          </View>

          <Pressable style={s.forgotBtn}>
            <Text style={s.forgotText}>Forgot Password?</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [s.loginBtn, loading && s.loginBtnDisabled, pressed && { opacity: 0.85 }]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <Text style={s.loginBtnText}>Logging in...</Text>
            ) : (
              <>
                <Text style={s.loginBtnText}>Login</Text>
                <Feather name="arrow-right" size={18} color="#fff" />
              </>
            )}
          </Pressable>

          {/* Demo hint */}
          <View style={s.demoBox}>
            <Text style={s.demoTitle}>Demo Accounts</Text>
            <Pressable onPress={() => { setEmail("buyer@demo.com"); setPassword("demo"); }}>
              <Text style={s.demoLink}>Buyer: buyer@demo.com (any password)</Text>
            </Pressable>
            <Pressable onPress={() => { setEmail("seller@demo.com"); setPassword("demo"); }}>
              <Text style={s.demoLink}>Seller: seller@demo.com (any password)</Text>
            </Pressable>
          </View>

          <View style={s.dividerRow}>
            <View style={s.divider} />
            <Text style={s.dividerText}>or continue with</Text>
            <View style={s.divider} />
          </View>

          <Pressable style={s.whatsappBtn}>
            <Feather name="message-circle" size={20} color="#25D366" />
            <Text style={s.whatsappBtnText}>OTP via WhatsApp</Text>
          </Pressable>
        </View>

        {/* Register link */}
        <View style={s.registerRow}>
          <Text style={s.registerText}>Don't have an account? </Text>
          <Pressable onPress={() => router.push("/auth/register" as never)}>
            <Text style={s.registerLink}>Sign Up Free</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    scroll: { padding: 20, paddingBottom: 40 },
    backBtn: { marginBottom: 16, alignSelf: "flex-start" },
    brand: { alignItems: "center", marginBottom: 32, gap: 8 },
    logoBox: { width: 64, height: 64, borderRadius: 20, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
    brandName: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.navy },
    brandTagline: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    title: { fontSize: 28, fontFamily: "Inter_700Bold", color: colors.foreground },
    subtitle: { fontSize: 15, color: colors.mutedForeground, fontFamily: "Inter_400Regular", marginTop: 4, marginBottom: 28 },
    form: { gap: 16 },
    field: { gap: 6 },
    fieldLabel: { fontSize: 13, fontFamily: "Inter_500Medium", color: colors.foreground },
    inputWrapper: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: colors.card, borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, paddingVertical: 12 },
    input: { flex: 1, fontSize: 15, color: colors.foreground, fontFamily: "Inter_400Regular" },
    forgotBtn: { alignSelf: "flex-end", marginTop: -8 },
    forgotText: { fontSize: 13, color: colors.gold, fontFamily: "Inter_500Medium" },
    loginBtn: { backgroundColor: colors.navy, borderRadius: 14, paddingVertical: 15, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4 },
    loginBtnDisabled: { opacity: 0.6 },
    loginBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_600SemiBold" },
    demoBox: { backgroundColor: colors.secondary, borderRadius: 10, padding: 12, gap: 4 },
    demoTitle: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: colors.mutedForeground, marginBottom: 2 },
    demoLink: { fontSize: 13, color: colors.gold, fontFamily: "Inter_500Medium" },
    dividerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
    divider: { flex: 1, height: 1, backgroundColor: colors.border },
    dividerText: { fontSize: 13, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    whatsappBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, backgroundColor: colors.card, borderRadius: 14, paddingVertical: 14, borderWidth: 1, borderColor: colors.border },
    whatsappBtnText: { fontSize: 15, color: colors.foreground, fontFamily: "Inter_600SemiBold" },
    registerRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 28 },
    registerText: { fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
    registerLink: { fontSize: 14, color: colors.gold, fontFamily: "Inter_700Bold" },
  });
