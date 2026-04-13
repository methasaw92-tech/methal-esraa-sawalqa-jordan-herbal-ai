export interface Plant {
  id: string;
  nameAr: string;
  nameEn: string;
  scientificName: string;
  category: PlantCategory;
  image: any;
  description: {
    ar: string;
    en: string;
  };
  uses: {
    ar: string[];
    en: string[];
  };
  medicalConditions: string[];
  warnings: {
    ar: string;
    en: string;
  };
  toxicity: ToxicityLevel;
  contraindications: {
    pregnant: boolean;
    diabetes: boolean;
    hypertension: boolean;
    kidneyDisease: boolean;
    heartDisease: boolean;
    children: boolean;
    breastfeeding: boolean;
  };
  dosage: {
    ar: string;
    en: string;
  };
  preparation: {
    ar: string;
    en: string;
  };
  activeCompounds: string[];
  pubchemCid?: number;
  chemspiderId?: number;
  harvestSeason: {
    ar: string;
    en: string;
  };
  region: {
    ar: string;
    en: string;
  };
}

export type ToxicityLevel = "safe" | "mild" | "moderate" | "high" | "toxic";
export type PlantCategory = "digestive" | "respiratory" | "immune" | "skin" | "nerve" | "cardiovascular" | "hormonal" | "joints" | "general";

