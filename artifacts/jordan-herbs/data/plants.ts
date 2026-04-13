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
    contraindications: {
      pregnant: true,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: true,
      breastfeeding: true
    },
    dosage: {
      ar: "ملعقة صغيرة مجففة في كوب ماء مغلي، مرة إلى مرتين يومياً",
      en: "1 teaspoon dried in a cup of boiling water, once to twice daily"
    },
    preparation: {
      ar: "تُنقع في الماء الساخن 10 دقائق ثم تُصفى وتُشرب",
      en: "Steep in hot water for 10 minutes, strain and drink"
    },
    activeCompounds: ["Artemisinin", "Camphor", "Thujone", "Absinthin"],
    pubchemCid: 68827,
    harvestSeason: {
      ar: "الربيع والصيف (مارس - يوليو)",
      en: "Spring and Summer (March - July)"
    },
    region: {
      ar: "المرتفعات الأردنية، وادي الأردن، البادية",
      en: "Jordanian highlands, Jordan Valley, Badia"
    }
  },
  {
    id: "thyme",
    nameAr: "الزعتر البلدي",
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
    warnings: {
      ar: "آمن بالجرعات العادية. الجرعات الكبيرة قد تسبب اضطراباً في المعدة.",
      en: "Safe at normal doses. Large doses may cause stomach upset."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة صغيرة في كوب ماء ساخن، ثلاث مرات يومياً",
      en: "1 teaspoon in a cup of hot water, three times daily"
    },
    preparation: {
      ar: "يُغلى مع الماء أو يُنقع، يمكن إضافة العسل",
      en: "Boil with water or steep, honey can be added"
    },
    activeCompounds: ["Thymol", "Carvacrol", "Rosmarinic acid", "Flavonoids"],
    pubchemCid: 6989,
    harvestSeason: {
      ar: "الربيع (مارس - مايو)",
      en: "Spring (March - May)"
    },
    region: {
      ar: "شمال الأردن، جبال عجلون، السلط",
      en: "Northern Jordan, Ajloun Mountains, Salt"
    }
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
    warnings: {
      ar: "قد يسبب حساسية لمن يعانون من حساسية نباتات الأسترية. احرص على الجرعة المناسبة.",
      en: "May cause allergic reactions in those sensitive to Asteraceae plants. Be careful with appropriate dosage."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة إلى ملعقتين كبيرتين في كوب ماء ساخن، قبل النوم",
      en: "1-2 tablespoons in a cup of hot water, before sleep"
    },
    preparation: {
      ar: "تُنقع الزهور الجافة 5-10 دقائق في ماء ساخن",
      en: "Steep dried flowers 5-10 minutes in hot water"
    },
    activeCompounds: ["Apigenin", "Alpha-bisabolol", "Chamazulene", "Quercetin"],
    pubchemCid: 5280443,
    harvestSeason: {
      ar: "الربيع (أبريل - يونيو)",
      en: "Spring (April - June)"
    },
    region: {
      ar: "المناطق الزراعية، شمال الأردن",
      en: "Agricultural areas, Northern Jordan"
    }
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
    warnings: {
      ar: "ممنوع للحوامل والمرضعات. لا تُؤخذ بجرعات كبيرة لفترات طويلة.",
      en: "Forbidden for pregnant and breastfeeding women. Do not take in large doses for long periods."
    },
    toxicity: "mild",
    contraindications: {
      pregnant: true,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: true
    },
    dosage: {
      ar: "ملعقة صغيرة في كوب ماء ساخن، مرتين يومياً كحد أقصى",
      en: "1 teaspoon in a cup of hot water, maximum twice daily"
    },
    preparation: {
      ar: "تُنقع في ماء مغلي 10 دقائق، تُشرب دافئة",
      en: "Steep in boiling water for 10 minutes, drink warm"
    },
    activeCompounds: ["Rosmarinic acid", "Carnosic acid", "Ursolic acid", "Thujone"],
    pubchemCid: 5281792,
    harvestSeason: {
      ar: "الربيع والصيف",
      en: "Spring and Summer"
    },
    region: {
      ar: "جبال شمال الأردن، البتراء، جرش",
      en: "Northern Jordan mountains, Petra, Jerash"
    }
  },
  {
    id: "rosemary",
    nameAr: "إكليل الجبل",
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
    warnings: {
      ar: "تجنب الجرعات العالية لمرضى ارتفاع ضغط الدم. قد يتداخل مع مضادات التخثر.",
      en: "Avoid high doses for hypertension patients. May interact with anticoagulants."
    },
    toxicity: "mild",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: true,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة صغيرة في كوب ماء ساخن، مرة إلى مرتين يومياً",
      en: "1 teaspoon in a cup of hot water, 1-2 times daily"
    },
    preparation: {
      ar: "يُغلى في الماء أو يُستخدم زيتاً للتدليك",
      en: "Boil in water or use as massage oil"
    },
    activeCompounds: ["Rosmarinic acid", "Carnosol", "Ursolic acid", "1,8-Cineole"],
    pubchemCid: 5281792,
    harvestSeason: {
      ar: "طوال العام، الأفضل في الربيع",
      en: "Year-round, best in Spring"
    },
    region: {
      ar: "الشمال الغربي للأردن، عجلون، جرش",
      en: "Northwestern Jordan, Ajloun, Jerash"
    }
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
    warnings: {
      ar: "آمن جداً. الجرعات الكبيرة جداً قد تسبب تهيجاً في المعدة.",
      en: "Very safe. Very large doses may cause stomach irritation."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "حفنة صغيرة طازجة أو مجففة في كوب ماء ساخن",
      en: "A small handful fresh or dried in a cup of hot water"
    },
    preparation: {
      ar: "يُنقع طازجاً أو مجففاً في الماء الساخن",
      en: "Steep fresh or dried in hot water"
    },
    activeCompounds: ["Menthol", "Menthone", "Flavonoids", "Rosmarinic acid"],
    pubchemCid: 89490,
    harvestSeason: {
      ar: "الربيع والصيف",
      en: "Spring and Summer"
    },
    region: {
      ar: "أودية الأردن، بالقرب من مصادر المياه",
      en: "Jordanian valleys, near water sources"
    }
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
    warnings: {
      ar: "تزيد من سيولة الدم. احذر مع مضادات التخثر. لا تتناولي جرعات كبيرة أثناء الحمل.",
      en: "Increases blood fluidity. Be careful with anticoagulants. Do not take large doses during pregnancy."
    },
    toxicity: "mild",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة صغيرة يومياً من الزيت أو البذور المطحونة",
      en: "1 teaspoon daily of oil or ground seeds"
    },
    preparation: {
      ar: "تُؤكل البذور أو يُضاف الزيت إلى الطعام أو يُشرب مباشرة",
      en: "Seeds are eaten or oil is added to food or drunk directly"
    },
    activeCompounds: ["Thymoquinone", "Carvacrol", "Thymol", "Nigellone"],
    pubchemCid: 10297,
    harvestSeason: {
      ar: "الصيف والخريف",
      en: "Summer and Autumn"
    },
    region: {
      ar: "تُزرع في جميع أنحاء الأردن",
      en: "Cultivated throughout Jordan"
    }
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
    warnings: {
      ar: "الاستخدام الخارجي آمن. الاستخدام الداخلي بكميات كبيرة قد يسبب اضطراباً في الأمعاء.",
      en: "External use is safe. Internal use in large quantities may cause bowel disturbances."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "يُستخدم الجل خارجياً حسب الحاجة",
      en: "Gel is used externally as needed"
    },
    preparation: {
      ar: "تُقطع الورقة ويُستخرج الجل ويُطبق مباشرة على المنطقة المصابة",
      en: "Cut the leaf, extract the gel and apply directly to the affected area"
    },
    activeCompounds: ["Acemannan", "Aloin", "Emodin", "Polysaccharides"],
    pubchemCid: 91478,
    harvestSeason: {
      ar: "طوال العام",
      en: "Year-round"
    },
    region: {
      ar: "المناطق الجافة الأردنية، العقبة، وادي عربة",
      en: "Jordanian arid regions, Aqaba, Wadi Araba"
    }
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
    warnings: {
      ar: "آمن بشكل عام. قد يسبب حساسية جلدية عند بعض الأشخاص.",
      en: "Generally safe. May cause skin sensitivity in some people."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة صغيرة من الزهور الجافة في كوب ماء ساخن",
      en: "1 teaspoon of dried flowers in a cup of hot water"
    },
    preparation: {
      ar: "تُنقع الزهور في الماء الساخن أو تُستخدم كزيت عطري",
      en: "Steep flowers in hot water or use as essential oil"
    },
    activeCompounds: ["Linalool", "Linalyl acetate", "Camphor", "1,8-Cineole"],
    pubchemCid: 6549,
    harvestSeason: {
      ar: "الربيع والصيف المبكر",
      en: "Spring and early Summer"
    },
    region: {
      ar: "المناطق الجبلية شمال وجنوب الأردن",
      en: "Mountainous regions of northern and southern Jordan"
    }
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
    warnings: {
      ar: "لا تناسب الحوامل لأنها تنشط الرحم. تتفاعل مع أدوية السكري.",
      en: "Not suitable for pregnant women as it stimulates the uterus. Interacts with diabetes medications."
    },
    toxicity: "mild",
    contraindications: {
      pregnant: true,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة صغيرة من البذور المطحونة يومياً مع الماء",
      en: "1 teaspoon of ground seeds daily with water"
    },
    preparation: {
      ar: "تُطحن البذور وتُؤخذ مع الماء أو تُنقع طوال الليل",
      en: "Grind seeds and take with water or soak overnight"
    },
    activeCompounds: ["Diosgenin", "Trigonelline", "4-Hydroxyisoleucine", "Galactomannan"],
    pubchemCid: 9920,
    harvestSeason: {
      ar: "الخريف",
      en: "Autumn"
    },
    region: {
      ar: "المناطق الزراعية الأردنية، وادي الأردن",
      en: "Jordanian agricultural areas, Jordan Valley"
    }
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
    warnings: {
      ar: "مدر قوي للبول. احذر مع مشاكل الكلى الشديدة.",
      en: "Strong diuretic. Be careful with severe kidney problems."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: true,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة كبيرة من الأوراق الجافة في كوب ماء ساخن",
      en: "1 tablespoon of dried leaves in a cup of hot water"
    },
    preparation: {
      ar: "تُنقع أوراق أو جذور الهندباء في الماء الساخن",
      en: "Steep dandelion leaves or roots in hot water"
    },
    activeCompounds: ["Taraxacin", "Taraxacerin", "Inulin", "Flavonoids"],
    pubchemCid: 65060,
    harvestSeason: {
      ar: "الربيع والخريف",
      en: "Spring and Autumn"
    },
    region: {
      ar: "المروج والحقول الأردنية، شمال الأردن",
      en: "Jordanian meadows and fields, Northern Jordan"
    }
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
    warnings: {
      ar: "يُسبب تهيجاً جلدياً عند اللمس. استخدم القفازات عند التجميع.",
      en: "Causes skin irritation on contact. Use gloves when collecting."
    },
    toxicity: "mild",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة كبيرة من الأوراق المجففة في كوب ماء ساخن",
      en: "1 tablespoon of dried leaves in a cup of hot water"
    },
    preparation: {
      ar: "تُسلق الأوراق الطازجة أو تُجفف وتُنقع",
      en: "Boil fresh leaves or dry and steep"
    },
    activeCompounds: ["Histamine", "Serotonin", "Formic acid", "Lectins", "Flavonoids"],
    pubchemCid: 5281690,
    harvestSeason: {
      ar: "الربيع",
      en: "Spring"
    },
    region: {
      ar: "الأودية الرطبة شمال الأردن",
      en: "Moist valleys of Northern Jordan"
    }
  },
  {
    id: "thymuscapitatus",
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
    warnings: {
      ar: "قوي جداً على المعدة الفارغة. خذه بعد الأكل.",
      en: "Very strong on an empty stomach. Take after eating."
    },
    toxicity: "mild",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "نصف ملعقة صغيرة في كوب ماء ساخن بعد الأكل",
      en: "Half teaspoon in a cup of hot water after eating"
    },
    preparation: {
      ar: "يُغلى مع الماء بعد الوجبة",
      en: "Boil with water after the meal"
    },
    activeCompounds: ["Carvacrol", "Thymol", "p-Cymene"],
    pubchemCid: 6989,
    harvestSeason: {
      ar: "الربيع",
      en: "Spring"
    },
    region: {
      ar: "جبال البتراء، الطفيلة، الكرك",
      en: "Petra mountains, Tafilah, Karak"
    }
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
    warnings: {
      ar: "آمن بالجرعات الغذائية الطبيعية.",
      en: "Safe at normal food doses."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "يُضاف للطعام أو يُنقع في الماء الساخن",
      en: "Added to food or steeped in hot water"
    },
    preparation: {
      ar: "طازجاً في السلطات أو مغلياً كشاي",
      en: "Fresh in salads or boiled as tea"
    },
    activeCompounds: ["Eugenol", "Linalool", "Rosmarinic acid", "Flavonoids"],
    pubchemCid: 2723661,
    harvestSeason: {
      ar: "الصيف",
      en: "Summer"
    },
    region: {
      ar: "يُزرع في جميع أنحاء الأردن",
      en: "Cultivated throughout Jordan"
    }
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
    warnings: {
      ar: "نبتة نادرة ومحمية. يُمنع قطعها أو اقتلاعها. يجب الحفاظ عليها.",
      en: "Rare and protected plant. Cutting or uprooting is prohibited. Must be preserved."
    },
    toxicity: "safe",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: false,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "لا يُوصى باستخدامها طبياً",
      en: "Not recommended for medicinal use"
    },
    preparation: {
      ar: "لا تُستخدم طبياً - نبتة محمية",
      en: "Not used medicinally - protected plant"
    },
    activeCompounds: ["Isoflavones", "Iridoids"],
    harvestSeason: {
      ar: "الربيع (محمية - لا تُجمع)",
      en: "Spring (protected - do not collect)"
    },
    region: {
      ar: "شمال ووسط الأردن",
      en: "Northern and central Jordan"
    }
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
    warnings: {
      ar: "يتعارض بشكل قوي مع أدوية القلب. استشر طبيبك قبل الاستخدام.",
      en: "Strongly interacts with heart medications. Consult your doctor before use."
    },
    toxicity: "moderate",
    contraindications: {
      pregnant: false,
      diabetes: false,
      hypertension: false,
      kidneyDisease: false,
      heartDisease: true,
      children: false,
      breastfeeding: false
    },
    dosage: {
      ar: "ملعقة صغيرة من الثمار الجافة في كوب ماء",
      en: "1 teaspoon of dried berries in a cup of water"
    },
    preparation: {
      ar: "تُغلى الثمار في الماء لـ 15 دقيقة",
      en: "Boil the berries in water for 15 minutes"
    },
    activeCompounds: ["Vitexin", "Hyperoside", "Oligomeric proanthocyanidins"],
    pubchemCid: 5282215,
    harvestSeason: {
      ar: "الخريف (سبتمبر - نوفمبر)",
      en: "Autumn (September - November)"
    },
    region: {
      ar: "جبال عجلون، شمال الأردن",
      en: "Ajloun mountains, Northern Jordan"
    }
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
