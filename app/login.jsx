// app/login.js
import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "expo-router";

export default function NikeSignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 550,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      alert("Please enter email and password.");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setEmail("");
      setPassword("");
      router.replace("/profile"); // ✅ Redirect to profile
    } catch (error) {
      switch (error.code) {
        case "auth/invalid-email":
          alert("Invalid email format.");
          break;
        case "auth/user-not-found":
          alert("No account found with this email.");
          break;
        case "auth/wrong-password":
          alert("Incorrect password.");
          break;
        case "auth/too-many-requests":
          alert("Too many attempts. Try again later.");
          break;
        default:
          alert(error.message || "Failed to sign in.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <Animated.View
            style={[
              styles.card,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }),
                  },
                ],
              },
            ]}
          >
            {/* Logo */}
            <View style={styles.logoWrap}>
              <Image
                source={{ uri: "https://static.nike.com/a/images/t_logo_primary/f_swoosh_90x90.png" }}
                style={styles.logo}
              />
            </View>

            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.subheading}>Sign in to your Nike account</Text>

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputRow}>
                <Feather name="mail" size={18} color="#666" style={styles.leftIcon} />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor="#9a9a9a"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputRow}>
                <Feather name="lock" size={18} color="#666" style={styles.leftIcon} />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#9a9a9a"
                  secureTextEntry={!showPassword}
                  style={styles.input}
                  returnKeyType="done"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((s) => !s)}
                  style={styles.rightIconBtn}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Feather name={showPassword ? "eye-off" : "eye"} size={18} color="#666" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Remember me */}
            <View style={styles.row}>
              <TouchableOpacity
                style={styles.rememberRow}
                onPress={() => setRemember((r) => !r)}
                activeOpacity={0.8}
              >
                <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
                  {remember && <Feather name="check" size={12} color="#fff" />}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </TouchableOpacity>
            </View>

            {/* Sign In button */}
            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.8 }]}
              onPress={handleSignIn}
              disabled={loading}
              activeOpacity={0.9}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Text style={styles.buttonText}>SIGN IN</Text>
                  <Feather name="arrow-right" size={16} color="#fff" style={styles.btnIcon} />
                </>
              )}
            </TouchableOpacity>

            {/* Signup link */}
            <View style={styles.joinRow}>
              <Text style={styles.memberText}>Not a member? </Text>
              <TouchableOpacity onPress={() => router.push("/signup")} activeOpacity={0.85}>
                <Text style={styles.joinLink}>Join Us</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#111" },
  container: { flex: 1 },
  scrollContainer: { flexGrow: 1, justifyContent: "center", padding: 20 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 22,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },

  logoWrap: {
    backgroundColor: "#f3f3f3",
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 14,
  },
  logo: { width: 72, height: 72, resizeMode: "contain" },

  heading: { fontSize: 22, fontWeight: "800", color: "#222", marginTop: 2 },
  subheading: { color: "#666", fontSize: 13, marginBottom: 16 },

  inputGroup: { marginBottom: 12 },
  label: { color: "#444", fontSize: 13, marginBottom: 6 },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1.5,
    borderBottomColor: "#e6e6e6",
    paddingVertical: 6,
  },
  leftIcon: { marginRight: 8, marginLeft: 2 },
  input: { flex: 1, fontSize: 14, paddingVertical: 6, color: "#222" },
  rightIconBtn: { padding: 6 },

  row: { flexDirection: "row", justifyContent: "flex-start", alignItems: "center", marginTop: 10, marginBottom: 6 },
  rememberRow: { flexDirection: "row", alignItems: "center" },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  checkboxChecked: { backgroundColor: "#111", borderColor: "#111" },
  rememberText: { fontSize: 12, color: "#444" },

  button: {
    backgroundColor: "#111",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  btnIcon: { marginLeft: 8 },

  joinRow: { flexDirection: "row", justifyContent: "center", marginTop: 12 },
  memberText: { color: "#666", fontSize: 13 },
  joinLink: { color: "#111", fontWeight: "700", fontSize: 13 },
});