export const PLANTS: Plant[] = [
  {
    id: "artemisia",
    nameAr: "الشيح",
    nameEn: "Wormwood",
    scientificName: "Artemisia herba-alba",
    category: "digestive",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "نبتة عطرية برية تنمو على المرتفعات الأردنية، لها رائحة قوية مميزة وأوراق فضية اللون. تُستخدم منذ آلاف السنين في الطب الشعبي.",
      en: "A wild aromatic plant growing on Jordanian highlands with a distinctive strong aroma and silver-colored leaves. Used for thousands of years in folk medicine."
    },
    uses: {
      ar: ["علاج اضطرابات الجهاز الهضمي", "طرد الديدان والطفيليات", "خفض الحرارة", "تهدئة الأعصاب", "علاج ألم الدورة الشهرية"],
      en: ["Treats digestive disorders", "Expels worms and parasites", "Reduces fever", "Calms nerves", "Relieves menstrual pain"]
    },
    medicalConditions: ["digestive", "fever", "parasites", "menstrual"],
    warnings: {
      ar: "تجنب الاستخدام المفرط. ممنوع للحوامل. لا يُعطى للأطفال دون سن 6 سنوات.",
      en: "Avoid excessive use. Forbidden for pregnant women. Do not give to children under 6 years."
    },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة مجففة في كوب ماء مغلي، مرة إلى مرتين يومياً", en: "1 teaspoon dried in a cup of boiling water, once to twice daily" },
    preparation: { ar: "تُنقع في الماء الساخن 10 دقائق ثم تُصفى وتُشرب", en: "Steep in hot water for 10 minutes, strain and drink" },
    activeCompounds: ["Artemisinin", "Camphor", "Thujone", "Absinthin"],
    pubchemCid: 68827,
    harvestSeason: { ar: "الربيع والصيف (مارس - يوليو)", en: "Spring and Summer (March - July)" },
    region: { ar: "المرتفعات الأردنية، وادي الأردن، البادية", en: "Jordanian highlands, Jordan Valley, Badia" }
  },
  {
    id: "thyme",
    nameAr: "الزعترة البلدي",
    nameEn: "Thyme",
    scientificName: "Thymus vulgaris",
    category: "respiratory",
    image: require("../assets/images/herb_thyme.png"),
    description: {
      ar: "من أشهر النباتات الطبية الأردنية وأكثرها استخداماً، يُزرع ويُجمع برياً في الجبال الأردنية. غني بالزيوت العطرية المضادة للبكتيريا.",
      en: "One of the most famous and widely used Jordanian medicinal plants, cultivated and collected wild in Jordanian mountains. Rich in antibacterial essential oils."
    },
    uses: {
      ar: ["علاج أمراض الجهاز التنفسي", "مضاد حيوي طبيعي", "طارد للبلغم", "علاج السعال والتهاب الحلق", "مضاد للأكسدة"],
      en: ["Treats respiratory diseases", "Natural antibiotic", "Expectorant", "Treats cough and sore throat", "Antioxidant"]
    },
    medicalConditions: ["respiratory", "cough", "bronchitis", "immune"],
    warnings: { ar: "آمن بالجرعات العادية. الجرعات الكبيرة قد تسبب اضطراباً في المعدة.", en: "Safe at normal doses. Large doses may cause stomach upset." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء ساخن، ثلاث مرات يومياً", en: "1 teaspoon in a cup of hot water, three times daily" },
    preparation: { ar: "يُغلى مع الماء أو يُنقع، يمكن إضافة العسل", en: "Boil with water or steep, honey can be added" },
    activeCompounds: ["Thymol", "Carvacrol", "Rosmarinic acid", "Flavonoids"],
    pubchemCid: 6989,
    harvestSeason: { ar: "الربيع (مارس - مايو)", en: "Spring (March - May)" },
    region: { ar: "شمال الأردن، جبال عجلون، السلط", en: "Northern Jordan, Ajloun Mountains, Salt" }
  },
  {
    id: "chamomile",
    nameAr: "البابونج",
    nameEn: "Chamomile",
    scientificName: "Matricaria chamomilla",
    category: "nerve",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "زهرة بيضاء جميلة بمركز أصفر، من أكثر الأعشاب استخداماً في العالم. تُعرف بخصائصها المهدئة ومضادة للالتهابات.",
      en: "A beautiful white flower with a yellow center, one of the most widely used herbs in the world. Known for its calming and anti-inflammatory properties."
    },
    uses: {
      ar: ["تهدئة الأعصاب وتحسين النوم", "علاج اضطرابات الجهاز الهضمي", "تخفيف المغص عند الأطفال", "مضاد للالتهابات", "علاج اضطرابات الجلد"],
      en: ["Calms nerves and improves sleep", "Treats digestive disorders", "Relieves colic in children", "Anti-inflammatory", "Treats skin disorders"]
    },
    medicalConditions: ["anxiety", "sleep", "digestive", "colic", "skin"],
    warnings: { ar: "قد يسبب حساسية لمن يعانون من حساسية نباتات الأسترية.", en: "May cause allergic reactions in those sensitive to Asteraceae plants." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة إلى ملعقتين كبيرتين في كوب ماء ساخن، قبل النوم", en: "1-2 tablespoons in a cup of hot water, before sleep" },
    preparation: { ar: "تُنقع الزهور الجافة 5-10 دقائق في ماء ساخن", en: "Steep dried flowers 5-10 minutes in hot water" },
    activeCompounds: ["Apigenin", "Alpha-bisabolol", "Chamazulene", "Quercetin"],
    pubchemCid: 5280443,
    harvestSeason: { ar: "الربيع (أبريل - يونيو)", en: "Spring (April - June)" },
    region: { ar: "المناطق الزراعية، شمال الأردن", en: "Agricultural areas, Northern Jordan" }
  },
  {
    id: "sage",
    nameAr: "الميرمية",
    nameEn: "Sage",
    scientificName: "Salvia officinalis",
    category: "digestive",
    image: require("../assets/images/herb_sage.png"),
    description: {
      ar: "نبتة عطرية من عائلة الشفويات، أوراقها ناعمة ورمادية-خضراء. تُستخدم على نطاق واسع في الطب الشعبي الأردني للجهاز الهضمي والالتهابات.",
      en: "An aromatic plant from the Lamiaceae family with soft gray-green leaves. Widely used in Jordanian folk medicine for digestive issues and inflammation."
    },
    uses: {
      ar: ["علاج اضطرابات الجهاز الهضمي", "مضاد للالتهابات", "تنشيط الذاكرة", "علاج التعرق الليلي", "مضاد للبكتيريا"],
      en: ["Treats digestive disorders", "Anti-inflammatory", "Memory enhancement", "Treats night sweats", "Antibacterial"]
    },
    medicalConditions: ["digestive", "inflammation", "memory", "menopause"],
    warnings: { ar: "ممنوع للحوامل والمرضعات. لا تُؤخذ بجرعات كبيرة لفترات طويلة.", en: "Forbidden for pregnant and breastfeeding women. Do not take in large doses for long periods." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة في كوب ماء ساخن، مرتين يومياً كحد أقصى", en: "1 teaspoon in a cup of hot water, maximum twice daily" },
    preparation: { ar: "تُنقع في ماء مغلي 10 دقائق، تُشرب دافئة", en: "Steep in boiling water for 10 minutes, drink warm" },
    activeCompounds: ["Rosmarinic acid", "Carnosic acid", "Ursolic acid", "Thujone"],
    pubchemCid: 5281792,
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "جبال شمال الأردن، البتراء، جرش", en: "Northern Jordan mountains, Petra, Jerash" }
  },
  {
    id: "rosemary",
    nameAr: "إكليل الجبل (حصى البان)",
    nameEn: "Rosemary",
    scientificName: "Rosmarinus officinalis",
    category: "cardiovascular",
    image: require("../assets/images/herb_rosemary.png"),
    description: {
      ar: "شجيرة معمرة ذات أوراق إبرية خضراء وأزهار زرقاء، تُزرع في كثير من المناطق الأردنية. تتميز بخاصيتها في تنشيط الذاكرة والدورة الدموية.",
      en: "A perennial shrub with needle-like green leaves and blue flowers, cultivated in many Jordanian regions. Known for its memory-enhancing and circulation-boosting properties."
    },
    uses: {
      ar: ["تنشيط الذاكرة والتركيز", "تحسين الدورة الدموية", "علاج آلام العضلات", "مضاد للأكسدة", "دعم صحة الشعر"],
      en: ["Enhances memory and concentration", "Improves blood circulation", "Relieves muscle pain", "Antioxidant", "Supports hair health"]
    },
    medicalConditions: ["memory", "circulation", "muscle_pain", "hair"],
    warnings: { ar: "تجنب الجرعات العالية لمرضى ارتفاع ضغط الدم. قد يتداخل مع مضادات التخثر.", en: "Avoid high doses for hypertension patients. May interact with anticoagulants." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: true, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء ساخن، مرة إلى مرتين يومياً", en: "1 teaspoon in a cup of hot water, 1-2 times daily" },
    preparation: { ar: "يُغلى في الماء أو يُستخدم زيتاً للتدليك", en: "Boil in water or use as massage oil" },
    activeCompounds: ["Rosmarinic acid", "Carnosol", "Ursolic acid", "1,8-Cineole"],
    pubchemCid: 5281792,
    harvestSeason: { ar: "طوال العام، الأفضل في الربيع", en: "Year-round, best in Spring" },
    region: { ar: "الشمال الغربي للأردن، عجلون، جرش", en: "Northwestern Jordan, Ajloun, Jerash" }
  },
  {
    id: "mint",
    nameAr: "النعناع البري",
    nameEn: "Wild Mint",
    scientificName: "Mentha longifolia",
    category: "digestive",
    image: require("../assets/images/herb_mint.png"),
    description: {
      ar: "نبتة عطرية واسعة الانتشار في الأودية والمجاري المائية الأردنية. تتميز بنكهتها المنعشة وخصائصها في علاج اضطرابات الجهاز الهضمي.",
      en: "An aromatic plant widely spread in Jordanian valleys and watercourses. Known for its refreshing flavor and digestive healing properties."
    },
    uses: {
      ar: ["طارد للغازات", "علاج المغص", "تحسين الهضم", "تهدئة الغثيان", "تخفيف الصداع"],
      en: ["Carminative", "Relieves colic", "Improves digestion", "Soothes nausea", "Relieves headaches"]
    },
    medicalConditions: ["digestive", "gas", "nausea", "headache"],
    warnings: { ar: "آمن جداً. الجرعات الكبيرة جداً قد تسبب تهيجاً في المعدة.", en: "Very safe. Very large doses may cause stomach irritation." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "حفنة صغيرة طازجة أو مجففة في كوب ماء ساخن", en: "A small handful fresh or dried in a cup of hot water" },
    preparation: { ar: "يُنقع طازجاً أو مجففاً في الماء الساخن", en: "Steep fresh or dried in hot water" },
    activeCompounds: ["Menthol", "Menthone", "Flavonoids", "Rosmarinic acid"],
    pubchemCid: 89490,
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "أودية الأردن، بالقرب من مصادر المياه", en: "Jordanian valleys, near water sources" }
  },
  {
    id: "wildsage",
    nameAr: "المرمية البرية",
    nameEn: "Wild Sage",
    scientificName: "Salvia fruticosa",
    category: "digestive",
    image: require("../assets/images/herb_sage.png"),
    description: {
      ar: "نوع بري من الميرمية ينمو بشكل عفوي في الجبال الأردنية. رائحته أقوى من الميرمية المزروعة وله فوائد مضادة للأكسدة أعلى.",
      en: "A wild variety of sage that grows spontaneously in Jordanian mountains. Its scent is stronger than cultivated sage with higher antioxidant benefits."
    },
    uses: {
      ar: ["علاج الالتهابات", "مضاد للأكسدة قوي", "تعزيز الذاكرة", "علاج اضطرابات الدورة الشهرية", "مضاد للبكتيريا"],
      en: ["Treats inflammation", "Strong antioxidant", "Memory enhancement", "Treats menstrual disorders", "Antibacterial"]
    },
    medicalConditions: ["inflammation", "memory", "menstrual", "digestive"],
    warnings: { ar: "ممنوع للحوامل والمرضعات. الاستخدام الطويل الأمد يحتاج إلى احتياط.", en: "Forbidden for pregnant and breastfeeding women. Long-term use requires caution." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة في كوب ماء ساخن مرة يومياً", en: "1 teaspoon in a cup of hot water once daily" },
    preparation: { ar: "تُنقع في ماء مغلي 8 دقائق", en: "Steep in boiling water for 8 minutes" },
    activeCompounds: ["Rosmarinic acid", "Ursolic acid", "Carnosol", "Flavonoids"],
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "المرتفعات الجبلية الأردنية", en: "Jordanian mountain highlands" }
  },
  {
    id: "wildthyme",
    nameAr: "الزعتر البري",
    nameEn: "Wild Thyme",
    scientificName: "Thymus capitatus",
    category: "digestive",
    image: require("../assets/images/herb_thyme.png"),
    description: {
      ar: "نوع من الزعتر البري ينمو في الجبال الأردنية، أقوى من الزعتر العادي في تأثيره كمطهر للجهاز الهضمي.",
      en: "A type of wild thyme growing in Jordanian mountains, stronger than regular thyme in its antiseptic effect on the digestive system."
    },
    uses: {
      ar: ["مطهر قوي للجهاز الهضمي", "علاج الإسهال", "مضاد بكتيري", "علاج الطفيليات", "مقوي عام"],
      en: ["Strong digestive antiseptic", "Treats diarrhea", "Antibacterial", "Treats parasites", "General tonic"]
    },
    medicalConditions: ["digestive", "diarrhea", "parasites"],
    warnings: { ar: "قوي جداً على المعدة الفارغة. خذه بعد الأكل.", en: "Very strong on an empty stomach. Take after eating." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "نصف ملعقة صغيرة في كوب ماء ساخن بعد الأكل", en: "Half teaspoon in a cup of hot water after eating" },
    preparation: { ar: "يُغلى مع الماء بعد الوجبة", en: "Boil with water after the meal" },
    activeCompounds: ["Carvacrol", "Thymol", "p-Cymene"],
    pubchemCid: 6989,
    harvestSeason: { ar: "الربيع", en: "Spring" },
    region: { ar: "جبال البتراء، الطفيلة، الكرك", en: "Petra mountains, Tafilah, Karak" }
  },
  {
    id: "basil",
    nameAr: "الريحان",
    nameEn: "Basil",
    scientificName: "Ocimum basilicum",
    category: "general",
    image: require("../assets/images/herb_mint.png"),
    description: {
      ar: "نبتة عطرية ذات أوراق خضراء لامعة ورائحة فريدة. تُستخدم كمضاد للأكسدة وكنكهة طبيعية في الطهي والطب الشعبي.",
      en: "An aromatic plant with shiny green leaves and a unique aroma. Used as an antioxidant and natural flavor in cooking and folk medicine."
    },
    uses: {
      ar: ["مضاد للأكسدة", "علاج الغثيان", "مضاد للالتهابات", "تحسين الهضم", "تهدئة الأعصاب"],
      en: ["Antioxidant", "Treats nausea", "Anti-inflammatory", "Improves digestion", "Calms nerves"]
    },
    medicalConditions: ["nausea", "digestive", "anxiety"],
    warnings: { ar: "آمن بالجرعات الغذائية الطبيعية.", en: "Safe at normal food doses." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "يُضاف للطعام أو يُنقع في الماء الساخن", en: "Added to food or steeped in hot water" },
    preparation: { ar: "طازجاً في السلطات أو مغلياً كشاي", en: "Fresh in salads or boiled as tea" },
    activeCompounds: ["Eugenol", "Linalool", "Rosmarinic acid", "Flavonoids"],
    pubchemCid: 2723661,
    harvestSeason: { ar: "الصيف", en: "Summer" },
    region: { ar: "يُزرع في جميع أنحاء الأردن", en: "Cultivated throughout Jordan" }
  },
  {
    id: "nigella",
    nameAr: "حبة البركة",
    nameEn: "Black Seed",
    scientificName: "Nigella sativa",
    category: "immune",
    image: require("../assets/images/herb_nigella.png"),
    description: {
      ar: "بذور صغيرة سوداء تُعرف بـ'دواء كل داء إلا الموت'. تحتوي على مركبات فعّالة ذات خصائص مضادة للالتهابات والأكسدة وداعمة للمناعة.",
      en: "Small black seeds known as 'cure for everything except death'. Contains active compounds with anti-inflammatory, antioxidant, and immune-boosting properties."
    },
    uses: {
      ar: ["تقوية المناعة", "مضاد للالتهابات", "علاج أمراض الجهاز التنفسي", "خفض ضغط الدم", "علاج الحساسية"],
      en: ["Strengthens immunity", "Anti-inflammatory", "Treats respiratory diseases", "Lowers blood pressure", "Treats allergies"]
    },
    medicalConditions: ["immune", "inflammation", "respiratory", "hypertension", "allergy"],
    warnings: { ar: "تزيد من سيولة الدم. احذر مع مضادات التخثر.", en: "Increases blood fluidity. Be careful with anticoagulants." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة يومياً من الزيت أو البذور المطحونة", en: "1 teaspoon daily of oil or ground seeds" },
    preparation: { ar: "تُؤكل البذور أو يُضاف الزيت إلى الطعام أو يُشرب مباشرة", en: "Seeds are eaten or oil is added to food or drunk directly" },
    activeCompounds: ["Thymoquinone", "Carvacrol", "Thymol", "Nigellone"],
    pubchemCid: 10297,
    harvestSeason: { ar: "الصيف والخريف", en: "Summer and Autumn" },
    region: { ar: "تُزرع في جميع أنحاء الأردن", en: "Cultivated throughout Jordan" }
  },
  {
    id: "fenugreek",
    nameAr: "الحلبة",
    nameEn: "Fenugreek",
    scientificName: "Trigonella foenum-graecum",
    category: "hormonal",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة عشبية ذات بذور صفراء-بنية ذات طعم مرير مميز. تُستخدم على نطاق واسع لعلاج السكري وتعزيز صحة المرأة.",
      en: "A herbaceous plant with yellow-brown seeds with a distinctive bitter taste. Widely used for diabetes treatment and women's health."
    },
    uses: {
      ar: ["خفض مستوى السكر في الدم", "تعزيز إدرار الحليب", "علاج الهضم", "تنشيط الشهية", "تقليل الكوليسترول"],
      en: ["Lowers blood sugar", "Promotes milk production", "Treats digestion", "Stimulates appetite", "Reduces cholesterol"]
    },
    medicalConditions: ["diabetes", "cholesterol", "digestion", "lactation"],
    warnings: { ar: "لا تناسب الحوامل لأنها تنشط الرحم. تتفاعل مع أدوية السكري.", en: "Not suitable for pregnant women as it stimulates the uterus. Interacts with diabetes medications." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من البذور المطحونة يومياً مع الماء", en: "1 teaspoon of ground seeds daily with water" },
    preparation: { ar: "تُطحن البذور وتُؤخذ مع الماء أو تُنقع طوال الليل", en: "Grind seeds and take with water or soak overnight" },
    activeCompounds: ["Diosgenin", "Trigonelline", "4-Hydroxyisoleucine", "Galactomannan"],
    pubchemCid: 9920,
    harvestSeason: { ar: "الخريف", en: "Autumn" },
    region: { ar: "المناطق الزراعية الأردنية، وادي الأردن", en: "Jordanian agricultural areas, Jordan Valley" }
  },
  {
    id: "aloe",
    nameAr: "الصبار",
    nameEn: "Aloe Vera",
    scientificName: "Aloe vera",
    category: "skin",
    image: require("../assets/images/herb_aloe.png"),
    description: {
      ar: "نبتة عصارية تنمو في المناخات الحارة والجافة. مشهورة باستخداماتها الجلدية وخصائصها في علاج الحروق والتهابات الجلد.",
      en: "A succulent plant growing in hot and dry climates. Famous for its skin applications and properties in treating burns and skin inflammation."
    },
    uses: {
      ar: ["علاج الحروق والجروح", "ترطيب الجلد", "تقليل الالتهابات الجلدية", "تغذية الشعر", "علاج حب الشباب"],
      en: ["Treats burns and wounds", "Skin moisturizer", "Reduces skin inflammation", "Hair nourishment", "Treats acne"]
    },
    medicalConditions: ["burns", "skin", "hair", "wounds"],
    warnings: { ar: "الاستخدام الخارجي آمن. الاستخدام الداخلي بكميات كبيرة قد يسبب اضطراباً في الأمعاء.", en: "External use is safe. Internal use in large quantities may cause bowel disturbances." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "يُستخدم الجل خارجياً حسب الحاجة", en: "Gel is used externally as needed" },
    preparation: { ar: "تُقطع الورقة ويُستخرج الجل ويُطبق مباشرة على المنطقة المصابة", en: "Cut the leaf, extract the gel and apply directly to the affected area" },
    activeCompounds: ["Acemannan", "Aloin", "Emodin", "Polysaccharides"],
    pubchemCid: 91478,
    harvestSeason: { ar: "طوال العام", en: "Year-round" },
    region: { ar: "المناطق الجافة الأردنية، العقبة، وادي عربة", en: "Jordanian arid regions, Aqaba, Wadi Araba" }
  },
  {
    id: "lavender",
    nameAr: "الخزامى",
    nameEn: "Lavender",
    scientificName: "Lavandula stoechas",
    category: "nerve",
    image: require("../assets/images/herb_lavender.png"),
    description: {
      ar: "نبتة عطرية ذات أزهار بنفسجية جميلة تنمو في المناطق الجبلية الأردنية. تُعرف بخصائصها المهدئة والعطرية الفريدة.",
      en: "An aromatic plant with beautiful purple flowers growing in Jordanian mountainous regions. Known for its calming and unique aromatic properties."
    },
    uses: {
      ar: ["تهدئة التوتر والقلق", "تحسين جودة النوم", "علاج الصداع", "مضاد للتشنجات", "تحسين المزاج"],
      en: ["Relieves stress and anxiety", "Improves sleep quality", "Treats headaches", "Antispasmodic", "Improves mood"]
    },
    medicalConditions: ["anxiety", "sleep", "headache", "stress"],
    warnings: { ar: "آمن بشكل عام. قد يسبب حساسية جلدية عند بعض الأشخاص.", en: "Generally safe. May cause skin sensitivity in some people." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من الزهور الجافة في كوب ماء ساخن", en: "1 teaspoon of dried flowers in a cup of hot water" },
    preparation: { ar: "تُنقع الزهور في الماء الساخن أو تُستخدم كزيت عطري", en: "Steep flowers in hot water or use as essential oil" },
    activeCompounds: ["Linalool", "Linalyl acetate", "Camphor", "1,8-Cineole"],
    pubchemCid: 6549,
    harvestSeason: { ar: "الربيع والصيف المبكر", en: "Spring and early Summer" },
    region: { ar: "المناطق الجبلية شمال وجنوب الأردن", en: "Mountainous regions of northern and southern Jordan" }
  },
  {
    id: "dandelion",
    nameAr: "الهندباء البرية",
    nameEn: "Dandelion",
    scientificName: "Taraxacum officinale",
    category: "digestive",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة برية ذات أوراق مسننة وزهور صفراء. معروفة بقدرتها على تنظيف الكبد والمرارة وخصائصها كمدر للبول.",
      en: "A wild plant with serrated leaves and yellow flowers. Known for its ability to cleanse the liver and gallbladder and its diuretic properties."
    },
    uses: {
      ar: ["تنظيف الكبد والمرارة", "مدر للبول", "علاج الإمساك", "تقوية المناعة", "خفض ضغط الدم"],
      en: ["Cleanses liver and gallbladder", "Diuretic", "Treats constipation", "Strengthens immunity", "Lowers blood pressure"]
    },
    medicalConditions: ["liver", "kidney", "constipation", "hypertension"],
    warnings: { ar: "مدر قوي للبول. احذر مع مشاكل الكلى الشديدة.", en: "Strong diuretic. Be careful with severe kidney problems." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: true, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة من الأوراق الجافة في كوب ماء ساخن", en: "1 tablespoon of dried leaves in a cup of hot water" },
    preparation: { ar: "تُنقع أوراق أو جذور الهندباء في الماء الساخن", en: "Steep dandelion leaves or roots in hot water" },
    activeCompounds: ["Taraxacin", "Taraxacerin", "Inulin", "Flavonoids"],
    pubchemCid: 65060,
    harvestSeason: { ar: "الربيع والخريف", en: "Spring and Autumn" },
    region: { ar: "المروج والحقول الأردنية، شمال الأردن", en: "Jordanian meadows and fields, Northern Jordan" }
  },
  {
    id: "nettle",
    nameAr: "القريص",
    nameEn: "Stinging Nettle",
    scientificName: "Urtica dioica",
    category: "general",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة ذات شعيرات لاسعة تنمو في المناطق الرطبة. غنية بالحديد والمعادن، وتُستخدم لعلاج فقر الدم ومشاكل البروستاتا.",
      en: "A plant with stinging hairs growing in moist areas. Rich in iron and minerals, used to treat anemia and prostate problems."
    },
    uses: {
      ar: ["علاج فقر الدم", "علاج مشاكل البروستاتا", "مدر للبول", "مضاد للالتهابات", "دعم صحة المفاصل"],
      en: ["Treats anemia", "Treats prostate problems", "Diuretic", "Anti-inflammatory", "Supports joint health"]
    },
    medicalConditions: ["anemia", "prostate", "joints", "inflammation"],
    warnings: { ar: "يُسبب تهيجاً جلدياً عند اللمس. استخدم القفازات عند التجميع.", en: "Causes skin irritation on contact. Use gloves when collecting." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة من الأوراق المجففة في كوب ماء ساخن", en: "1 tablespoon of dried leaves in a cup of hot water" },
    preparation: { ar: "تُسلق الأوراق الطازجة أو تُجفف وتُنقع", en: "Boil fresh leaves or dry and steep" },
    activeCompounds: ["Histamine", "Serotonin", "Formic acid", "Lectins", "Flavonoids"],
    pubchemCid: 5281690,
    harvestSeason: { ar: "الربيع", en: "Spring" },
    region: { ar: "الأودية الرطبة شمال الأردن", en: "Moist valleys of Northern Jordan" }
  },
  {
    id: "blackiris",
    nameAr: "السوسنة السوداء",
    nameEn: "Black Iris",
    scientificName: "Iris nigricans",
    category: "general",
    image: require("../assets/images/herb_lavender.png"),
    description: {
      ar: "الزهرة الوطنية للأردن ورمزه الوطني. نبتة نادرة تحتاج إلى الحماية. لها استخدامات طبية محدودة ولكن قيمتها البيئية والرمزية عالية جداً.",
      en: "Jordan's national flower and national symbol. A rare plant that needs protection. Has limited medicinal uses but its environmental and symbolic value is very high."
    },
    uses: {
      ar: ["رمز وطني", "استخدامات جمالية محدودة", "دراسات نباتية"],
      en: ["National symbol", "Limited aesthetic uses", "Botanical studies"]
    },
    medicalConditions: [],
    warnings: { ar: "نبتة نادرة ومحمية. يُمنع قطعها أو اقتلاعها. يجب الحفاظ عليها.", en: "Rare and protected plant. Cutting or uprooting is prohibited. Must be preserved." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "لا يُوصى باستخدامها طبياً", en: "Not recommended for medicinal use" },
    preparation: { ar: "لا تُستخدم طبياً - نبتة محمية", en: "Not used medicinally - protected plant" },
    activeCompounds: ["Isoflavones", "Iridoids"],
    harvestSeason: { ar: "الربيع (محمية - لا تُجمع)", en: "Spring (protected - do not collect)" },
    region: { ar: "شمال ووسط الأردن", en: "Northern and central Jordan" }
  },
  {
    id: "crataegus",
    nameAr: "الزعرور",
    nameEn: "Hawthorn",
    scientificName: "Crataegus azarolus",
    category: "cardiovascular",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "شجيرة ذات ثمار حمراء صغيرة وأوراق مفصصة. تُستخدم كمقوٍ لعضلة القلب ومنظم لضربات القلب في الطب الشعبي الأردني.",
      en: "A shrub with small red fruits and lobed leaves. Used as a heart muscle tonic and heart rhythm regulator in Jordanian folk medicine."
    },
    uses: {
      ar: ["تقوية عضلة القلب", "تنظيم ضغط الدم", "تحسين الدورة الدموية", "خفض الكوليسترول", "علاج الذبحة الصدرية"],
      en: ["Strengthens heart muscle", "Regulates blood pressure", "Improves circulation", "Lowers cholesterol", "Treats angina"]
    },
    medicalConditions: ["heart", "hypertension", "circulation", "cholesterol"],
    warnings: { ar: "يتعارض بشكل قوي مع أدوية القلب. استشر طبيبك قبل الاستخدام.", en: "Strongly interacts with heart medications. Consult your doctor before use." },
    toxicity: "moderate",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: true, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من الثمار الجافة في كوب ماء", en: "1 teaspoon of dried berries in a cup of water" },
    preparation: { ar: "تُغلى الثمار في الماء لـ 15 دقيقة", en: "Boil the berries in water for 15 minutes" },
    activeCompounds: ["Vitexin", "Hyperoside", "Oligomeric proanthocyanidins"],
    pubchemCid: 5282215,
    harvestSeason: { ar: "الخريف (سبتمبر - نوفمبر)", en: "Autumn (September - November)" },
    region: { ar: "جبال عجلون، شمال الأردن", en: "Ajloun mountains, Northern Jordan" }
  },
  // === NEW PLANTS ===
  {
    id: "harmal",
    nameAr: "الحرمل",
    nameEn: "Syrian Rue",
    scientificName: "Peganum harmala",
    category: "general",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "نبتة شبه صحراوية ذات بذور بنية صغيرة تنمو في البادية الأردنية. تُستخدم تقليدياً في الطب الشعبي لخصائصها المضادة للطفيليات والمهدئة، وتحتوي على مواد نفسية قوية.",
      en: "A semi-desert plant with small brown seeds growing in the Jordanian Badia. Traditionally used in folk medicine for its antiparasitic and sedative properties, containing powerful psychoactive substances."
    },
    uses: {
      ar: ["علاج الطفيليات المعوية", "طرد الحشرات", "علاج آلام الروماتيزم", "استخدام في البخور التقليدي", "مضاد للفطريات"],
      en: ["Treats intestinal parasites", "Insect repellent", "Treats rheumatism pain", "Use in traditional incense", "Antifungal"]
    },
    medicalConditions: ["parasites", "joints", "fungal"],
    warnings: { ar: "شديد السمية بالجرعات العالية. ممنوع للحوامل والمرضعات والأطفال. لا تُعطَ للمرضى النفسيين.", en: "Highly toxic at high doses. Forbidden for pregnant women, breastfeeding, and children. Do not give to psychiatric patients." },
    toxicity: "toxic",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "لا يُوصى بتناوله داخلياً إلا تحت إشراف متخصص", en: "Not recommended internally except under specialist supervision" },
    preparation: { ar: "يُحرق كبخور أو يُستخدم خارجياً فقط", en: "Burned as incense or used externally only" },
    activeCompounds: ["Harmine", "Harmaline", "Tetrahydroharmine", "Vasicine"],
    pubchemCid: 10380,
    harvestSeason: { ar: "الصيف", en: "Summer" },
    region: { ar: "البادية الأردنية، المناطق الجافة", en: "Jordanian Badia, arid regions" }
  },
  {
    id: "colocynth",
    nameAr: "الحنظل",
    nameEn: "Colocynth (Bitter Apple)",
    scientificName: "Citrullus colocynthis",
    category: "digestive",
    image: require("../assets/images/herb_aloe.png"),
    description: {
      ar: "نبتة صحراوية متسلقة ثمرتها شبيهة بالبطيخ الصغير. تُعرف بمرارتها الشديدة وكانت تُستخدم تاريخياً كملين قوي، غير أنها شديدة السمية.",
      en: "A desert climbing plant with fruit resembling a small watermelon. Known for its extreme bitterness and historically used as a strong laxative, though it is highly toxic."
    },
    uses: {
      ar: ["ملين قوي جداً", "طرد الديدان", "علاج الإمساك الشديد", "استخدامات خارجية لآلام المفاصل"],
      en: ["Very strong laxative", "Expels worms", "Treats severe constipation", "External use for joint pain"]
    },
    medicalConditions: ["constipation", "parasites", "joints"],
    warnings: { ar: "خطر جداً! السمية عالية جداً. الجرعات الزائدة مميتة. لا تُستخدم إلا تحت إشراف طبي متخصص.", en: "Very dangerous! Highly toxic. Overdose is fatal. Only use under specialist medical supervision." },
    toxicity: "toxic",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: true, heartDisease: true, children: true, breastfeeding: true },
    dosage: { ar: "يُمنع الاستخدام الذاتي. للاستخدام الخارجي فقط", en: "Self-use is prohibited. External use only" },
    preparation: { ar: "يُستخرج منه مسحوق للاستخدام الخارجي", en: "Powder extracted for external use" },
    activeCompounds: ["Colocynthin", "Citrulline", "Cucurbitacins"],
    harvestSeason: { ar: "الصيف والخريف", en: "Summer and Autumn" },
    region: { ar: "المناطق الصحراوية، وادي عربة، البادية", en: "Desert regions, Wadi Araba, Badia" }
  },
  {
    id: "fumitory",
    nameAr: "القلاع (دخان الأرض)",
    nameEn: "Fumitory",
    scientificName: "Fumaria officinalis",
    category: "digestive",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة عشبية حولية صغيرة ذات أزهار وردية-أرجوانية. تنمو في الحقول والبساتين الأردنية وتُستخدم لتنظيف الكبد والدم.",
      en: "A small annual herbaceous plant with pink-purple flowers. Grows in Jordanian fields and orchards, used to cleanse the liver and blood."
    },
    uses: {
      ar: ["تنظيف الدم", "تحسين وظائف الكبد", "علاج أمراض الجلد", "ملين خفيف", "علاج الصداع"],
      en: ["Blood purification", "Improves liver function", "Treats skin diseases", "Mild laxative", "Treats headaches"]
    },
    medicalConditions: ["liver", "skin", "blood"],
    warnings: { ar: "لا تستخدم بكميات كبيرة. الجرعات العالية قد تسبب تسمماً.", en: "Do not use in large quantities. High doses may cause poisoning." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من الأعشاب الجافة في كوب ماء ساخن", en: "1 teaspoon of dried herbs in a cup of hot water" },
    preparation: { ar: "يُنقع في الماء الساخن 10 دقائق", en: "Steep in hot water for 10 minutes" },
    activeCompounds: ["Fumarine", "Protopine", "Fumaric acid", "Chlorogenic acid"],
    harvestSeason: { ar: "الربيع", en: "Spring" },
    region: { ar: "الحقول والبساتين في شمال الأردن", en: "Fields and orchards in Northern Jordan" }
  },
  {
    id: "juniper",
    nameAr: "العرعر",
    nameEn: "Juniper",
    scientificName: "Juniperus phoenicea",
    category: "respiratory",
    image: require("../assets/images/herb_rosemary.png"),
    description: {
      ar: "شجرة دائمة الخضرة ذات أوراق إبرية وثمار صغيرة تشبه التوت تنمو في المرتفعات الأردنية. من أقدم الأشجار المستخدمة في الطب الشعبي بالمنطقة.",
      en: "An evergreen tree with needle-like leaves and small berry-like fruits growing in Jordanian highlands. One of the oldest trees used in folk medicine in the region."
    },
    uses: {
      ar: ["مدر للبول", "علاج التهابات المسالك البولية", "مضاد للروماتيزم", "تنقية الهواء والمضادة للبكتيريا", "علاج أمراض الجهاز التنفسي"],
      en: ["Diuretic", "Treats urinary tract infections", "Anti-rheumatic", "Air purifier and antibacterial", "Treats respiratory diseases"]
    },
    medicalConditions: ["urinary", "joints", "respiratory"],
    warnings: { ar: "ممنوع للحوامل. يُهيّج الكلى عند الإفراط في الاستخدام.", en: "Forbidden for pregnant women. Irritates kidneys with excessive use." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: true, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "بضعة ثمار مجففة أو قليل من الأوراق في كوب ماء ساخن", en: "A few dried berries or some leaves in a cup of hot water" },
    preparation: { ar: "تُغلى الثمار أو الأوراق في الماء لـ 10 دقائق", en: "Boil berries or leaves in water for 10 minutes" },
    activeCompounds: ["Alpha-pinene", "Sabinene", "Limonene", "Juniperin"],
    harvestSeason: { ar: "الخريف والشتاء", en: "Autumn and Winter" },
    region: { ar: "جبال عجلون، شمال الأردن، البتراء", en: "Ajloun mountains, Northern Jordan, Petra" }
  },
  {
    id: "mallow",
    nameAr: "الخبيزة",
    nameEn: "Mallow",
    scientificName: "Malva sylvestris",
    category: "respiratory",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة برية شائعة في الأردن ذات أزهار وردية-أرجوانية. تُعدّ من أكثر النباتات استخداماً في المطبخ الأردني الشعبي كطعام وكدواء.",
      en: "A common wild plant in Jordan with pink-purple flowers. Considered one of the most widely used plants in Jordanian folk cuisine as both food and medicine."
    },
    uses: {
      ar: ["علاج التهابات الحلق", "تليين الجهاز التنفسي", "علاج الإمساك", "تهدئة التهابات الجلد", "تغذية غنية"],
      en: ["Treats throat inflammation", "Softens respiratory system", "Treats constipation", "Soothes skin inflammation", "Rich nutrition"]
    },
    medicalConditions: ["respiratory", "constipation", "skin", "throat"],
    warnings: { ar: "آمن جداً للاستخدام الغذائي. الجرعات الطبية كبيرة قد تسبب إسهالاً.", en: "Very safe for dietary use. Large medicinal doses may cause diarrhea." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "يُؤكل طازجاً في السلطات أو يُطبخ، أو يُنقع جافاً", en: "Eaten fresh in salads or cooked, or steeped dried" },
    preparation: { ar: "تُطبخ الأوراق مع الزيت والبصل أو تُنقع جافة كشاي", en: "Leaves cooked with oil and onions or steeped dried as tea" },
    activeCompounds: ["Mucilage", "Malvin", "Malvidin", "Flavonoids"],
    harvestSeason: { ar: "الربيع والشتاء", en: "Spring and Winter" },
    region: { ar: "منتشرة في جميع أنحاء الأردن، الحقول والطرق", en: "Widespread throughout Jordan, fields and roadsides" }
  },
  {
    id: "gundelia",
    nameAr: "العكوب",
    nameEn: "Gundelia (Tumble Thistle)",
    scientificName: "Gundelia tournefortii",
    category: "general",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "نبتة شوكية برية تُعدّ من أشهر النباتات الغذائية البرية في الأردن. تُؤكل براعمها الزهرية وجذورها، وتُستخدم طبياً أيضاً.",
      en: "A wild thorny plant considered one of the most famous wild food plants in Jordan. Its flower buds and roots are eaten and also used medicinally."
    },
    uses: {
      ar: ["تغذية غنية بالحديد", "خفض مستوى السكر", "دعم صحة الكبد", "مضاد للالتهابات", "مصدر للبروتين النباتي"],
      en: ["Rich iron nutrition", "Lowers blood sugar", "Supports liver health", "Anti-inflammatory", "Source of plant protein"]
    },
    medicalConditions: ["diabetes", "liver", "anemia"],
    warnings: { ar: "آمن كغذاء. الشوك الخارجي قد يسبب جروحاً عند التجميع.", en: "Safe as food. External thorns may cause wounds when collecting." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "يُؤكل كطعام طبيعي", en: "Eaten as natural food" },
    preparation: { ar: "تُنظّف البراعم وتُطبخ مع الزيت والبصل أو البرغل", en: "Buds cleaned and cooked with oil and onion or bulgur" },
    activeCompounds: ["Inulin", "Sterols", "Flavonoids", "Chlorogenic acid"],
    harvestSeason: { ar: "الربيع (فبراير - أبريل)", en: "Spring (February - April)" },
    region: { ar: "المرتفعات والسهول الأردنية", en: "Jordanian highlands and plains" }
  },
  {
    id: "purslane",
    nameAr: "البقلة (الفرفحينة)",
    nameEn: "Purslane",
    scientificName: "Portulaca oleracea",
    category: "cardiovascular",
    image: require("../assets/images/herb_mint.png"),
    description: {
      ar: "نبتة عصارية صغيرة تنمو في الحقول والحدائق الأردنية. تحتوي على أعلى نسبة من أوميغا-3 بين النباتات البرية، مفيدة جداً للقلب والأوعية الدموية.",
      en: "A small succulent plant growing in Jordanian fields and gardens. Contains the highest proportion of omega-3 among wild plants, very beneficial for the heart and blood vessels."
    },
    uses: {
      ar: ["تحسين صحة القلب", "خفض الكوليسترول", "مضاد للالتهابات", "غنية بالأوميغا-3", "تنظيم ضغط الدم"],
      en: ["Improves heart health", "Lowers cholesterol", "Anti-inflammatory", "Rich in omega-3", "Regulates blood pressure"]
    },
    medicalConditions: ["heart", "cholesterol", "hypertension", "inflammation"],
    warnings: { ar: "آمن جداً. المرضى الذين يتناولون مخففات الدم يجب الحذر.", en: "Very safe. Patients taking blood thinners should be cautious." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "يُؤكل طازجاً أو مطبوخاً بكميات طبيعية", en: "Eaten fresh or cooked in natural amounts" },
    preparation: { ar: "طازجاً في السلطة أو مطبوخاً مع الطماطم والبصل", en: "Fresh in salad or cooked with tomatoes and onions" },
    activeCompounds: ["Omega-3 fatty acids", "Melatonin", "Glutathione", "Betacyanins"],
    harvestSeason: { ar: "الصيف", en: "Summer" },
    region: { ar: "الحقول والبساتين في جميع أنحاء الأردن", en: "Fields and orchards throughout Jordan" }
  },
  {
    id: "mustard",
    nameAr: "الخردل الأبيض",
    nameEn: "White Mustard",
    scientificName: "Sinapis alba",
    category: "digestive",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة عشبية حولية ذات أزهار صفراء وبذور صفراء-بيضاء. تُستخدم بذورها في الطهي وكدواء لتحفيز الدورة الدموية وعلاج الجهاز الهضمي.",
      en: "An annual herbaceous plant with yellow flowers and yellow-white seeds. Seeds used in cooking and as medicine to stimulate circulation and treat the digestive system."
    },
    uses: {
      ar: ["تحفيز الشهية", "تحسين الهضم", "علاج آلام العضلات خارجياً", "طارد للغازات", "تحفيز الدورة الدموية"],
      en: ["Stimulates appetite", "Improves digestion", "Treats muscle pain externally", "Carminative", "Stimulates circulation"]
    },
    medicalConditions: ["digestive", "muscle_pain", "circulation"],
    warnings: { ar: "قد يهيّج الجلد والأغشية المخاطية. تجنب الاستخدام الخارجي لفترات طويلة.", en: "May irritate skin and mucous membranes. Avoid prolonged external use." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من البذور المطحونة مع الطعام", en: "1 teaspoon of ground seeds with food" },
    preparation: { ar: "تُطحن البذور وتُضاف للطعام أو تُستخدم لصنع لزقات خارجية", en: "Seeds ground and added to food or used to make external poultices" },
    activeCompounds: ["Sinigrin", "Sinalbin", "Glucosinolates", "Sinapic acid"],
    pubchemCid: 107689,
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "الحقول الزراعية في شمال ووسط الأردن", en: "Agricultural fields in north and central Jordan" }
  },
  {
    id: "cumin",
    nameAr: "الكمون",
    nameEn: "Cumin",
    scientificName: "Cuminum cyminum",
    category: "digestive",
    image: require("../assets/images/herb_nigella.png"),
    description: {
      ar: "توابل شرقية أصيلة ذات بذور دقيقة ذات رائحة مميزة. من أهم البهارات في المطبخ الأردني والعربي ولها فوائد طبية لا تُعدّ.",
      en: "Authentic Eastern spice with fine seeds with a distinctive aroma. One of the most important spices in Jordanian and Arab cuisine with countless medical benefits."
    },
    uses: {
      ar: ["علاج أمراض الجهاز الهضمي", "طارد للغازات", "تنشيط الشهية", "مضاد للجراثيم", "خفض السكر في الدم"],
      en: ["Treats digestive diseases", "Carminative", "Appetite stimulant", "Antibacterial", "Lowers blood sugar"]
    },
    medicalConditions: ["digestive", "diabetes", "appetite"],
    warnings: { ar: "آمن بالكميات المعتادة. الجرعات العالية قد تسبب نزيفاً.", en: "Safe in usual amounts. High doses may cause bleeding." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة مع الطعام أو منقوعاً في ماء ساخن", en: "1 teaspoon with food or steeped in hot water" },
    preparation: { ar: "يُضاف للطعام أو يُغلى في الماء ويُشرب", en: "Added to food or boiled in water and drunk" },
    activeCompounds: ["Cuminaldehyde", "Cymene", "Terpenoids", "Flavonoids"],
    pubchemCid: 326,
    harvestSeason: { ar: "الصيف", en: "Summer" },
    region: { ar: "يُزرع في المناطق الزراعية الأردنية", en: "Cultivated in Jordanian agricultural areas" }
  },
  {
    id: "anise",
    nameAr: "اليانسون",
    nameEn: "Anise",
    scientificName: "Pimpinella anisum",
    category: "digestive",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة عطرية ذات بذور تحمل نكهة مميزة تشبه العرق. من أهم الأعشاب المستخدمة في المطبخ والطب الشعبي الأردني لعلاج الجهاز الهضمي وأمراض الجهاز التنفسي.",
      en: "An aromatic plant with seeds bearing a distinctive anise flavor. One of the most important herbs used in Jordanian folk cuisine and medicine for digestive and respiratory treatment."
    },
    uses: {
      ar: ["طارد للغازات والمغص", "علاج السعال وأمراض التنفس", "تعزيز إدرار الحليب", "مهدئ للأعصاب", "علاج القولون العصبي"],
      en: ["Carminative and antispasmodic", "Treats cough and respiratory diseases", "Enhances milk production", "Nerve sedative", "Treats irritable bowel syndrome"]
    },
    medicalConditions: ["digestive", "respiratory", "colic", "anxiety"],
    warnings: { ar: "آمن بالجرعات العادية. حساسية محتملة لدى بعض الأشخاص.", en: "Safe at normal doses. Possible allergy in some people." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء مغلي بعد الأكل", en: "1 teaspoon in a cup of boiling water after eating" },
    preparation: { ar: "تُغلى البذور في الماء 5 دقائق وتُصفى", en: "Boil seeds in water for 5 minutes and strain" },
    activeCompounds: ["trans-Anethole", "Estragole", "Pseudoisoeugenol", "Flavonoids"],
    pubchemCid: 637775,
    harvestSeason: { ar: "الصيف", en: "Summer" },
    region: { ar: "يُزرع في المناطق الزراعية الأردنية", en: "Cultivated in Jordanian agricultural areas" }
  },
  {
    id: "caraway",
    nameAr: "الكراوية",
    nameEn: "Caraway",
    scientificName: "Carum carvi",
    category: "digestive",
    image: require("../assets/images/herb_nigella.png"),
    description: {
      ar: "نبتة عطرية ثنائية الحول ذات بذور مستطيلة بنية اللون. تُستخدم على نطاق واسع في الطهي الأردني ولها فوائد هضمية ممتازة.",
      en: "A biennial aromatic plant with elongated brown seeds. Widely used in Jordanian cooking with excellent digestive benefits."
    },
    uses: {
      ar: ["علاج انتفاخ البطن", "طارد للغازات", "تحسين الهضم", "علاج آلام الدورة الشهرية", "مضاد للتشنجات"],
      en: ["Treats bloating", "Carminative", "Improves digestion", "Treats menstrual pain", "Antispasmodic"]
    },
    medicalConditions: ["digestive", "gas", "menstrual"],
    warnings: { ar: "آمن بالجرعات المعتادة. الحساسية نادرة.", en: "Safe at usual doses. Allergy is rare." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء ساخن بعد الأكل", en: "1 teaspoon in a cup of hot water after eating" },
    preparation: { ar: "تُطحن البذور قليلاً وتُغلى في الماء", en: "Seeds slightly ground and boiled in water" },
    activeCompounds: ["Carvone", "Limonene", "Carveol", "Flavonoids"],
    pubchemCid: 16724,
    harvestSeason: { ar: "الصيف", en: "Summer" },
    region: { ar: "المناطق الجبلية ويُزرع في الأردن", en: "Mountain areas and cultivated in Jordan" }
  },
  {
    id: "sesame",
    nameAr: "السمسم",
    nameEn: "Sesame",
    scientificName: "Sesamum indicum",
    category: "cardiovascular",
    image: require("../assets/images/herb_nigella.png"),
    description: {
      ar: "نبتة حولية ذات بذور صغيرة بيضاء أو سوداء. تُعدّ من أقدم النباتات المزروعة في المنطقة. غنية جداً بالزيوت المفيدة والفيتامينات والمعادن.",
      en: "An annual plant with small white or black seeds. Considered one of the oldest cultivated plants in the region. Very rich in beneficial oils, vitamins and minerals."
    },
    uses: {
      ar: ["خفض الكوليسترول", "دعم صحة القلب", "تقوية العظام", "مضاد للأكسدة", "تغذية الشعر والجلد"],
      en: ["Lowers cholesterol", "Supports heart health", "Strengthens bones", "Antioxidant", "Nourishes hair and skin"]
    },
    medicalConditions: ["heart", "cholesterol", "bones"],
    warnings: { ar: "آمن جداً. الحساسية محتملة لبعض الأفراد.", en: "Very safe. Allergy possible in some individuals." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة يومياً في الطعام أو الطحينة", en: "1 tablespoon daily in food or tahini" },
    preparation: { ar: "تُؤكل البذور نيئة أو محمصة أو يُستخرج منها الزيت", en: "Seeds eaten raw or roasted or oil extracted from them" },
    activeCompounds: ["Sesamin", "Sesamolin", "Sesaminol", "Oleic acid", "Linoleic acid"],
    pubchemCid: 454863,
    harvestSeason: { ar: "الصيف والخريف", en: "Summer and Autumn" },
    region: { ar: "يُزرع في وادي الأردن والمناطق الزراعية", en: "Cultivated in the Jordan Valley and agricultural areas" }
  },
  {
    id: "castor",
    nameAr: "الخروع",
    nameEn: "Castor Plant",
    scientificName: "Ricinus communis",
    category: "skin",
    image: require("../assets/images/herb_aloe.png"),
    description: {
      ar: "شجيرة كبيرة ذات أوراق نجمية وبذور كبيرة. يُستخرج من بذورها زيت الخروع المشهور. تحتوي البذور على ريسين، أحد أشد السموم المعروفة.",
      en: "A large shrub with star-shaped leaves and large seeds. Castor oil is extracted from its seeds. Seeds contain ricin, one of the most potent known toxins."
    },
    uses: {
      ar: ["زيت الخروع ملين فعّال", "تغذية وتقوية الشعر", "ترطيب الجلد", "علاج الإمساك", "تسريع التئام الجروح"],
      en: ["Castor oil is effective laxative", "Hair nourishment and strengthening", "Skin moisturizer", "Treats constipation", "Accelerates wound healing"]
    },
    medicalConditions: ["constipation", "hair", "skin", "wounds"],
    warnings: { ar: "البذور الخام سامة جداً! الزيت فقط هو الآمن. لا يُعطى للأطفال الصغار.", en: "Raw seeds are very toxic! Only the oil is safe. Do not give to young children." },
    toxicity: "high",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة من الزيت للإمساك، يُستخدم الزيت خارجياً حسب الحاجة", en: "1 tablespoon of oil for constipation, oil used externally as needed" },
    preparation: { ar: "يُستخدم زيت الخروع المستخرج تجارياً فقط", en: "Only commercially extracted castor oil is used" },
    activeCompounds: ["Ricinoleic acid", "Ricin (toxic)", "Ricinine", "Fatty acids"],
    pubchemCid: 2723783,
    harvestSeason: { ar: "الصيف والخريف", en: "Summer and Autumn" },
    region: { ar: "المناطق الدافئة في الأردن، وادي عربة", en: "Warm regions of Jordan, Wadi Araba" }
  },
  {
    id: "lupin",
    nameAr: "الترمس",
    nameEn: "Lupin",
    scientificName: "Lupinus albus",
    category: "general",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "نبتة بقولية ذات أزهار زرقاء-بيضاء وبذور كبيرة. تُؤكل بذورها المملحة كوجبة خفيفة شعبية في الأردن. وتُستخدم طبياً لخفض السكر والكوليسترول.",
      en: "A leguminous plant with blue-white flowers and large seeds. Its salted seeds are eaten as a popular snack in Jordan. Used medically to lower sugar and cholesterol."
    },
    uses: {
      ar: ["خفض مستوى السكر في الدم", "خفض الكوليسترول", "مصدر غني بالبروتين", "دعم صحة الكبد", "خفض ضغط الدم"],
      en: ["Lowers blood sugar", "Lowers cholesterol", "Protein-rich source", "Supports liver health", "Lowers blood pressure"]
    },
    medicalConditions: ["diabetes", "cholesterol", "hypertension"],
    warnings: { ar: "يجب نقعه جيداً قبل الأكل لإزالة مادة اللوبين السامة. الحساسية محتملة.", en: "Must be soaked well before eating to remove the toxic lupinine. Allergy possible." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "حبات منقوعة ومملحة كوجبة خفيفة", en: "Soaked and salted seeds as a snack" },
    preparation: { ar: "يُنقع في الماء 3 أيام مع تغيير الماء ثم يُملّح", en: "Soaked in water for 3 days changing water then salted" },
    activeCompounds: ["Lupinine", "Sparteine", "Lupanine", "Dietary fiber"],
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "يُزرع في شمال الأردن والمناطق الزراعية", en: "Cultivated in northern Jordan and agricultural areas" }
  },
  {
    id: "saffron",
    nameAr: "الزعفران",
    nameEn: "Saffron",
    scientificName: "Crocus sativus",
    category: "nerve",
    image: require("../assets/images/herb_lavender.png"),
    description: {
      ar: "من أغلى البهارات في العالم، يُستخرج من أسدية زهرة الكروكس. يُستخدم في الطب التقليدي لتحسين المزاج وعلاج الاكتئاب وتعزيز الذاكرة.",
      en: "One of the most expensive spices in the world, extracted from the stamens of the crocus flower. Used in traditional medicine to improve mood, treat depression, and enhance memory."
    },
    uses: {
      ar: ["علاج الاكتئاب وتحسين المزاج", "تنشيط الذاكرة", "مضاد للأكسدة قوي", "تنظيم الدورة الشهرية", "مضاد للالتهابات"],
      en: ["Treats depression and improves mood", "Enhances memory", "Strong antioxidant", "Regulates menstrual cycle", "Anti-inflammatory"]
    },
    medicalConditions: ["anxiety", "depression", "memory", "menstrual"],
    warnings: { ar: "الجرعات الكبيرة جداً ممنوعة للحوامل. لا تتجاوز الجرعة الطبيعية.", en: "Very large doses are forbidden for pregnant women. Do not exceed normal dose." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "بضعة خيوط في كوب ماء ساخن أو حليب", en: "A few threads in a cup of hot water or milk" },
    preparation: { ar: "تُنقع الخيوط في ماء دافئ 15 دقيقة ثم تُشرب", en: "Threads steeped in warm water for 15 minutes then drunk" },
    activeCompounds: ["Crocin", "Safranal", "Picrocrocin", "Kaempferol"],
    pubchemCid: 5281233,
    harvestSeason: { ar: "الخريف (أكتوبر - نوفمبر)", en: "Autumn (October - November)" },
    region: { ar: "يُزرع في بعض مناطق الأردن، يُستورد أيضاً", en: "Cultivated in some Jordanian regions, also imported" }
  },
  {
    id: "dill",
    nameAr: "الشبت",
    nameEn: "Dill",
    scientificName: "Anethum graveolens",
    category: "digestive",
    image: require("../assets/images/herb_mint.png"),
    description: {
      ar: "نبتة عطرية حولية ذات أوراق خيطية ريشية وأزهار صفراء. تُستخدم أوراقها وبذورها في الطهي والطب الشعبي لعلاج اضطرابات الجهاز الهضمي.",
      en: "An annual aromatic plant with feathery threadlike leaves and yellow flowers. Its leaves and seeds used in cooking and folk medicine to treat digestive disorders."
    },
    uses: {
      ar: ["طارد للغازات ومضاد للمغص", "تحسين الهضم", "علاج الأرق", "تعزيز إدرار الحليب", "تهدئة الأعصاب"],
      en: ["Carminative and antispasmodic", "Improves digestion", "Treats insomnia", "Enhances milk production", "Calms nerves"]
    },
    medicalConditions: ["digestive", "gas", "sleep", "colic"],
    warnings: { ar: "آمن بالكميات الغذائية. قد يزيد من تخثر الدم.", en: "Safe in dietary amounts. May increase blood clotting." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من البذور في كوب ماء ساخن", en: "1 teaspoon of seeds in a cup of hot water" },
    preparation: { ar: "يُضاف طازجاً للطعام أو تُغلى بذوره", en: "Added fresh to food or seeds boiled" },
    activeCompounds: ["Carvone", "Limonene", "Dill apiole", "Flavonoids"],
    pubchemCid: 16724,
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "يُزرع في المناطق الزراعية الأردنية", en: "Cultivated in Jordanian agricultural areas" }
  },
  {
    id: "baylaurel",
    nameAr: "الغار",
    nameEn: "Bay Laurel",
    scientificName: "Laurus nobilis",
    category: "digestive",
    image: require("../assets/images/herb_rosemary.png"),
    description: {
      ar: "شجرة دائمة الخضرة معمرة ذات أوراق خضراء لامعة عطرة. من أقدم النباتات المستخدمة في المطبخ البحر متوسطي والأردني. لها خصائص هضمية ومضادة للالتهابات ممتازة.",
      en: "A perennial evergreen tree with fragrant shiny green leaves. One of the oldest plants used in Mediterranean and Jordanian cuisine. Has excellent digestive and anti-inflammatory properties."
    },
    uses: {
      ar: ["تحسين الهضم", "مضاد للالتهابات", "علاج آلام المفاصل", "تنشيط الدورة الدموية", "علاج التهابات الجهاز التنفسي"],
      en: ["Improves digestion", "Anti-inflammatory", "Treats joint pain", "Stimulates circulation", "Treats respiratory infections"]
    },
    medicalConditions: ["digestive", "joints", "respiratory"],
    warnings: { ar: "أوراق الغار الكاملة قد تسد مجرى الهواء إذا ابتلعت. استخدمها مجففة ومطحونة.", en: "Whole bay leaves may block the airway if swallowed. Use them dried and ground." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ورقة إلى ورقتين في الطبخ أو ملعقة مسحوق في كوب ماء", en: "1-2 leaves in cooking or 1 teaspoon powder in a cup of water" },
    preparation: { ar: "تُضاف الأوراق للطبخ أو يُستخدم الزيت طبياً", en: "Leaves added to cooking or oil used medicinally" },
    activeCompounds: ["1,8-Cineole", "Alpha-terpinyl acetate", "Linalool", "Eugenol"],
    pubchemCid: 6549,
    harvestSeason: { ar: "طوال العام", en: "Year-round" },
    region: { ar: "جبال شمال الأردن، عجلون، جرش", en: "Northern Jordan mountains, Ajloun, Jerash" }
  },
  {
    id: "carob",
    nameAr: "الخروب",
    nameEn: "Carob",
    scientificName: "Ceratonia siliqua",
    category: "digestive",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "شجرة دائمة الخضرة ذات قرون طويلة بنية اللون حلوة الطعم. منتشرة في المناطق الجبلية الأردنية. تُعدّ من أغنى النباتات بالألياف والمعادن.",
      en: "An evergreen tree with long brown sweet-tasting pods. Widespread in Jordanian mountain regions. Considered one of the richest plants in fiber and minerals."
    },
    uses: {
      ar: ["علاج الإسهال عند الأطفال", "مصدر طبيعي لسكر محلي", "خفض الكوليسترول", "تحسين صحة الجهاز الهضمي", "مضاد للأكسدة"],
      en: ["Treats diarrhea in children", "Natural sweetener source", "Lowers cholesterol", "Improves digestive health", "Antioxidant"]
    },
    medicalConditions: ["digestive", "diarrhea", "cholesterol"],
    warnings: { ar: "آمن جداً. مناسب للأطفال والكبار.", en: "Very safe. Suitable for children and adults." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "عدة قطع من القرون طازجة أو مجففة، أو ملعقتان من المسحوق", en: "Several pieces of pods fresh or dried, or 2 tablespoons of powder" },
    preparation: { ar: "تُؤكل القرون مباشرة أو تُطحن وتُحضَّر كمشروب", en: "Pods eaten directly or ground and prepared as a drink" },
    activeCompounds: ["Tannins", "Gallic acid", "Quercetin", "Dietary fiber"],
    harvestSeason: { ar: "الصيف والخريف (أغسطس - أكتوبر)", en: "Summer and Autumn (August - October)" },
    region: { ar: "جبال الأردن، شمال ووسط الأردن", en: "Jordanian mountains, north and central Jordan" }
  },
  {
    id: "pistacia",
    nameAr: "البطم",
    nameEn: "Palestinian Terebinth",
    scientificName: "Pistacia palaestina",
    category: "digestive",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "شجيرة متوسطة الحجم من عائلة الفستقية، تُعرف محلياً بالبطم. منتشرة في الأحراش الأردنية ولها استخدامات طبية وغذائية متعددة.",
      en: "A medium-sized shrub from the Pistacia family, locally known as Butm. Widespread in Jordanian woodlands with multiple medicinal and nutritional uses."
    },
    uses: {
      ar: ["علاج قرحة المعدة", "مضاد للبكتيريا", "علاج الإسهال", "دعم صحة الكبد", "مضاد للالتهابات"],
      en: ["Treats stomach ulcers", "Antibacterial", "Treats diarrhea", "Supports liver health", "Anti-inflammatory"]
    },
    medicalConditions: ["digestive", "stomach", "liver"],
    warnings: { ar: "آمن بالجرعات الطبيعية. استشر طبيبك عند الاستخدام المستمر.", en: "Safe at natural doses. Consult your doctor for continuous use." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من مسحوق اللب في كوب ماء ساخن", en: "1 teaspoon of pulp powder in a cup of hot water" },
    preparation: { ar: "تُجفف الثمار وتُطحن أو يُعصر عصيرها", en: "Fruits dried and ground or juice squeezed" },
    activeCompounds: ["Mastic acid", "Oleanolic acid", "Flavonoids", "Terpenes"],
    harvestSeason: { ar: "الخريف", en: "Autumn" },
    region: { ar: "الأحراش الأردنية، شمال ووسط الأردن", en: "Jordanian woodlands, north and central Jordan" }
  },
  {
    id: "lote",
    nameAr: "السدر (النبق)",
    nameEn: "Lote Tree (Christ's Thorn Jujube)",
    scientificName: "Ziziphus spina-christi",
    category: "general",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "شجرة مقدسة مذكورة في القرآن الكريم، تنمو في الأودية الأردنية الدافئة. تُعرف بثمارها الحلوة (النبق) وأوراقها المستخدمة للاستحمام والتنظيف.",
      en: "A sacred tree mentioned in the Holy Quran, growing in warm Jordanian valleys. Known for its sweet fruits (Nabq) and leaves used for bathing and cleansing."
    },
    uses: {
      ar: ["ترطيب وتنعيم الجلد والشعر", "علاج الجروح والحروق", "مضاد للالتهابات", "علاج الإسهال", "مصدر غذائي طبيعي"],
      en: ["Moisturizes and softens skin and hair", "Treats wounds and burns", "Anti-inflammatory", "Treats diarrhea", "Natural food source"]
    },
    medicalConditions: ["skin", "hair", "digestive", "wounds"],
    warnings: { ar: "آمن جداً. الثمار غذاء طبيعي ممتاز للأطفال والكبار.", en: "Very safe. Fruits are excellent natural food for children and adults." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "تُؤكل الثمار طازجة، الأوراق تُستخدم للاستحمام", en: "Fruits eaten fresh, leaves used for bathing" },
    preparation: { ar: "تُؤكل الثمار مباشرة، الأوراق تُطحن وتُستخدم للاستحمام", en: "Fruits eaten directly, leaves ground and used for bathing" },
    activeCompounds: ["Saponins", "Flavonoids", "Cyclopeptide alkaloids", "Tannins"],
    harvestSeason: { ar: "الخريف والشتاء", en: "Autumn and Winter" },
    region: { ar: "أودية الأردن الدافئة، وادي الأردن، العقبة", en: "Warm Jordanian valleys, Jordan Valley, Aqaba" }
  },
  {
    id: "borage",
    nameAr: "لسان الثور",
    nameEn: "Borage",
    scientificName: "Borago officinalis",
    category: "nerve",
    image: require("../assets/images/herb_lavender.png"),
    description: {
      ar: "نبتة عشبية جميلة ذات أزهار نجمية زرقاء. تُعرف بأوراقها المغطاة بالشعيرات وزيتها الغني بأحماض الأوميغا. تُستخدم تقليدياً لتحسين المزاج والاكتئاب.",
      en: "A beautiful herbaceous plant with blue star-shaped flowers. Known for its hair-covered leaves and oil rich in omega acids. Traditionally used to improve mood and depression."
    },
    uses: {
      ar: ["تحسين المزاج ومكافحة الاكتئاب", "مضاد للالتهابات", "دعم صحة الغدة الكظرية", "علاج التهابات الجهاز التنفسي", "ترطيب الجلد"],
      en: ["Improves mood and fights depression", "Anti-inflammatory", "Supports adrenal gland health", "Treats respiratory inflammation", "Skin moisturizer"]
    },
    medicalConditions: ["anxiety", "depression", "respiratory", "skin"],
    warnings: { ar: "لا تستخدم لفترات طويلة. قد يؤثر على الكبد. ممنوع للحوامل.", en: "Do not use for long periods. May affect the liver. Forbidden for pregnant women." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من الأوراق الجافة في كوب ماء ساخن", en: "1 teaspoon of dried leaves in a cup of hot water" },
    preparation: { ar: "تُنقع الأزهار والأوراق في الماء الساخن", en: "Flowers and leaves steeped in hot water" },
    activeCompounds: ["GLA (Gamma-linolenic acid)", "Pyrrolizidine alkaloids", "Rosmarinic acid", "Flavonoids"],
    pubchemCid: 3032524,
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "الأراضي الرطبة شمال الأردن", en: "Moist lands of Northern Jordan" }
  },
  {
    id: "caper",
    nameAr: "القبار (الكبر)",
    nameEn: "Caper",
    scientificName: "Capparis spinosa",
    category: "joints",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "شجيرة متسلقة شوكية ذات أزهار بيضاء جميلة وبراعم صغيرة. منتشرة على الجدران القديمة والصخور الأردنية. براعمها الصغيرة تُستخدم كبهار وغذاء وكدواء.",
      en: "A thorny climbing shrub with beautiful white flowers and small buds. Widespread on old walls and Jordanian rocks. Its small buds used as spice, food and medicine."
    },
    uses: {
      ar: ["علاج الروماتيزم وآلام المفاصل", "خفض الكوليسترول", "مضاد للأكسدة", "علاج أمراض الكبد", "تحسين الهضم"],
      en: ["Treats rheumatism and joint pain", "Lowers cholesterol", "Antioxidant", "Treats liver diseases", "Improves digestion"]
    },
    medicalConditions: ["joints", "cholesterol", "liver", "digestive"],
    warnings: { ar: "آمن كغذاء. الجرعات الطبية الكبيرة تحتاج إشرافاً.", en: "Safe as food. Large medicinal doses need supervision." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "تُؤكل براعمها كبهار طبيعي أو تُنقع في زيت الزيتون", en: "Buds eaten as natural spice or soaked in olive oil" },
    preparation: { ar: "تُملّح البراعم وتُحفظ في الخل أو زيت الزيتون", en: "Buds salted and preserved in vinegar or olive oil" },
    activeCompounds: ["Rutin", "Kaempferol", "Quercetin", "Glucosinolates"],
    pubchemCid: 5281702,
    harvestSeason: { ar: "الربيع والصيف (قبل تفتح الزهور)", en: "Spring and Summer (before flowers open)" },
    region: { ar: "الجدران القديمة والمناطق الصخرية في الأردن", en: "Old walls and rocky areas in Jordan" }
  },
  {
    id: "cypress",
    nameAr: "السرو",
    nameEn: "Mediterranean Cypress",
    scientificName: "Cupressus sempervirens",
    category: "respiratory",
    image: require("../assets/images/herb_rosemary.png"),
    description: {
      ar: "شجرة دائمة الخضرة أسطوانية الشكل تتميز بارتفاعها الشاهق. شائعة في المناطق الجبلية الأردنية. أكواز خشبها وأوراقها تُستخدم في الطب الشعبي.",
      en: "A tall cylindrical evergreen tree distinguished by its soaring height. Common in Jordanian mountain areas. Its woody cones and leaves used in folk medicine."
    },
    uses: {
      ar: ["علاج الكحة والسعال", "مضاد للعرق والمهدئ للأعصاب", "علاج الدوالي", "مضاد للبكتيريا", "علاج اضطرابات الدورة الشهرية"],
      en: ["Treats cough", "Anti-sweat and nerve sedative", "Treats varicose veins", "Antibacterial", "Treats menstrual disorders"]
    },
    medicalConditions: ["respiratory", "circulation", "menstrual"],
    warnings: { ar: "تجنب الاستخدام الداخلي للزيت غير المخفف. ممنوع للحوامل.", en: "Avoid internal use of undiluted oil. Forbidden for pregnant women." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "بضع قطرات من الزيت في الماء الساخن للاستنشاق", en: "A few drops of oil in hot water for inhalation" },
    preparation: { ar: "يُستخدم الزيت للاستنشاق أو تُغلى الأوراق", en: "Oil used for inhalation or leaves boiled" },
    activeCompounds: ["Alpha-pinene", "Delta-3-carene", "Limonene", "Cedrene"],
    harvestSeason: { ar: "طوال العام", en: "Year-round" },
    region: { ar: "المناطق الجبلية في شمال ووسط الأردن", en: "Mountain areas in northern and central Jordan" }
  },
  {
    id: "woundwort",
    nameAr: "عشبة الجرح (لحمة الجرح)",
    nameEn: "Woundwort",
    scientificName: "Stachys byzantina",
    category: "skin",
    image: require("../assets/images/herb_sage.png"),
    description: {
      ar: "نبتة ذات أوراق ناعمة مخملية فضية اللون تشبه القطيفة. تُعرف في الطب الشعبي الأردني بقدرتها الفائقة على تسريع التئام الجروح وإيقاف النزيف.",
      en: "A plant with soft velvety silver-colored leaves resembling velvet. Known in Jordanian folk medicine for its superior ability to accelerate wound healing and stop bleeding."
    },
    uses: {
      ar: ["تسريع التئام الجروح", "إيقاف النزيف", "مضاد للالتهابات الجلدية", "علاج الحروق", "مضاد للبكتيريا خارجياً"],
      en: ["Accelerates wound healing", "Stops bleeding", "Anti-skin inflammation", "Treats burns", "External antibacterial"]
    },
    medicalConditions: ["wounds", "burns", "skin"],
    warnings: { ar: "للاستخدام الخارجي بشكل رئيسي. الاستخدام الداخلي يحتاج إلى حذر.", en: "Mainly for external use. Internal use requires caution." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "تُطبق الأوراق الطازجة مباشرة على الجرح أو يُستخدم منقوعها", en: "Fresh leaves applied directly to wound or infusion used" },
    preparation: { ar: "تُهرس الأوراق الطازجة وتُطبق على الجرح أو تُغلى وتُستخدم للغسيل", en: "Fresh leaves mashed and applied to wound or boiled and used for washing" },
    activeCompounds: ["Iridoid glycosides", "Flavonoids", "Tannins", "Saponins"],
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "المناطق الجبلية والحجرية في الأردن", en: "Mountain and rocky areas in Jordan" }
  },
  {
    id: "oak",
    nameAr: "البلوط",
    nameEn: "Palestine Oak",
    scientificName: "Quercus calliprinos",
    category: "general",
    image: require("../assets/images/herb_artemisia.png"),
    description: {
      ar: "شجرة دائمة الخضرة تُعدّ من أشهر أشجار الأحراش الأردنية. ثمارها (البلوط) وقشرتها ولحاؤها كلها ذات استخدامات طبية، لا سيما للجهاز الهضمي والجلد.",
      en: "An evergreen tree considered one of the most famous trees in Jordanian forests. Its fruits (acorns), bark and rind all have medicinal uses, especially for the digestive system and skin."
    },
    uses: {
      ar: ["علاج الإسهال", "مقبض ومنشف للأغشية المخاطية", "علاج التهابات الجلد", "مضاد للبكتيريا", "علاج التهابات الحلق والفم"],
      en: ["Treats diarrhea", "Astringent for mucous membranes", "Treats skin inflammation", "Antibacterial", "Treats throat and mouth inflammation"]
    },
    medicalConditions: ["digestive", "skin", "throat"],
    warnings: { ar: "الكميات الكبيرة من العفص قد تكون ضارة بالكبد.", en: "Large amounts of tannins may be harmful to the liver." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من مسحوق اللحاء في كوب ماء ساخن", en: "1 teaspoon of bark powder in a cup of hot water" },
    preparation: { ar: "يُغلى لحاء الشجرة في الماء أو تُستخدم الثمار الجافة", en: "Tree bark boiled in water or dried fruits used" },
    activeCompounds: ["Tannins", "Gallic acid", "Ellagic acid", "Quercetin"],
    harvestSeason: { ar: "الخريف للثمار، اللحاء طوال العام", en: "Autumn for fruits, bark year-round" },
    region: { ar: "أحراش شمال ووسط الأردن، عجلون، الكرك", en: "Forests of northern and central Jordan, Ajloun, Karak" }
  },
  {
    id: "wolfberry",
    nameAr: "عنب الذيب",
    nameEn: "Mediterranean Boxthorn",
    scientificName: "Lycium europaeum",
    category: "general",
    image: require("../assets/images/herb_chamomile.png"),
    description: {
      ar: "شجيرة شوكية ذات ثمار صغيرة حمراء-برتقالية. منتشرة في المناطق الجافة والشبه جافة في الأردن. تُستخدم ثمارها وأوراقها في الطب الشعبي.",
      en: "A thorny shrub with small red-orange fruits. Widespread in arid and semi-arid regions of Jordan. Its fruits and leaves used in folk medicine."
    },
    uses: {
      ar: ["مضاد للأكسدة", "تعزيز المناعة", "دعم صحة العيون", "خفض الكوليسترول", "مضاد للالتهابات"],
      en: ["Antioxidant", "Immune boost", "Eye health support", "Lowers cholesterol", "Anti-inflammatory"]
    },
    medicalConditions: ["immune", "cholesterol", "vision"],
    warnings: { ar: "الثمار آمنة. الجذور والأوراق بكميات كبيرة قد تكون ضارة.", en: "Fruits are safe. Roots and leaves in large quantities may be harmful." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "حفنة صغيرة من الثمار الجافة يومياً", en: "A small handful of dried fruits daily" },
    preparation: { ar: "تُؤكل الثمار طازجة أو مجففة", en: "Fruits eaten fresh or dried" },
    activeCompounds: ["Zeaxanthin", "Betaine", "Polysaccharides", "Flavonoids"],
    harvestSeason: { ar: "الصيف والخريف", en: "Summer and Autumn" },
    region: { ar: "المناطق الجافة وشبه الجافة في الأردن", en: "Arid and semi-arid regions of Jordan" }
  },
];

