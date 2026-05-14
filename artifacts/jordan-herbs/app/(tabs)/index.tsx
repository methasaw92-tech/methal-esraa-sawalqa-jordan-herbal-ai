import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { PlantCard } from "@/components/PlantCard";
import { SearchBar } from "@/components/SearchBar";
import { PLANTS, CATEGORIES, searchPlants } from "@/data/plants";

const HERO_IMAGE = require("@/assets/images/hero.png");

export default function HomeScreen() {
  const colors = useColors();
  const { t, language, savedPlants, toggleSavedPlant, isPlantSaved } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPlants = useMemo(() => {
    let plants = PLANTS;
    if (searchQuery.trim()) {
      plants = searchPlants(searchQuery, language as "ar" | "en");
    }
    if (selectedCategory) {
      plants = plants.filter((p) => p.category === selectedCategory);
    }
    return plants;
  }, [searchQuery, selectedCategory, language]);

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ImageBackground
        source={HERO_IMAGE}
        style={[styles.hero, { paddingTop: topInset + 12 }]}
        resizeMode="cover"
      >
        <View style={styles.heroOverlay} />
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => router.push("/ai-chat" as any)}
            style={[styles.headerAction, { backgroundColor: "rgba(0,0,0,0.35)" }]}
          >
            <Feather name="cpu" size={20} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={[styles.headerTitle, { fontFamily: "Inter_700Bold" }]}>
              {t("دليل النباتات الطبية", "Medicinal Plants Guide")}
            </Text>
            <Text style={[styles.headerSubtitle, { fontFamily: "Inter_400Regular" }]}>
              {t("الأردن", "Jordan")}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/profile" as any)}
            style={[styles.headerAction, { backgroundColor: "rgba(0,0,0,0.35)" }]}
          >
            <Feather name="user" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t("ابحث عن نبتة...", "Search for a plant...")}
            onClear={() => setSearchQuery("")}
            containerStyle={{ backgroundColor: "rgba(255,255,255,0.92)" }}
          />
        </View>
      </ImageBackground>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Platform.OS === "web" ? 100 : insets.bottom + 80 }
        ]}
      >
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
          style={styles.categoriesScroll}
        >
          <TouchableOpacity
            onPress={() => setSelectedCategory(null)}
            style={[
              styles.categoryChip,
              {
                backgroundColor: !selectedCategory ? colors.primary : colors.card,
                borderColor: !selectedCategory ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color: !selectedCategory ? colors.primaryForeground : colors.mutedForeground,
                  fontFamily: "Inter_500Medium",
                },
              ]}
            >
              {t("الكل", "All")}
            </Text>
          </TouchableOpacity>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: selectedCategory === cat.id ? colors.primary : colors.card,
                  borderColor: selectedCategory === cat.id ? colors.primary : colors.border,
                },
              ]}
            >
              <Feather
                name={cat.icon as any}
                size={12}
                color={selectedCategory === cat.id ? colors.primaryForeground : colors.mutedForeground}
                style={{ marginRight: 4 }}
              />
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: selectedCategory === cat.id ? colors.primaryForeground : colors.mutedForeground,
                    fontFamily: "Inter_500Medium",
                  },
                ]}
              >
                {t(cat.nameAr, cat.nameEn)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats Row */}
        {!searchQuery && !selectedCategory && (
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.statNumber, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
                {PLANTS.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {t("نبتة طبية", "Medicinal Plants")}
              </Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.statNumber, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
                {savedPlants.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {t("محفوظة", "Saved")}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push("/learn" as any)}
              style={[styles.statCard, styles.learnCard, { backgroundColor: colors.primary }]}
            >
              <Feather name="book-open" size={20} color="#FFF" />
              <Text style={[styles.statLabel, { color: "#FFF", fontFamily: "Inter_600SemiBold", marginTop: 4 }]}>
                {t("تعلم", "Learn")}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Section title */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            {searchQuery
              ? t(`نتائج البحث (${filteredPlants.length})`, `Search Results (${filteredPlants.length})`)
              : selectedCategory
              ? t("النباتات المصفاة", "Filtered Plants")
              : t("جميع النباتات", "All Plants")}
          </Text>
        </View>

        {/* Plants List */}
        {filteredPlants.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="search" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
              {t("لا توجد نتائج", "No Results")}
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              {t("جرب البحث بكلمات مختلفة", "Try searching with different keywords")}
            </Text>
          </View>
        ) : (
          filteredPlants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              onPress={() => router.push(`/plant/${plant.id}` as any)}
              onSave={() => toggleSavedPlant(plant.id)}
              isSaved={isPlantSaved(plant.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    overflow: "hidden",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitleContainer: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    color: "#FFF",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  categoriesScroll: {
    marginBottom: 16,
    marginHorizontal: -16,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
  },
  learnCard: {
    borderWidth: 0,
    justifyContent: "center",
  },
  statNumber: {
    fontSize: 24,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    textAlign: "center",
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    textAlign: "right",
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
  },
});
