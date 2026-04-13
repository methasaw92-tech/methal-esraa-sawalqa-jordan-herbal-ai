import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp, UserProfile } from "@/context/AppContext";

export default function ProfileScreen() {
  const colors = useColors();
  const { t, language, setLanguage, userProfile, setUserProfile } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState<UserProfile>(userProfile);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const toggle = (key: keyof UserProfile) => {
    const updated = { ...profile, [key]: !profile[key] };
    setProfile(updated);
    setUserProfile(updated);
  };

  const profileFields: { key: keyof UserProfile; ar: string; en: string; icon: string; warning?: boolean }[] = [
    { key: "isPregnant", ar: "حامل", en: "Pregnant", icon: "heart", warning: true },
    { key: "isBreastfeeding", ar: "مرضعة", en: "Breastfeeding", icon: "heart", warning: true },
    { key: "hasDiabetes", ar: "مريض سكري", en: "Diabetes", icon: "activity", warning: true },
    { key: "hasHypertension", ar: "ارتفاع ضغط الدم", en: "High Blood Pressure", icon: "trending-up", warning: true },
    { key: "hasKidneyDisease", ar: "أمراض الكلى", en: "Kidney Disease", icon: "droplet", warning: true },
    { key: "hasHeartDisease", ar: "أمراض القلب", en: "Heart Disease", icon: "heart", warning: true },
    { key: "hasChildren", ar: "لدي أطفال صغار", en: "Have Young Children", icon: "users", warning: false },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 100 : insets.bottom + 60 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary, paddingTop: topPad + 16 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#FFF" />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontFamily: "Inter_700Bold" }]}>
          {t("ملفي الصحي", "My Health Profile")}
        </Text>
        <View style={{ width: 30 }} />
      </View>

      <View style={styles.content}>
        {/* Info Box */}
        <View style={[styles.infoBox, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
          <Feather name="info" size={16} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
            {t(
              "معلومات ملفك الصحي تساعدنا في تخصيص التحذيرات والتوصيات المناسبة لك. لن تُشارك هذه المعلومات مع أي جهة.",
              "Your health profile information helps us customize warnings and recommendations for you. This information will not be shared with anyone."
            )}
          </Text>
        </View>

        {/* Health Profile */}
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
          {t("حالتك الصحية", "Your Health Status")}
        </Text>
        {profileFields.map(({ key, ar, en, icon, warning }) => (
          <View key={key} style={[styles.profileRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Switch
              value={profile[key]}
              onValueChange={() => toggle(key)}
              trackColor={{ false: colors.muted, true: warning ? colors.warning + "80" : colors.primary + "80" }}
              thumbColor={profile[key] ? (warning ? colors.warning : colors.primary) : colors.mutedForeground}
            />
            <View style={styles.profileRowContent}>
              <Text style={[styles.profileRowText, { color: colors.foreground, fontFamily: "Inter_500Medium", textAlign: "right" }]}>
                {t(ar, en)}
              </Text>
              {profile[key] && warning && (
                <Text style={[styles.profileWarning, { color: colors.warning, fontFamily: "Inter_400Regular" }]}>
                  {t("سيتم تنبيهك عند النباتات الخطرة", "You will be alerted for dangerous plants")}
                </Text>
              )}
            </View>
            <View style={[styles.profileIconBox, { backgroundColor: colors.muted }]}>
              <Feather name={icon as any} size={18} color={profile[key] ? colors.primary : colors.mutedForeground} />
            </View>
          </View>
        ))}

        {/* Language */}
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Inter_700Bold", marginTop: 24 }]}>
          {t("اللغة", "Language")}
        </Text>
        <View style={styles.languageRow}>
          <TouchableOpacity
            onPress={() => setLanguage("en")}
            style={[
              styles.languageBtn,
              {
                backgroundColor: language === "en" ? colors.primary : colors.card,
                borderColor: language === "en" ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.languageBtnText, { color: language === "en" ? "#FFF" : colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
              English
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setLanguage("ar")}
            style={[
              styles.languageBtn,
              {
                backgroundColor: language === "ar" ? colors.primary : colors.card,
                borderColor: language === "ar" ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.languageBtnText, { color: language === "ar" ? "#FFF" : colors.foreground, fontFamily: "Inter_700Bold" }]}>
              العربية
            </Text>
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <View style={[styles.disclaimer, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Text style={[styles.disclaimerTitle, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
            {t("إخلاء المسؤولية", "Disclaimer")}
          </Text>
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
            {t(
              "المعلومات المقدمة في هذا التطبيق للأغراض التعليمية فقط ولا تُغني عن الاستشارة الطبية المتخصصة. يُرجى استشارة طبيبك أو صيدلانيك قبل استخدام أي نبتة طبية، خاصة إذا كنت تتناول أدوية أو تعاني من حالة صحية مزمنة.",
              "The information provided in this app is for educational purposes only and does not replace specialized medical consultation. Please consult your doctor or pharmacist before using any medicinal herb, especially if you are taking medications or have a chronic health condition."
            )}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, color: "#FFF" },
  content: { padding: 16, gap: 12 },
  infoBox: {
    flexDirection: "row",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
    alignItems: "flex-start",
  },
  infoText: { flex: 1, fontSize: 13, lineHeight: 20 },
  sectionTitle: { fontSize: 16, marginBottom: 4, textAlign: "right" },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  profileRowContent: { flex: 1, paddingHorizontal: 12 },
  profileRowText: { fontSize: 15 },
  profileWarning: { fontSize: 11, marginTop: 2 },
  profileIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  languageRow: { flexDirection: "row", gap: 12 },
  languageBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  languageBtnText: { fontSize: 15 },
  disclaimer: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
    gap: 8,
  },
  disclaimerTitle: { fontSize: 15, textAlign: "right" },
  disclaimerText: { fontSize: 13, lineHeight: 20 },
});
