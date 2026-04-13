import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";
import { PLANTS, CATEGORIES } from "@/data/plants";
import * as Haptics from "expo-haptics";

interface QuizQuestion {
  question: { ar: string; en: string };
  options: { ar: string; en: string }[];
  correctIndex: number;
  explanation: { ar: string; en: string };
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: { ar: "ما هو الاسم العلمي للشيح؟", en: "What is the scientific name of Wormwood?" },
    options: [
      { ar: "Artemisia herba-alba", en: "Artemisia herba-alba" },
      { ar: "Thymus vulgaris", en: "Thymus vulgaris" },
      { ar: "Salvia officinalis", en: "Salvia officinalis" },
      { ar: "Mentha longifolia", en: "Mentha longifolia" },
    ],
    correctIndex: 0,
    explanation: {
      ar: "الشيح (Artemisia herba-alba) نبتة برية أردنية تُستخدم لعلاج الجهاز الهضمي.",
      en: "Wormwood (Artemisia herba-alba) is a Jordanian wild plant used to treat the digestive system.",
    },
  },
  {
    question: { ar: "أي من هذه النباتات ممنوع على الحوامل؟", en: "Which of these plants is forbidden for pregnant women?" },
    options: [
      { ar: "البابونج", en: "Chamomile" },
      { ar: "الميرمية", en: "Sage" },
      { ar: "النعناع البري", en: "Wild Mint" },
      { ar: "الصبار (خارجياً)", en: "Aloe Vera (external)" },
    ],
    correctIndex: 1,
    explanation: {
      ar: "الميرمية ممنوعة للحوامل والمرضعات لأنها قد تؤثر على الهرمونات.",
      en: "Sage is forbidden for pregnant and breastfeeding women as it may affect hormones.",
    },
  },
  {
    question: { ar: "ما هو المركب الفعّال الرئيسي في حبة البركة؟", en: "What is the main active compound in Black Seed?" },
    options: [
      { ar: "Thymol", en: "Thymol" },
      { ar: "Linalool", en: "Linalool" },
      { ar: "Thymoquinone", en: "Thymoquinone" },
      { ar: "Rosmarinic acid", en: "Rosmarinic acid" },
    ],
    correctIndex: 2,
    explanation: {
      ar: "ثيموكينون (Thymoquinone) هو المركب الفعّال الرئيسي في حبة البركة ومسؤول عن معظم خصائصها الطبية.",
      en: "Thymoquinone is the main active compound in Black Seed responsible for most of its medicinal properties.",
    },
  },
  {
    question: { ar: "أي نبتة تُعرف بقدرتها على تنظيف الكبد والمرارة؟", en: "Which plant is known for its ability to cleanse the liver and gallbladder?" },
    options: [
      { ar: "الريحان", en: "Basil" },
      { ar: "الهندباء البرية", en: "Dandelion" },
      { ar: "الخزامى", en: "Lavender" },
      { ar: "إكليل الجبل", en: "Rosemary" },
    ],
    correctIndex: 1,
    explanation: {
      ar: "الهندباء البرية (Taraxacum) مشهورة بقدرتها على تنظيف الكبد والمرارة كما أنها مدر قوي للبول.",
      en: "Dandelion (Taraxacum) is famous for its ability to cleanse the liver and gallbladder, and is also a powerful diuretic.",
    },
  },
  {
    question: { ar: "ما هي الزهرة الوطنية للأردن؟", en: "What is Jordan's national flower?" },
    options: [
      { ar: "البابونج", en: "Chamomile" },
      { ar: "الخزامى", en: "Lavender" },
      { ar: "السوسنة السوداء", en: "Black Iris" },
      { ar: "الزعرور", en: "Hawthorn" },
    ],
    correctIndex: 2,
    explanation: {
      ar: "السوسنة السوداء (Iris nigricans) هي الزهرة الوطنية للأردن ورمز وطني محمي.",
      en: "The Black Iris (Iris nigricans) is Jordan's national flower and a protected national symbol.",
    },
  },
];

