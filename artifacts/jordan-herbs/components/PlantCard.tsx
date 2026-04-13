import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { Plant, ToxicityLevel } from "@/data/plants";

interface PlantCardProps {
  plant: Plant;
  onPress: () => void;
  onSave?: () => void;
  isSaved?: boolean;
  compact?: boolean;
}

const TOXICITY_COLORS: Record<ToxicityLevel, string> = {
  safe: "#16A34A",
  mild: "#EAB308",
  moderate: "#F97316",
  high: "#EF4444",
  toxic: "#7C2D12",
};

export function PlantCard({ plant, onPress, onSave, isSaved, compact }: PlantCardProps) {
  const colors = useColors();
  const { t, userProfile } = useApp();

  const hasWarningForUser =
    (userProfile.isPregnant && plant.contraindications.pregnant) ||
    (userProfile.hasDiabetes && plant.contraindications.diabetes) ||
    (userProfile.hasHypertension && plant.contraindications.hypertension) ||
    (userProfile.hasKidneyDisease && plant.contraindications.kidneyDisease) ||
    (userProfile.hasHeartDisease && plant.contraindications.heartDisease) ||
    (userProfile.isBreastfeeding && plant.contraindications.breastfeeding);

  if (compact) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[styles.compactCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        activeOpacity={0.7}
      >
        <Image source={plant.image} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <Text style={[styles.compactNameAr, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
            {plant.nameAr}
          </Text>
          <Text style={[styles.compactNameEn, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {plant.scientificName}
          </Text>
        </View>
        {hasWarningForUser && (
          <View style={[styles.warningDot, { backgroundColor: colors.warning }]} />
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.cardWrapper}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.imageContainer}>
          <Image source={plant.image} style={styles.image} />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.7)"]}
            style={styles.imageGradient}
          />
          <View style={styles.imageOverlay}>
            <View style={[styles.toxicityBadge, { backgroundColor: TOXICITY_COLORS[plant.toxicity] }]}>
              <Text style={styles.toxicityText}>
                {t(
                  plant.toxicity === "safe" ? "آمن" :
                  plant.toxicity === "mild" ? "تحذير بسيط" :
                  plant.toxicity === "moderate" ? "تحذير متوسط" :
                  plant.toxicity === "high" ? "تحذير عالي" : "سام",
                  plant.toxicity === "safe" ? "Safe" :
                  plant.toxicity === "mild" ? "Mild Warning" :
                  plant.toxicity === "moderate" ? "Moderate" :
                  plant.toxicity === "high" ? "High Warning" : "Toxic"
                )}
              </Text>
            </View>
            {onSave && (
              <TouchableOpacity onPress={onSave} style={styles.saveButton}>
                <Feather
                  name={isSaved ? "bookmark" : "bookmark"}
                  size={18}
                  color={isSaved ? colors.accent : "#FFFFFF"}
                />
              </TouchableOpacity>
            )}
          </View>
          {hasWarningForUser && (
            <View style={[styles.userWarningBadge, { backgroundColor: colors.warning }]}>
              <Feather name="alert-triangle" size={10} color="#FFF" />
              <Text style={styles.userWarningText}>
                {t("تحذير شخصي", "Personal Warning")}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.nameAr, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            {plant.nameAr}
          </Text>
          <Text style={[styles.nameEn, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            {plant.nameEn}
          </Text>
          <Text style={[styles.scientific, { color: colors.primary, fontFamily: "Inter_500Medium" }]}>
            {plant.scientificName}
          </Text>
          <Text
            style={[styles.description, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}
            numberOfLines={2}
          >
            {plant.description[t("ar", "en") as "ar" | "en"]}
          </Text>
          <View style={styles.usesList}>
            {plant.uses[t("ar", "en") as "ar" | "en"].slice(0, 2).map((use, i) => (
              <View key={i} style={[styles.useTag, { backgroundColor: colors.muted }]}>
                <Text style={[styles.useTagText, { color: colors.primary, fontFamily: "Inter_500Medium" }]}>
                  {use}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    position: "relative",
    height: 180,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imageGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  imageOverlay: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  toxicityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  toxicityText: {
    color: "#FFF",
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  saveButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  userWarningBadge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  userWarningText: {
    color: "#FFF",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  cardContent: {
    padding: 14,
  },
  nameAr: {
    fontSize: 18,
    marginBottom: 2,
    textAlign: "right",
  },
  nameEn: {
    fontSize: 13,
    marginBottom: 2,
    textAlign: "right",
  },
  scientific: {
    fontSize: 12,
    fontStyle: "italic",
    marginBottom: 8,
    textAlign: "right",
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 10,
    textAlign: "right",
  },
  usesList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    justifyContent: "flex-end",
  },
  useTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  useTagText: {
    fontSize: 11,
  },
  compactCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  compactImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginLeft: 12,
  },
  compactContent: {
    flex: 1,
    alignItems: "flex-end",
  },
  compactNameAr: {
    fontSize: 15,
    marginBottom: 2,
  },
  compactNameEn: {
    fontSize: 12,
  },
  warningDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
});