export const getPlantById = (id: string): Plant | undefined =>
  PLANTS.find((p) => p.id === id);

export const getPlantsByCategory = (category: PlantCategory): Plant[] =>
  PLANTS.filter((p) => p.category === category);

export const searchPlants = (query: string, lang: "ar" | "en"): Plant[] => {
  const q = query.toLowerCase();
  return PLANTS.filter(
    (p) =>
      p.nameAr.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.scientificName.toLowerCase().includes(q) ||
      p.description[lang].toLowerCase().includes(q)
  );
};

export const CATEGORIES = [
  { id: "digestive" as PlantCategory, nameAr: "الجهاز الهضمي", nameEn: "Digestive", icon: "activity" },
  { id: "respiratory" as PlantCategory, nameAr: "الجهاز التنفسي", nameEn: "Respiratory", icon: "wind" },
  { id: "immune" as PlantCategory, nameAr: "المناعة", nameEn: "Immune", icon: "shield" },
  { id: "skin" as PlantCategory, nameAr: "الجلد", nameEn: "Skin", icon: "droplet" },
  { id: "nerve" as PlantCategory, nameAr: "الأعصاب", nameEn: "Nerve", icon: "zap" },
  { id: "cardiovascular" as PlantCategory, nameAr: "القلب", nameEn: "Cardiovascular", icon: "heart" },
  { id: "hormonal" as PlantCategory, nameAr: "الهرمونات", nameEn: "Hormonal", icon: "sun" },
  { id: "joints" as PlantCategory, nameAr: "المفاصل", nameEn: "Joints", icon: "anchor" },
  { id: "general" as PlantCategory, nameAr: "عام", nameEn: "General", icon: "star" },
];