const LEARN_TOPICS = [
  {
    id: "basics",
    icon: "book-open",
    ar: { title: "أساسيات الطب العشبي", desc: "تعلم المبادئ الأساسية للأعشاب الطبية" },
    en: { title: "Herbal Medicine Basics", desc: "Learn the fundamental principles of medicinal herbs" },
  },
  {
    id: "safety",
    icon: "shield",
    ar: { title: "السلامة والتحذيرات", desc: "تعرف على التحذيرات وموانع الاستخدام" },
    en: { title: "Safety & Warnings", desc: "Learn about warnings and contraindications" },
  },
  {
    id: "chemistry",
    icon: "cpu",
    ar: { title: "الكيمياء النباتية", desc: "اكتشف المركبات الفعّالة في النباتات" },
    en: { title: "Phytochemistry", desc: "Discover active compounds in plants" },
  },
  {
    id: "jordan",
    icon: "map-pin",
    ar: { title: "نباتات أردنية محمية", desc: "تعرف على النباتات النادرة التي تحتاج للحماية" },
    en: { title: "Protected Jordanian Plants", desc: "Learn about rare plants that need protection" },
  },
];

export default function LearnScreen() {
  const colors = useColors();
  const { t } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [quizActive, setQuizActive] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    const isCorrect = idx === QUIZ_QUESTIONS[currentQ].correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const nextQuestion = () => {
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
  };

  const q = QUIZ_QUESTIONS[currentQ];

  if (quizActive) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: colors.primary, paddingTop: topPad + 8 }]}>
          <TouchableOpacity onPress={() => { setQuizActive(false); resetQuiz(); }}>
            <Feather name="x" size={22} color="#FFF" />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { fontFamily: "Inter_700Bold" }]}>
            {t("اختبار المعرفة", "Knowledge Quiz")}
          </Text>
          <Text style={[styles.scoreText, { fontFamily: "Inter_600SemiBold" }]}>
            {score}/{QUIZ_QUESTIONS.length}
          </Text>
        </View>

        <ScrollView contentContainerStyle={[styles.quizContent, { paddingBottom: Platform.OS === "web" ? 100 : insets.bottom + 60 }]}>
          {quizFinished ? (
            <View style={styles.resultContainer}>
              <View style={[styles.resultCircle, { backgroundColor: colors.primary }]}>
                <Text style={[styles.resultScore, { fontFamily: "Inter_700Bold" }]}>
                  {score}/{QUIZ_QUESTIONS.length}
                </Text>
              </View>
              <Text style={[styles.resultTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
                {t("انتهى الاختبار!", "Quiz Complete!")}
              </Text>
              <Text style={[styles.resultDesc, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {score === QUIZ_QUESTIONS.length
                  ? t("ممتاز! إجابات صحيحة بالكامل", "Excellent! Perfect score!")
                  : score >= QUIZ_QUESTIONS.length / 2
                  ? t("جيد! استمر في التعلم", "Good! Keep learning!")
                  : t("تحتاج لمزيد من التعلم", "You need more learning!")}
              </Text>
              <TouchableOpacity
                onPress={resetQuiz}
                style={[styles.retryBtn, { backgroundColor: colors.primary }]}
              >
                <Text style={[styles.retryBtnText, { fontFamily: "Inter_600SemiBold" }]}>
                  {t("إعادة الاختبار", "Retry Quiz")}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              {/* Progress */}
              <View style={[styles.progressBar, { backgroundColor: colors.muted }]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${((currentQ + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                      backgroundColor: colors.primary,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.questionNum, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {t(`السؤال ${currentQ + 1} من ${QUIZ_QUESTIONS.length}`, `Question ${currentQ + 1} of ${QUIZ_QUESTIONS.length}`)}
              </Text>

              {/* Question */}
              <View style={[styles.questionBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Text style={[styles.questionText, { color: colors.foreground, fontFamily: "Inter_700Bold", textAlign: "right" }]}>
                  {t(q.question.ar, q.question.en)}
                </Text>
              </View>

              {/* Options */}
              {q.options.map((opt, i) => {
                const isSelected = selectedAnswer === i;
                const isCorrect = i === q.correctIndex;
                const showResult = selectedAnswer !== null;
                let bgColor = colors.card;
                let borderColor = colors.border;
                if (showResult && isCorrect) { bgColor = colors.success + "20"; borderColor = colors.success; }
                else if (showResult && isSelected && !isCorrect) { bgColor = colors.destructive + "20"; borderColor = colors.destructive; }

                return (
                  <TouchableOpacity
                    key={i}
                    onPress={() => handleAnswer(i)}
                    style={[styles.optionBtn, { backgroundColor: bgColor, borderColor }]}
                    disabled={selectedAnswer !== null}
                  >
                    <Text style={[styles.optionText, { color: colors.foreground, fontFamily: "Inter_500Medium", textAlign: "right" }]}>
                      {t(opt.ar, opt.en)}
                    </Text>
                    {showResult && isCorrect && <Feather name="check-circle" size={18} color={colors.success} />}
                    {showResult && isSelected && !isCorrect && <Feather name="x-circle" size={18} color={colors.destructive} />}
                  </TouchableOpacity>
                );
              })}

              {/* Explanation */}
              {selectedAnswer !== null && (
                <View style={[styles.explanationBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                  <Text style={[styles.explanationText, { color: colors.foreground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                    {t(q.explanation.ar, q.explanation.en)}
                  </Text>
                </View>
              )}

              {selectedAnswer !== null && (
                <TouchableOpacity
                  onPress={nextQuestion}
                  style={[styles.nextBtn, { backgroundColor: colors.primary }]}
                >
                  <Text style={[styles.nextBtnText, { fontFamily: "Inter_600SemiBold" }]}>
                    {currentQ < QUIZ_QUESTIONS.length - 1 ? t("السؤال التالي", "Next Question") : t("انهاء الاختبار", "Finish Quiz")}
                  </Text>
                  <Feather name="arrow-right" size={18} color="#FFF" />
                </TouchableOpacity>
              )}
            </View>
          )}
        </ScrollView>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 100 : insets.bottom + 60 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { backgroundColor: colors.primary, paddingTop: topPad + 8 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color="#FFF" />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontFamily: "Inter_700Bold" }]}>
          {t("وضع التعلم", "Learning Mode")}
        </Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.learnContent}>
        {/* Hero */}
        <View style={[styles.heroBanner, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
          <Feather name="book-open" size={32} color={colors.primary} />
          <Text style={[styles.heroBannerTitle, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
            {t("تعلم عن النباتات الطبية", "Learn About Medicinal Plants")}
          </Text>
          <Text style={[styles.heroBannerDesc, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "center" }]}>
            {t("اختبر معلوماتك واكتشف أسرار الطب النباتي الأردني", "Test your knowledge and discover the secrets of Jordanian herbal medicine")}
          </Text>
        </View>

        {/* Quiz Button */}
        <TouchableOpacity
          onPress={() => { setQuizActive(true); resetQuiz(); }}
          style={[styles.quizStartBtn, { backgroundColor: colors.primary }]}
        >
          <Feather name="help-circle" size={24} color="#FFF" />
          <View style={styles.quizStartContent}>
            <Text style={[styles.quizStartTitle, { fontFamily: "Inter_700Bold" }]}>
              {t("اختبار المعرفة", "Knowledge Quiz")}
            </Text>
            <Text style={[styles.quizStartDesc, { fontFamily: "Inter_400Regular" }]}>
              {t(`${QUIZ_QUESTIONS.length} أسئلة عن النباتات الطبية`, `${QUIZ_QUESTIONS.length} questions about medicinal plants`)}
            </Text>
          </View>
          <Feather name="chevron-right" size={20} color="#FFF" />
        </TouchableOpacity>

        {/* Topics */}
        <Text style={[styles.topicsTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
          {t("موضوعات التعلم", "Learning Topics")}
        </Text>
        {LEARN_TOPICS.map((topic) => (
          <View key={topic.id} style={[styles.topicCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.topicIconBox, { backgroundColor: colors.primary + "15" }]}>
              <Feather name={topic.icon as any} size={20} color={colors.primary} />
            </View>
            <View style={styles.topicContent}>
              <Text style={[styles.topicTitle, { color: colors.foreground, fontFamily: "Inter_600SemiBold", textAlign: "right" }]}>
                {t(topic.ar.title, topic.en.title)}
              </Text>
              <Text style={[styles.topicDesc, { color: colors.mutedForeground, fontFamily: "Inter_400Regular", textAlign: "right" }]}>
                {t(topic.ar.desc, topic.en.desc)}
              </Text>
            </View>
          </View>
        ))}

        {/* Stats */}
        <Text style={[styles.topicsTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
          {t("إحصائيات المكتبة", "Library Statistics")}
        </Text>
        <View style={styles.statsGrid}>
          {[
            { num: PLANTS.length.toString(), label: { ar: "نبتة طبية", en: "Medicinal Plants" } },
            { num: PLANTS.filter(p => p.toxicity === "safe").length.toString(), label: { ar: "نبتة آمنة", en: "Safe Plants" } },
            { num: PLANTS.filter(p => p.pubchemCid).length.toString(), label: { ar: "مرتبطة بـ PubChem", en: "Linked to PubChem" } },
            { num: PLANTS.filter(p => p.contraindications.pregnant).length.toString(), label: { ar: "تحذير للحوامل", en: "Pregnancy Warnings" } },
          ].map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.statNum, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>{stat.num}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {t(stat.label.ar, stat.label.en)}
              </Text>
            </View>
          ))}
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
  headerTitle: { fontSize: 18, color: "#FFF" },
  scoreText: { color: "#FFF", fontSize: 16 },
  learnContent: { padding: 16, gap: 16 },
  heroBanner: {
    alignItems: "center",
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  heroBannerTitle: { fontSize: 18 },
  heroBannerDesc: { fontSize: 13, lineHeight: 20 },
  quizStartBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 14,
  },
  quizStartContent: { flex: 1 },
  quizStartTitle: { color: "#FFF", fontSize: 16 },
  quizStartDesc: { color: "rgba(255,255,255,0.8)", fontSize: 13, marginTop: 2 },
  topicsTitle: { fontSize: 16, textAlign: "right", marginTop: 8 },
  topicCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  topicIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  topicContent: { flex: 1 },
  topicTitle: { fontSize: 14, marginBottom: 2 },
  topicDesc: { fontSize: 12 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  statCard: {
    flex: 1,
    minWidth: "45%",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  statNum: { fontSize: 28 },
  statLabel: { fontSize: 11, textAlign: "center", marginTop: 4 },
  quizContent: { padding: 16, gap: 14 },
  progressBar: { height: 6, borderRadius: 3, marginBottom: 8, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 3 },
  questionNum: { fontSize: 13, textAlign: "right", marginBottom: 12 },
  questionBox: { padding: 18, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  questionText: { fontSize: 17, lineHeight: 26 },
  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 10,
  },
  optionText: { fontSize: 14, flex: 1 },
  explanationBox: { padding: 14, borderRadius: 12, borderWidth: 1, marginTop: 4 },
  explanationText: { fontSize: 13, lineHeight: 20 },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 14,
    marginTop: 8,
  },
  nextBtnText: { color: "#FFF", fontSize: 15 },
  resultContainer: { alignItems: "center", paddingVertical: 40, gap: 16 },
  resultCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  resultScore: { color: "#FFF", fontSize: 28 },
  resultTitle: { fontSize: 22 },
  resultDesc: { fontSize: 15, textAlign: "center" },
  retryBtn: { paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14, marginTop: 8 },
  retryBtnText: { color: "#FFF", fontSize: 15 },
});
