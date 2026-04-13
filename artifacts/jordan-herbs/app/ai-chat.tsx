import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
  KeyboardAvoidingView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { getPlantById } from "@/data/plants";
import { askAI } from "@/services/aiService";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

const QUICK_QUESTIONS_AR = [
  "ما هي فوائد هذه النبتة؟",
  "هل هي آمنة للحوامل؟",
  "كيف أحضّرها؟",
  "ما التحذيرات المهمة؟",
];

const QUICK_QUESTIONS_EN = [
  "What are the benefits of this plant?",
  "Is it safe for pregnant women?",
  "How do I prepare it?",
  "What are the important warnings?",
];

export default function AIChatScreen() {
  const { plantId } = useLocalSearchParams<{ plantId?: string }>();
  const colors = useColors();
  const { t, language } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: language === "ar"
        ? "مرحباً! أنا مساعدك الذكي لدليل النباتات الطبية الأردنية. كيف يمكنني مساعدتك اليوم؟"
        : "Hello! I'm your AI assistant for the Jordanian Medicinal Plants Guide. How can I help you today?",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const plant = plantId ? getPlantById(plantId) : undefined;
  const plantContext = plant
    ? `النبتة: ${plant.nameAr} (${plant.nameEn}), الاسم العلمي: ${plant.scientificName}, الاستخدامات: ${plant.uses.ar.join(", ")}, التحذيرات: ${plant.warnings.ar}`
    : undefined;

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);

    try {
      const response = await askAI(messageText, plantContext);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: t("حدث خطأ. حاول مرة أخرى.", "An error occurred. Please try again."),
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const quickQuestions = language === "ar" ? QUICK_QUESTIONS_AR : QUICK_QUESTIONS_EN;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.primary,
            paddingTop: topPad + 8,
          },
        ]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Feather name="cpu" size={18} color="#FFF" />
          <Text style={[styles.headerTitle, { fontFamily: "Inter_700Bold" }]}>
            {t("المساعد الذكي", "AI Assistant")}
          </Text>
        </View>
        {plant && (
          <View style={[styles.plantBadge, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Text style={[styles.plantBadgeText, { fontFamily: "Inter_500Medium" }]}>
              {plant.nameAr}
            </Text>
          </View>
        )}
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.messagesList, { paddingBottom: 16 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.role === "user"
                ? [styles.userBubble, { backgroundColor: colors.primary }]
                : [styles.aiBubble, { backgroundColor: colors.card, borderColor: colors.border }],
            ]}
          >
            {item.role === "assistant" && (
              <View style={[styles.aiBadge, { backgroundColor: colors.muted }]}>
                <Feather name="cpu" size={12} color={colors.primary} />
              </View>
            )}
            <Text
              style={[
                styles.messageText,
                {
                  color: item.role === "user" ? "#FFF" : colors.foreground,
                  fontFamily: "Inter_400Regular",
                  textAlign: "right",
                },
              ]}
            >
              {item.content}
            </Text>
          </View>
        )}
        ListFooterComponent={
          isLoading ? (
            <View style={[styles.loadingBubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <ActivityIndicator size="small" color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {t("يفكر...", "Thinking...")}
              </Text>
            </View>
          ) : null
        }
      />

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <View style={styles.quickQuestionsContainer}>
          <Text style={[styles.quickLabel, { color: colors.mutedForeground, fontFamily: "Inter_500Medium" }]}>
            {t("أسئلة سريعة:", "Quick questions:")}
          </Text>
          <View style={styles.quickQuestionsRow}>
            {quickQuestions.slice(0, 2).map((q, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => sendMessage(q)}
                style={[styles.quickBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
              >
                <Text style={[styles.quickBtnText, { color: colors.primary, fontFamily: "Inter_400Regular" }]}>
                  {q}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Input */}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            paddingBottom: bottomPad + 12,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => sendMessage()}
          disabled={!input.trim() || isLoading}
          style={[
            styles.sendButton,
            {
              backgroundColor: input.trim() && !isLoading ? colors.primary : colors.muted,
            },
          ]}
        >
          <Feather name="send" size={18} color={input.trim() && !isLoading ? "#FFF" : colors.mutedForeground} />
        </TouchableOpacity>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder={t("اكتب سؤالك...", "Type your question...")}
          placeholderTextColor={colors.mutedForeground}
          multiline
          style={[
            styles.textInput,
            {
              color: colors.foreground,
              backgroundColor: colors.background,
              borderColor: colors.border,
              fontFamily: "Inter_400Regular",
              textAlign: "right",
            },
          ]}
          onSubmitEditing={() => sendMessage()}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 12,
  },
  backBtn: { padding: 4 },
  headerCenter: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: { color: "#FFF", fontSize: 17 },
  plantBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  plantBadgeText: { color: "#FFF", fontSize: 12 },
  messagesList: {
    padding: 16,
    gap: 12,
  },
  messageBubble: {
    maxWidth: "85%",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
  },
  userBubble: {
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  aiBubble: {
    alignSelf: "flex-end",
    borderWidth: 1,
    borderBottomRightRadius: 4,
  },
  aiBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    alignSelf: "flex-end",
  },
  messageText: { fontSize: 14, lineHeight: 22 },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    alignSelf: "flex-end",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  loadingText: { fontSize: 13 },
  quickQuestionsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 8,
  },
  quickLabel: { fontSize: 12, textAlign: "right" },
  quickQuestionsRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  quickBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
  },
  quickBtnText: { fontSize: 12, textAlign: "center" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  textInput: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
  },
});
