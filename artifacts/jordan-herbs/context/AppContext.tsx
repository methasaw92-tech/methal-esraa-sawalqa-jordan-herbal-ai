import React, { createContext, useContext, useState, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Language = "ar" | "en";
export type UserProfile = {
  isPregnant: boolean;
  hasDiabetes: boolean;
  hasHypertension: boolean;
  hasKidneyDisease: boolean;
  hasHeartDisease: boolean;
  isBreastfeeding: boolean;
  hasChildren: boolean;
};

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (ar: string, en: string) => string;
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  savedPlants: string[];
  toggleSavedPlant: (plantId: string) => void;
  isPlantSaved: (plantId: string) => boolean;
}

const AppContext = createContext<AppContextType | null>(null);

const DEFAULT_PROFILE: UserProfile = {
  isPregnant: false,
  hasDiabetes: false,
  hasHypertension: false,
  hasKidneyDisease: false,
  hasHeartDisease: false,
  isBreastfeeding: false,
  hasChildren: false,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar");
  const [userProfile, setUserProfileState] = useState<UserProfile>(DEFAULT_PROFILE);
  const [savedPlants, setSavedPlants] = useState<string[]>([]);

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem("language", lang);
  };

  const setUserProfile = async (profile: UserProfile) => {
    setUserProfileState(profile);
    await AsyncStorage.setItem("userProfile", JSON.stringify(profile));
  };

  const toggleSavedPlant = async (plantId: string) => {
    const newSaved = savedPlants.includes(plantId)
      ? savedPlants.filter((id) => id !== plantId)
      : [...savedPlants, plantId];
    setSavedPlants(newSaved);
    await AsyncStorage.setItem("savedPlants", JSON.stringify(newSaved));
  };

  const isPlantSaved = (plantId: string) => savedPlants.includes(plantId);

  const t = (ar: string, en: string) => (language === "ar" ? ar : en);

  React.useEffect(() => {
    const loadData = async () => {
      try {
        const lang = await AsyncStorage.getItem("language");
        if (lang) setLanguageState(lang as Language);
        const profile = await AsyncStorage.getItem("userProfile");
        if (profile) setUserProfileState(JSON.parse(profile));
        const saved = await AsyncStorage.getItem("savedPlants");
        if (saved) setSavedPlants(JSON.parse(saved));
      } catch (e) {}
    };
    loadData();
  }, []);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        userProfile,
        setUserProfile,
        savedPlants,
        toggleSavedPlant,
        isPlantSaved,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
