import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
  Linking,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { getPlantById } from "@/data/plants";

const TABS = ["overview", "chemistry", "warnings", "dosage"] as const;
type Tab = typeof TABS[number];

export default function PlantDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { t, language, toggleSavedPlant, isPlantSaved, userProfile } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const plant = getPlantById(id as string);
  if (!plant) return null;

  const lang = language as "ar" | "en";
  const saved = isPlantSaved(plant.id);

  const hasPersonalWarning =
    (userProfile.isPregnant && plant.contraindications.pregnant) ||
    (userProfile.hasDiabetes && plant.contraindications.diabetes) ||
    (userProfile.hasHypertension && plant.contraindications.hypertension) ||
    (userProfile.hasKidneyDisease && plant.contraindications.kidneyDisease) ||
    (userProfile.hasHeartDisease && plant.contraindications.heartDisease) ||
    (userProfile.isBreastfeeding && plant.contraindications.breastfeeding);

  const openPubChem = () => {
    if (plant.pubchemCid) {
      Linking.openURL(`https://pubchem.ncbi.nlm.nih.gov/compound/${plant.pubchemCid}`);
    }
  };

  const tabLabels: Record<Tab, { ar: string; en: string }> = {
    overview: { ar: "نظرة عامة", en: "Overview" },
    chemistry: { ar: "الكيمياء", en: "Chemistry" },
    warnings: { ar: "التحذيرات", en: "Warnings" },
    dosage: { ar: "الجرعة", en: "Dosage" },
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Hero Image */}
      <View style={[styles.heroContainer, { paddingTop: topPad }]}>
        <Image source={plant.image} style={styles.heroImage} />
        <LinearGradient
          colors={["rgba(0,0,0,0.5)", "transparent", "rgba(0,0,0,0.7)"]}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={[styles.heroHeader, { top: topPad + 8 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: "rgba(0,0,0,0.4)" }]}
          >
            <Feather name="arrow-left" size={20} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => toggleSavedPlant(plant.id)}
            style={[styles.backButton, { backgroundColor: "rgba(0,0,0,0.4)" }]}
          >
            <Feather name={saved ? "bookmark" : "bookmark"} size={20} color={saved ? colors.accent : "#FFF"} />
          </TouchableOpacity>
        </View>
        <View style={styles.heroContent}>
          <Text style={[styles.heroNameAr, { fontFamily: "Inter_700Bold" }]}>{plant.nameAr}</Text>
          <Text style={[styles.heroNameEn, { fontFamily: "Inter_400Regular" }]}>{plant.nameEn}</Text>
          <Text style={[styles.heroScientific, { fontFamily: "Inter_500Medium" }]}>{plant.scientificName}</Text>
        </View>
      </View>

      {/* Personal Warning */}
      {hasPersonalWarning && (
        <View style={[styles.personalWarning, { backgroundColor: colors.warning }]}>
          <Feather name="alert-triangle" size={16} color="#FFF" />
          <Text style={[styles.personalWarningText, { fontFamily: "Inter_600SemiBold" }]}>
            {t("تحذير: هذه النبتة قد لا تكون مناسبة لحالتك الصحية", "Warning: This plant may not be suitable for your health condition")}
          </Text>
        </View>
      )}

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                activeTab === tab && { borderBottomColor: colors.primary, borderBottomWidth: 2 },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: activeTab === tab ? colors.primary : colors.mutedForeground,
                    fontFamily: activeTab === tab ? "Inter_600SemiBold" : "Inter_400Regular",
                  },
                ]}
              >
                {t(tabLabels[tab].ar, tabLabels[tab].en)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Tab Content */}
      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: Platform.OS === "web" ? 100 : insets.bottom + 60 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "overview" && (
          <View>
            {/* Special status badges */}
            {(plant.isProtected || plant.isToxic) && (
              <View style={styles.badgesRow}>
                {plant.isProtected && (
                  <View style={[styles.statusBadge, { backgroundColor: "#10B981" }]}>
                    <Feather name="shield" size={12} color="#FFF" />
                    <Text style={[styles.statusBadgeText, { fontFamily: "Inter_600SemiBold" }]}>
                      {t("نبتة محمية وطنياً", "Nationally Protected")}
                    </Text>
                  </View>
                )}
                {plant.isToxic && (
                  <View style={[styles.statusBadge, { backgroundColor: "#EF4444" }]}>
                    <Feather name="alert-octagon" size={12} color="#FFF" />
                    <Text style={[styles.statusBadgeText, { fontFamily: "Inter_600SemiBold" }]}>
                      {t("نبتة سامة", "Toxic Plant")}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Description */}
            <SectionCard title={t("نظرة عامة", "Overview")} colors={colors}>
              <Text style={[styles.bodyText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {plant.description[lang]}
              </Text>
            </SectionCard>

            {/* Other names + Family */}
            {(plant.otherNames || plant.family) && (
              <SectionCard title={t("التصنيف والأسماء", "Classification & Names")} colors={colors}>
                {plant.family && (
                  <View style={[styles.infoRow, { marginBottom: 8 }]}>
                    <Feather name="layers" size={14} color={colors.primary} />
                    <Text style={[styles.infoText, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                      {t("الفصيلة", "Family")}: {plant.family[lang]}
                    </Text>
                  </View>
                )}
                {plant.otherNames && plant.otherNames[lang].length > 0 && (
                  <View>
                    <Text style={[styles.bodyText, { color: colors.mutedForeground, fontFamily: "Inter_500Medium", textAlign: "right", marginBottom: 6 }]}>
                      {t("أسماء أخرى:", "Other names:")}
                    </Text>
                    <View style={styles.compoundsList}>
                      {plant.otherNames[lang].map((name, i) => (
                        <View key={i} style={[styles.compoundBadge, { backgroundColor: colors.muted }]}>
                          <Text style={[styles.compoundText, { color: colors.primary, fontFamily: "Inter_500Medium" }]}>
                            {name}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </SectionCard>
            )}

            {/* Uses */}
            <SectionCard title={t("الاستخدامات الطبية", "Medical Uses")} colors={colors}>
              {plant.uses[lang].map((use, i) => (
                <View key={i} style={styles.bulletItem}>
                  <Text style={[styles.bulletText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                    {use}
                  </Text>
                  <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                </View>
              ))}
            </SectionCard>

            {/* Physical characteristics */}
            {plant.physicalCharacteristics && (
              <SectionCard title={t("الخصائص الفيزيائية", "Physical Characteristics")} colors={colors}>
                <View style={[styles.physRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.physValue, { color: colors.foreground, fontFamily: "Inter_400Regular" }]}>
                    {plant.physicalCharacteristics.shape[lang]}
                  </Text>
                  <Text style={[styles.physLabel, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                    {t("الشكل", "Shape")}
                  </Text>
                </View>
                <View style={[styles.physRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.physValue, { color: colors.foreground, fontFamily: "Inter_400Regular" }]}>
                    {plant.physicalCharacteristics.smell[lang]}
                  </Text>
                  <Text style={[styles.physLabel, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                    {t("الرائحة", "Smell")}
                  </Text>
                </View>
                <View style={[styles.physRow, { borderBottomWidth: 0 }]}>
                  <Text style={[styles.physValue, { color: colors.foreground, fontFamily: "Inter_400Regular" }]}>
                    {plant.physicalCharacteristics.taste[lang]}
                  </Text>
                  <Text style={[styles.physLabel, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                    {t("الطعم", "Taste")}
                  </Text>
                </View>
              </SectionCard>
            )}

            {/* Region & Season */}
            <SectionCard title={t("الموقع وموسم الجني", "Region & Harvest Season")} colors={colors}>
              <View style={styles.infoRow}>
                <Feather name="map-pin" size={14} color={colors.primary} />
                <Text style={[styles.infoText, { color: colors.foreground, fontFamily: "Inter_400Regular" }]}>
                  {plant.region[lang]}
                </Text>
              </View>
              <View style={[styles.infoRow, { marginTop: 8 }]}>
                <Feather name="calendar" size={14} color={colors.primary} />
                <Text style={[styles.infoText, { color: colors.foreground, fontFamily: "Inter_400Regular" }]}>
                  {plant.harvestSeason[lang]}
                </Text>
              </View>
            </SectionCard>

            {/* AI Chat Button */}
            <TouchableOpacity
              onPress={() => router.push({ pathname: "/ai-chat", params: { plantId: plant.id } } as any)}
              style={[styles.aiButton, { backgroundColor: colors.primary }]}
            >
              <Feather name="cpu" size={18} color="#FFF" />
              <Text style={[styles.aiButtonText, { fontFamily: "Inter_600SemiBold" }]}>
                {t("اسأل الذكاء الاصطناعي عن هذه النبتة", "Ask AI about this plant")}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === "chemistry" && (
          <View>
            <SectionCard title={t("المركبات الفعّالة", "Active Compounds")} colors={colors}>
              <View style={styles.compoundsList}>
                {plant.activeCompounds.map((compound, i) => (
                  <View key={i} style={[styles.compoundBadge, { backgroundColor: colors.muted }]}>
                    <Text style={[styles.compoundText, { color: colors.primary, fontFamily: "Inter_500Medium" }]}>
                      {compound}
                    </Text>
                  </View>
                ))}
              </View>
            </SectionCard>

            {plant.pubchemCid && (
              <SectionCard title={t("قاعدة بيانات PubChem", "PubChem Database")} colors={colors}>
                <Text style={[styles.bodyText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                  {t("رقم التعريف في PubChem:", "PubChem ID:")} {plant.pubchemCid}
                </Text>
                <TouchableOpacity
                  onPress={openPubChem}
                  style={[styles.externalLink, { borderColor: colors.primary }]}
                >
                  <Feather name="external-link" size={14} color={colors.primary} />
                  <Text style={[styles.externalLinkText, { color: colors.primary, fontFamily: "Inter_500Medium" }]}>
                    {t("فتح في PubChem", "Open in PubChem")}
                  </Text>
                </TouchableOpacity>
              </SectionCard>
            )}

            <SectionCard title={t("محاكاة التفاعلات الكيميائية", "Chemical Interactions Simulation")} colors={colors}>
              <Text style={[styles.bodyText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {t(
                  `المركبات الفعّالة في ${plant.nameAr} تتفاعل مع المستقبلات البيولوجية في الجسم بطريقة تعتمد على بنيتها الكيميائية. المركبات الرئيسية مثل ${plant.activeCompounds[0]} تؤثر على الجهاز الهضمي والمناعي.`,
                  `The active compounds in ${plant.nameEn} interact with biological receptors in the body depending on their chemical structure. Key compounds like ${plant.activeCompounds[0]} affect the digestive and immune systems.`
                )}
              </Text>
              <View style={[styles.chemSimBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                <Text style={[styles.chemSimTitle, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
                  {t("تفاعل مبسط", "Simplified Interaction")}
                </Text>
                <Text style={[styles.chemSimText, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                  {plant.activeCompounds[0]} + {t("مستقبل حيوي", "Biological Receptor")} →{" "}
                  {t("تأثير علاجي", "Therapeutic Effect")}
                </Text>
              </View>
            </SectionCard>
          </View>
        )}

        {activeTab === "warnings" && (
          <View>
            {/* General warnings */}
            <SectionCard title={t("التحذيرات العامة", "General Warnings")} colors={colors} danger>
              <Text style={[styles.bodyText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {plant.warnings[lang]}
              </Text>
            </SectionCard>

            {/* Contraindications */}
            <SectionCard title={t("موانع الاستخدام", "Contraindications")} colors={colors}>
              {[
                { key: "pregnant" as const, ar: "الحوامل", en: "Pregnant women" },
                { key: "breastfeeding" as const, ar: "المرضعات", en: "Breastfeeding women" },
                { key: "diabetes" as const, ar: "مرضى السكري", en: "Diabetes patients" },
                { key: "hypertension" as const, ar: "مرضى الضغط", en: "Hypertension patients" },
                { key: "kidneyDisease" as const, ar: "مرضى الكلى", en: "Kidney disease patients" },
                { key: "heartDisease" as const, ar: "مرضى القلب", en: "Heart disease patients" },
                { key: "children" as const, ar: "الأطفال الصغار", en: "Young children" },
              ].map(({ key, ar, en }) => (
                <View key={key} style={styles.contraindicationRow}>
                  <Feather
                    name={plant.contraindications[key] ? "x-circle" : "check-circle"}
                    size={16}
                    color={plant.contraindications[key] ? colors.destructive : colors.success}
                  />
                  <Text
                    style={[
                      styles.contraindicationText,
                      {
                        color: plant.contraindications[key] ? colors.destructive : colors.foreground,
                        fontFamily: plant.contraindications[key] ? "Inter_600SemiBold" : "Inter_400Regular",
                        textAlign: "right",
                      },
                    ]}
                  >
                    {t(ar, en)}: {plant.contraindications[key] ? t("ممنوع", "Forbidden") : t("مسموح", "Allowed")}
                  </Text>
                </View>
              ))}
            </SectionCard>

            {/* Toxicity Level */}
            <SectionCard title={t("مستوى السمية", "Toxicity Level")} colors={colors}>
              <View style={[styles.toxicityBar, { backgroundColor: colors.muted }]}>
                <View
                  style={[
                    styles.toxicityFill,
                    {
                      width: `${
                        plant.toxicity === "safe" ? 10 :
                        plant.toxicity === "mild" ? 30 :
                        plant.toxicity === "moderate" ? 55 :
                        plant.toxicity === "high" ? 80 : 100
                      }%`,
                      backgroundColor:
                        plant.toxicity === "safe" ? colors.success :
                        plant.toxicity === "mild" ? colors.warning :
                        plant.toxicity === "moderate" ? "#F97316" :
                        "#EF4444",
                    },
                  ]}
                />
              </View>
              <Text style={[styles.toxicityLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {t(
                  plant.toxicity === "safe" ? "آمن تماماً" :
                  plant.toxicity === "mild" ? "تحذير بسيط - استخدم باعتدال" :
                  plant.toxicity === "moderate" ? "تحذير متوسط - استشر طبيباً" :
                  "تحذير عالي - احذر جداً",
                  plant.toxicity === "safe" ? "Completely safe" :
                  plant.toxicity === "mild" ? "Mild warning - use in moderation" :
                  plant.toxicity === "moderate" ? "Moderate warning - consult a doctor" :
                  "High warning - be very careful"
                )}
              </Text>
            </SectionCard>
          </View>
        )}

        {activeTab === "dosage" && (
          <View>
            <SectionCard title={t("الجرعة الموصى بها", "Recommended Dosage")} colors={colors}>
              <Text style={[styles.bodyText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {plant.dosage[lang]}
              </Text>
            </SectionCard>

            <SectionCard title={t("طريقة التحضير", "Preparation Method")} colors={colors}>
              <Text style={[styles.bodyText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {plant.preparation[lang]}
              </Text>
            </SectionCard>

            {plant.internalUse && (
              <SectionCard title={t("الاستخدام الداخلي", "Internal Use")} colors={colors}>
                <View style={[styles.useIconRow, { backgroundColor: colors.muted }]}>
                  <Feather name="coffee" size={16} color={colors.primary} />
                  <Text style={[styles.useIconLabel, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                    {t("للشرب أو الأكل", "For drinking or eating")}
                  </Text>
                </View>
                <Text style={[styles.bodyText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right", marginTop: 8 }]}>
                  {plant.internalUse[lang]}
                </Text>
              </SectionCard>
            )}

            {plant.externalUse && (
              <SectionCard title={t("الاستخدام الخارجي", "External Use")} colors={colors}>
                <View style={[styles.useIconRow, { backgroundColor: colors.muted }]}>
                  <Feather name="droplet" size={16} color={colors.primary} />
                  <Text style={[styles.useIconLabel, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                    {t("للجلد أو الشعر أو التدليك", "For skin, hair, or massage")}
                  </Text>
                </View>
                <Text style={[styles.bodyText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right", marginTop: 8 }]}>
                  {plant.externalUse[lang]}
                </Text>
              </SectionCard>
            )}

            <View style={[styles.disclaimerBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
              <Feather name="info" size={16} color={colors.mutedForeground} />
              <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {t(
                  "تنبيه: هذه المعلومات للتثقيف فقط. استشر طبيبك أو صيدلانيك قبل استخدام أي نبتة طبية.",
                  "Disclaimer: This information is for educational purposes only. Consult your doctor or pharmacist before using any medicinal herb."
                )}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function SectionCard({ title, children, colors, danger }: any) {
  return (
    <View
      style={[
        styles.sectionCard,
        {
          backgroundColor: colors.card,
          borderColor: danger ? colors.destructive + "40" : colors.border,
        },
      ]}
    >
      <Text style={[styles.sectionCardTitle, { color: danger ? colors.destructive : colors.primary, fontFamily: "Inter_700Bold" }]}>
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroContainer: {
    height: 260,
    position: "relative",
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heroHeader: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  heroContent: {
    position: "absolute",
    bottom: 16,
    right: 16,
    left: 16,
    alignItems: "flex-end",
  },
  heroNameAr: { fontSize: 26, color: "#FFF", marginBottom: 2 },
  heroNameEn: { fontSize: 15, color: "rgba(255,255,255,0.8)", marginBottom: 2 },
  heroScientific: { fontSize: 13, color: "rgba(255,255,255,0.7)", fontStyle: "italic" },
  personalWarning: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  personalWarningText: { color: "#FFF", fontSize: 13, flex: 1, textAlign: "right" },
  tabsContainer: { borderBottomWidth: 1 },
  tabsScroll: { paddingHorizontal: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 12 },
  tabText: { fontSize: 14 },
  contentScroll: { flex: 1 },
  contentContainer: { padding: 16, gap: 12 },
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  sectionCardTitle: { fontSize: 16, marginBottom: 12, textAlign: "right" },
  bodyText: { fontSize: 14, lineHeight: 22 },
  bulletItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
    marginBottom: 6,
  },
  bulletText: { fontSize: 14, flex: 1, textAlign: "right" },
  bullet: { width: 6, height: 6, borderRadius: 3 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 8, justifyContent: "flex-end" },
  infoText: { fontSize: 14, flex: 1, textAlign: "right" },
  aiButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 16,
    borderRadius: 14,
    marginTop: 4,
  },
  aiButtonText: { color: "#FFF", fontSize: 15 },
  compoundsList: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "flex-end" },
  compoundBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  compoundText: { fontSize: 13 },
  externalLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: "flex-end",
  },
  externalLinkText: { fontSize: 13 },
  chemSimBox: {
    marginTop: 12,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  chemSimTitle: { fontSize: 14, marginBottom: 8 },
  chemSimText: { fontSize: 14, textAlign: "center" },
  contraindicationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "flex-end",
    marginBottom: 8,
  },
  contraindicationText: { fontSize: 14 },
  toxicityBar: {
    height: 10,
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 8,
  },
  toxicityFill: { height: "100%", borderRadius: 5 },
  toxicityLabel: { fontSize: 13 },
  disclaimerBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  disclaimerText: { fontSize: 13, lineHeight: 20, flex: 1 },
  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "flex-end",
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusBadgeText: {
    color: "#FFF",
    fontSize: 12,
  },
  physRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 12,
  },
  physLabel: {
    fontSize: 13,
    minWidth: 70,
    textAlign: "left",
  },
  physValue: {
    fontSize: 14,
    flex: 1,
    textAlign: "right",
    lineHeight: 20,
  },
  useIconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: "flex-end",
  },
  useIconLabel: {
    fontSize: 13,
  },
});
