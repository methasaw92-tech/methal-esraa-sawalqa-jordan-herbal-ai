import { useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  I18nManager,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export default function SignUpScreen() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const router = useRouter();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [verifyCode, setVerifyCode] = React.useState("");

  const handleSignUp = async () => {
    const { error } = await signUp.password({ emailAddress: email, password });
    if (error) return;
    if (!error) await signUp.verifications.sendEmailCode();
  };

  const handleVerify = async () => {
    await signUp.verifications.verifyEmailCode({ code: verifyCode });
    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/");
          if (url.startsWith("http")) {
            // handled by Clerk
          } else {
            router.replace("/(tabs)");
          }
        },
      });
    }
  };

  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>🌿</Text>
            <Text style={styles.logoTitle}>دليل النباتات الطبية</Text>
            <Text style={styles.logoSub}>الأردنية</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>تأكيد البريد الإلكتروني</Text>
            <Text style={styles.cardSub}>تم إرسال رمز التحقق إلى {email}</Text>

            <Text style={styles.label}>رمز التحقق</Text>
            <TextInput
              style={styles.input}
              value={verifyCode}
              onChangeText={setVerifyCode}
              placeholder="أدخل الرمز المكون من 6 أرقام"
              placeholderTextColor="#999"
              keyboardType="number-pad"
              textAlign="right"
            />
            {errors?.fields?.code && (
              <Text style={styles.errorText}>{errors.fields.code.message}</Text>
            )}

            <Pressable
              style={[styles.btn, fetchStatus === "fetching" && styles.btnDisabled]}
              onPress={handleVerify}
              disabled={fetchStatus === "fetching"}
            >
              {fetchStatus === "fetching" ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.btnText}>تأكيد</Text>
              )}
            </Pressable>

            <Pressable
              style={styles.secondaryBtn}
              onPress={() => signUp.verifications.sendEmailCode()}
            >
              <Text style={styles.secondaryBtnText}>إعادة إرسال الرمز</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>🌿</Text>
            <Text style={styles.logoTitle}>دليل النباتات الطبية</Text>
            <Text style={styles.logoSub}>الأردنية</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>إنشاء حساب جديد</Text>
            <Text style={styles.cardSub}>انضم إلى مجتمع النباتات الطبية الأردنية</Text>

            <Text style={styles.label}>البريد الإلكتروني</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="أدخل بريدك الإلكتروني"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              textAlign="right"
            />
            {errors?.fields?.emailAddress && (
              <Text style={styles.errorText}>{errors.fields.emailAddress.message}</Text>
            )}

            <Text style={styles.label}>كلمة المرور</Text>
            <View style={styles.inputWrapper}>
              <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                <Text style={styles.eyeIcon}>{showPassword ? "🙈" : "👁️"}</Text>
              </Pressable>
              <TextInput
                style={[styles.input, styles.inputWithIcon]}
                value={password}
                onChangeText={setPassword}
                placeholder="أدخل كلمة المرور (8 أحرف على الأقل)"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                textAlign="right"
              />
            </View>
            {errors?.fields?.password && (
              <Text style={styles.errorText}>{errors.fields.password.message}</Text>
            )}

            <Pressable
              style={[
                styles.btn,
                (!email || !password || fetchStatus === "fetching") && styles.btnDisabled,
              ]}
              onPress={handleSignUp}
              disabled={!email || !password || fetchStatus === "fetching"}
            >
              {fetchStatus === "fetching" ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.btnText}>إنشاء حساب</Text>
              )}
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>أو</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.footer}>
              <Link href="/(auth)/sign-in" asChild>
                <Pressable>
                  <Text style={styles.linkText}>تسجيل الدخول</Text>
                </Pressable>
              </Link>
              <Text style={styles.footerText}>لديك حساب بالفعل؟</Text>
            </View>
          </View>

          <View nativeID="clerk-captcha" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8F6F0",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  logoBox: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoIcon: {
    fontSize: 56,
    marginBottom: 8,
  },
  logoTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2B4434",
    textAlign: "center",
  },
  logoSub: {
    fontSize: 18,
    fontWeight: "600",
    color: "#ABC79A",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2B4434",
    textAlign: "center",
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2B4434",
    marginBottom: 6,
    textAlign: "right",
  },
  input: {
    backgroundColor: "#F8F6F0",
    borderWidth: 1.5,
    borderColor: "#E8E4DC",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#000",
    marginBottom: 16,
    width: "100%",
  },
  inputWrapper: {
    position: "relative",
    marginBottom: 16,
  },
  inputWithIcon: {
    paddingLeft: 44,
    marginBottom: 0,
  },
  eyeBtn: {
    position: "absolute",
    left: 12,
    top: 12,
    zIndex: 1,
  },
  eyeIcon: {
    fontSize: 18,
  },
  btn: {
    backgroundColor: "#2B4434",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  btnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryBtn: {
    alignItems: "center",
    paddingVertical: 10,
  },
  secondaryBtnText: {
    color: "#2B4434",
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E8E4DC",
  },
  dividerText: {
    color: "#999",
    marginHorizontal: 12,
    fontSize: 13,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 8,
  },
  footerText: {
    color: "#666",
    fontSize: 14,
  },
  linkText: {
    color: "#2B4434",
    fontSize: 14,
    fontWeight: "700",
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: -12,
    marginBottom: 12,
    textAlign: "right",
  },
});
