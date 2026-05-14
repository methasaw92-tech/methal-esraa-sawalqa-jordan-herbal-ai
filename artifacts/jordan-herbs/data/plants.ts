export interface Plant {
  id: string;
  nameAr: string;
  nameEn: string;
  scientificName: string;
  otherNames?: { ar: string[]; en: string[] };
  family?: { ar: string; en: string };
  category: PlantCategory;
  image: any;
  description: { ar: string; en: string };
  uses: { ar: string[]; en: string[] };
  medicalConditions: string[];
  physicalCharacteristics?: {
    shape: { ar: string; en: string };
    smell: { ar: string; en: string };
    taste: { ar: string; en: string };
  };
  internalUse?: { ar: string; en: string };
  externalUse?: { ar: string; en: string };
  warnings: { ar: string; en: string };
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
  dosage: { ar: string; en: string };
  preparation: { ar: string; en: string };
  activeCompounds: string[];
  pubchemCid?: number;
  chemspiderId?: number;
  harvestSeason: { ar: string; en: string };
  region: { ar: string; en: string };
  isProtected?: boolean;
  isToxic?: boolean;
}

export type ToxicityLevel = "safe" | "mild" | "moderate" | "high" | "toxic";
export type PlantCategory =
  | "digestive"
  | "respiratory"
  | "immune"
  | "skin"
  | "nerve"
  | "cardiovascular"
  | "hormonal"
  | "joints"
  | "kidney"
  | "liver"
  | "women"
  | "hair"
  | "blood"
  | "general";

const IMG = {
  artemisia: require("../assets/images/herb_artemisia.png"),
  thyme: require("../assets/images/herb_thyme.png"),
  chamomile: require("../assets/images/herb_chamomile.png"),
  sage: require("../assets/images/herb_sage.png"),
  rosemary: require("../assets/images/herb_rosemary.png"),
  mint: require("../assets/images/herb_mint.png"),
  nigella: require("../assets/images/herb_nigella.png"),
  aloe: require("../assets/images/herb_sage.png"),
  lavender: require("../assets/images/herb_lavender.png"),
  yarrow: require("../assets/images/herb_yarrow.jpg"),
  germander: require("../assets/images/herb_germander.jpg"),
  fennel: require("../assets/images/herb_fennel.jpg"),
  anise: require("../assets/images/herb_anise.png"),
  parietaria: require("../assets/images/herb_paronychia.jpg"),
  nettle: require("../assets/images/herb_nettle.jpg"),
  sisymbrium: require("../assets/images/herb_sisymbrium.jpg"),
  biarum: require("../assets/images/herb_knotgrass.jpg"),
  plantain: require("../assets/images/herb_plantain.jpg"),
  blackiris: require("../assets/images/herb_blackiris.jpg"),
  harmal: require("../assets/images/herb_harmal.jpg"),
  sidr: require("../assets/images/herb_sidr.jpg"),
  laurel: require("../assets/images/herb_laurel.jpg"),
  crataegus: require("../assets/images/herb_crataegus.jpg"),
  hibiscus: require("../assets/images/herb_hibiscus.jpg"),
  colocynth: require("../assets/images/herb_colocynth.jpg"),
  borage: require("../assets/images/herb_borage.jpg"),
  juniper: require("../assets/images/herb_juniper.jpg"),
  sarcopoterium: require("../assets/images/herb_sarcopoterium.jpg"),
  paronychia: require("../assets/images/herb_paronychia_real.jpg"),
  milkthistle: require("../assets/images/herb_scolymus.jpg"),
  oleander: require("../assets/images/herb_oleander.jpg"),
  vitex: require("../assets/images/herb_vitex.jpg"),
  cyclamen: require("../assets/images/herb_cyclamen.jpg"),
  alpinia: require("../assets/images/herb_alpinia.jpg"),
  equisetum: require("../assets/images/herb_equisetum.jpg"),
  melissa: require("../assets/images/herb_melissa.jpg"),
  poppy: require("../assets/images/herb_poppy.jpg"),
  adiantum: require("../assets/images/herb_adiantum.jpg"),
  scolymus: require("../assets/images/herb_marrubium.jpg"),
  pricklypear: require("../assets/images/herb_pricklypear.jpg"),
  purslane: require("../assets/images/herb_purslane.jpg"),
  hyssop: require("../assets/images/herb_hyssop.jpg"),
  comfrey: require("../assets/images/herb_comfrey.jpg"),
  mustard: require("../assets/images/herb_mustard.jpg"),
  centaurium: require("../assets/images/herb_centaurium.jpg"),
  fenugreek: require("../assets/images/herb_fenugreek.jpg"),
};

export const PLANTS: Plant[] = [
  {
    id: "sage",
    nameAr: "الميرمية",
    nameEn: "Sage",
    scientificName: "Salvia officinalis / Salvia fruticosa",
    otherNames: { ar: ["مريمية", "مرامية", "ناعمة", "السالمية"], en: ["Sage", "Greek sage"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "digestive",
    image: IMG.sage,
    description: {
      ar: "نبتة عطرية شجيرية معمرة من الفصيلة الشفوية، تنمو في المرتفعات الجبلية الأردنية، تمتاز بأوراقها الفضية الخضراء ورائحتها المميزة. تُعتبر من أقدم النباتات الطبية في الأردن.",
      en: "An aromatic perennial shrub from the Lamiaceae family, growing in Jordanian mountain highlands. Known for its silvery-green leaves and distinctive aroma. One of Jordan's oldest medicinal plants."
    },
    uses: {
      ar: ["تهدئة المغص وعلاج الانتفاخ", "علاج التهاب الحلق واللوزتين", "تنظيم الدورة الشهرية", "تخفيف التعرق الزائد", "تنشيط الذاكرة والتركيز", "خفض السكر في الدم"],
      en: ["Soothes colic and bloating", "Treats sore throat and tonsillitis", "Regulates menstruation", "Reduces excessive sweating", "Boosts memory and focus", "Lowers blood sugar"]
    },
    medicalConditions: ["digestive", "throat", "memory", "menopause", "diabetes"],
    physicalCharacteristics: {
      shape: { ar: "أوراق رمادية فضية مغطاة بزغب ناعم، حافتها مسننة قليلاً", en: "Gray-silver leaves covered in soft fuzz, slightly serrated edges" },
      smell: { ar: "عطرية كافورية قوية ومنعشة", en: "Strong camphor-like and refreshing aroma" },
      taste: { ar: "مرّ قليلاً مع لمحة قابضة", en: "Slightly bitter with an astringent note" }
    },
    internalUse: {
      ar: "تُنقع ملعقة صغيرة من الأوراق المجففة في كوب ماء مغلي لمدة 10 دقائق، تُصفى وتُشرب دافئة بعد الوجبات. يمكن إضافة العسل لتحسين الطعم.",
      en: "Steep 1 tsp dried leaves in a cup of boiling water for 10 minutes; strain and drink warm after meals. Add honey to improve taste."
    },
    externalUse: {
      ar: "يُستخدم المنقوع المركز كغرغرة لعلاج التهاب اللثة والحلق، ويُمسح به الإبط لتقليل التعرق.",
      en: "Concentrated infusion used as gargle for gum and throat inflammation; applied to underarms to reduce sweating."
    },
    warnings: {
      ar: "ممنوع للحوامل والمرضعات (يقلل إدرار الحليب). لا يُؤخذ بجرعات كبيرة لفترات طويلة لاحتوائه على الثوجون. يُمنع لمرضى الصرع.",
      en: "Forbidden for pregnant and breastfeeding women (reduces milk supply). Avoid large doses long-term due to thujone content. Contraindicated for epilepsy patients."
    },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "1-2 جرام مجففة في كوب ماء، مرتين يومياً كحد أقصى", en: "1-2g dried in a cup of water, max twice daily" },
    preparation: { ar: "نقع الأوراق في الماء المغلي لمدة 10 دقائق", en: "Steep leaves in boiling water for 10 minutes" },
    activeCompounds: ["Rosmarinic acid", "Carnosic acid", "Ursolic acid", "Thujone", "1,8-Cineole"],
    pubchemCid: 5281792,
    harvestSeason: { ar: "الربيع والصيف (نيسان - تموز)", en: "Spring and Summer (April - July)" },
    region: { ar: "جبال شمال الأردن، جرش، عجلون، البتراء", en: "Northern Jordan mountains, Jerash, Ajloun, Petra" }
  },
  {
    id: "thyme",
    nameAr: "الزعتر البري",
    nameEn: "Wild Thyme",
    scientificName: "Thymbra spicata / Thymus capitatus",
    otherNames: { ar: ["زعتر فارسي", "زعيتر", "السعتر"], en: ["Wild thyme", "Conehead thyme"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "respiratory",
    image: IMG.thyme,
    description: {
      ar: "أشهر النباتات الطبية والغذائية في الأردن. شجيرة قصيرة معمرة تنمو برياً في الجبال، يُجمع منها 'الزعتر البلدي' الذي يُخلط بالسمسم وزيت الزيتون لصنع المنقوشة الأردنية الشهيرة.",
      en: "Jordan's most famous medicinal and culinary plant. A short perennial shrub growing wild in the mountains; harvested for 'baladi za'atar' mixed with sesame and olive oil for the famous Jordanian manaqish."
    },
    uses: {
      ar: ["مضاد حيوي طبيعي قوي", "علاج السعال والتهاب الشعب الهوائية", "طارد للبلغم", "علاج التهابات الفم واللثة", "تقوية المناعة", "علاج عسر الهضم"],
      en: ["Powerful natural antibiotic", "Treats cough and bronchitis", "Expectorant", "Treats mouth and gum infections", "Boosts immunity", "Treats indigestion"]
    },
    medicalConditions: ["respiratory", "cough", "bronchitis", "immune", "infection"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة قصيرة بسيقان خشبية، أوراق صغيرة بيضاوية خضراء داكنة، أزهار وردية أو بنفسجية صغيرة", en: "Short woody-stemmed shrub with small dark-green oval leaves and tiny pink/purple flowers" },
      smell: { ar: "عطرية نفاذة قوية مميزة (رائحة الزعتر الكلاسيكية)", en: "Strong distinctive aromatic (classic thyme scent)" },
      taste: { ar: "حار حريف وعطري", en: "Pungent, peppery and aromatic" }
    },
    internalUse: {
      ar: "ملعقة صغيرة في كوب ماء مغلي لمدة 5-10 دقائق مع العسل، 2-3 مرات يومياً للسعال.",
      en: "1 tsp in boiling water for 5-10 minutes with honey, 2-3 times daily for cough."
    },
    externalUse: {
      ar: "غرغرة بمنقوع الزعتر لعلاج التهاب الحلق والفطريات الفموية. يُستخدم زيت الزعتر مخففاً للتدليك.",
      en: "Gargle with thyme infusion for sore throat and oral fungus. Diluted thyme oil for massage."
    },
    warnings: { ar: "آمن جداً بالجرعات العادية. زيت الزعتر المركز قد يهيج البشرة. تجنبه بكميات علاجية كبيرة للحوامل.", en: "Very safe at normal doses. Concentrated thyme oil may irritate skin. Avoid large therapeutic doses during pregnancy." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء، 2-3 مرات يومياً", en: "1 tsp per cup of water, 2-3 times daily" },
    preparation: { ar: "ينقع أو يُغلى لفترة قصيرة، يحلى بالعسل", en: "Steep or briefly boil, sweeten with honey" },
    activeCompounds: ["Thymol", "Carvacrol", "Rosmarinic acid", "p-Cymene", "Flavonoids"],
    pubchemCid: 6989,
    harvestSeason: { ar: "الربيع وبداية الصيف (آذار - حزيران)", en: "Spring and early Summer (March - June)" },
    region: { ar: "جبال شمال الأردن، عجلون، جرش، السلط، الكرك", en: "Northern Jordan mountains, Ajloun, Jerash, Salt, Karak" }
  },
  {
    id: "artemisia",
    nameAr: "الشيح",
    nameEn: "White Wormwood",
    scientificName: "Artemisia herba-alba",
    otherNames: { ar: ["الشيح البلدي", "شيح البادية", "العفصة"], en: ["White wormwood", "Desert wormwood"] },
    family: { ar: "الفصيلة المركبة (Asteraceae)", en: "Asteraceae" },
    category: "digestive",
    image: IMG.artemisia,
    description: {
      ar: "نبتة عطرية برية تنمو على المرتفعات الأردنية والبادية، لها رائحة قوية مميزة وأوراق فضية اللون. تُستخدم منذ آلاف السنين في الطب الشعبي العربي ولها مكانة خاصة في تراث البادية.",
      en: "A wild aromatic plant of Jordanian highlands and desert with a distinctive strong aroma and silvery leaves. Used for thousands of years in Arab folk medicine with a special place in Bedouin heritage."
    },
    uses: {
      ar: ["علاج اضطرابات الجهاز الهضمي والمغص", "طرد الديدان والطفيليات المعوية", "خفض الحرارة وعلاج الحمى", "تنظيم الدورة الشهرية", "علاج السكري"],
      en: ["Treats digestive disorders and colic", "Expels worms and intestinal parasites", "Reduces fever", "Regulates menstrual cycle", "Treats diabetes"]
    },
    medicalConditions: ["digestive", "fever", "parasites", "menstrual", "diabetes"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة صغيرة فضية اللون بأوراق ريشية دقيقة وأزهار صفراء صغيرة", en: "Small silver shrub with fine feathery leaves and tiny yellow flowers" },
      smell: { ar: "عطرية كافورية قوية ونفاذة جداً", en: "Strong, pungent camphor-like aroma" },
      taste: { ar: "مرّ جداً ولاذع", en: "Very bitter and sharp" }
    },
    internalUse: {
      ar: "ملعقة صغيرة في كوب ماء مغلي لمدة 10 دقائق، يُشرب نصف كوب مرتين يومياً (لا تتجاوز 4 أسابيع متواصلة).",
      en: "1 tsp in boiling water for 10 minutes; drink half cup twice daily (max 4 weeks straight)."
    },
    externalUse: {
      ar: "كمادات دافئة على البطن للمغص. يُستخدم رماد الشيح مع زيت الزيتون لعلاج الثعلبة.",
      en: "Warm compresses on abdomen for colic. Wormwood ash mixed with olive oil for alopecia."
    },
    warnings: { ar: "لا يُستخدم لأكثر من 4 أسابيع متواصلة. ممنوع للحوامل (يحفز الإجهاض). لا يُعطى للأطفال دون 6 سنوات.", en: "Do not use for more than 4 consecutive weeks. Forbidden for pregnant women (induces abortion). Not for children under 6." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة في كوب ماء، مرة إلى مرتين يومياً", en: "1 tsp per cup, 1-2 times daily" },
    preparation: { ar: "نقع 10 دقائق في ماء ساخن", en: "Steep 10 minutes in hot water" },
    activeCompounds: ["Artemisinin", "Camphor", "Thujone", "Absinthin", "Cineole"],
    pubchemCid: 68827,
    harvestSeason: { ar: "الربيع والصيف (آذار - تموز)", en: "Spring and Summer (March - July)" },
    region: { ar: "المرتفعات الأردنية، البادية، وادي الأردن", en: "Jordanian highlands, Badia, Jordan Valley" }
  },
  {
    id: "yarrow",
    nameAr: "القيصوم",
    nameEn: "Yarrow",
    scientificName: "Achillea fragrantissima / Achillea millefolium",
    otherNames: { ar: ["حزنبل", "أخيلية", "شاي الجبل", "مسك القرية"], en: ["Yarrow", "Milfoil"] },
    family: { ar: "الفصيلة المركبة (Asteraceae)", en: "Asteraceae" },
    category: "digestive",
    image: IMG.yarrow,
    description: {
      ar: "نبات عشبي معمر يصمد في البيئات الجافة والتربة الصخرية، له مكانة خاصة في الطب العربي القديم والحديث في الأردن. يحتوي على مادة الأزولين القوية المضادة للالتهابات.",
      en: "A perennial herb resilient in dry environments and rocky soils, with a special place in Jordanian traditional and modern medicine. Contains powerful anti-inflammatory azulene."
    },
    uses: {
      ar: ["علاج المغص الشديد وطرد الغازات", "خفض الحرارة وعلاج الزكام والإنفلونزا", "وقف نزيف الجروح", "تنظيم الدورة الشهرية", "مضاد للروماتيزم والتهاب المفاصل"],
      en: ["Treats severe colic and expels gas", "Reduces fever, treats cold and flu", "Stops wound bleeding", "Regulates menstruation", "Anti-rheumatic and joint anti-inflammatory"]
    },
    medicalConditions: ["digestive", "fever", "menstrual", "joints", "wounds"],
    physicalCharacteristics: {
      shape: { ar: "سيقان قائمة مغطاة بشعيرات دقيقة، أوراق صغيرة متراصة، أزهار صفراء أو بيضاء", en: "Erect stems with fine hairs, small clustered leaves, yellow or white flowers" },
      smell: { ar: "عطرية قوية تشبه مزيج الكافور والميرمية", en: "Strong aroma like camphor and sage mix" },
      taste: { ar: "مرّ وقابض", en: "Bitter and astringent" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من الأزهار والأوراق المجففة في كوب ماء مغلي 10 دقائق، تحلى بالعسل وتشرب دافئة للمغص.",
      en: "1 tsp dried flowers and leaves in boiling water for 10 minutes, sweetened with honey, drunk warm for colic."
    },
    externalUse: {
      ar: "حمامات موضعية بمنقوع القيصوم لعلاج البواسير. غسول للجروح. زيت القيصوم لتدليك العضلات.",
      en: "Sitz baths with yarrow infusion for hemorrhoids. Wound wash. Yarrow oil for muscle massage."
    },
    warnings: { ar: "ممنوع للحوامل (يسبب انقباضات الرحم). يجب الحذر لمن لديه حساسية من الفصيلة المركبة (الأقحوان والبابونج).", en: "Forbidden for pregnant women (causes uterine contractions). Caution for those allergic to Asteraceae (chamomile, daisies)." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة في كوب ماء، مرتين يومياً", en: "1 tsp per cup, twice daily" },
    preparation: { ar: "نقع 10 دقائق وتحلية بالعسل", en: "Steep 10 minutes, sweeten with honey" },
    activeCompounds: ["Azulene", "Achillein", "Camphor", "1,8-Cineole", "Flavonoids"],
    pubchemCid: 442349,
    harvestSeason: { ar: "أيار - حزيران (وقت الإزهار)", en: "May - June (during bloom)" },
    region: { ar: "السهول الوسطى، مادبا، الجيزة، المرتفعات الشمالية، بوادي الجنوب", en: "Central plains, Madaba, Jiza, northern highlands, southern badias" }
  },
  {
    id: "germander",
    nameAr: "الجعدة",
    nameEn: "Felty Germander",
    scientificName: "Teucrium polium",
    otherNames: { ar: ["مسك الجن", "الهلال", "أرطال", "حبق الراعي"], en: ["Felty germander", "Cat thyme"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "digestive",
    image: IMG.germander,
    description: {
      ar: "نبات عشبي معمر معطر يمتاز بقدرته العالية على البقاء في التربة الصخرية والجافة. من أكثر الأعشاب طلباً عند العطارين الأردنيين لعلاج المعدة والسكري.",
      en: "A perennial aromatic herb with high tolerance for rocky and dry soils. One of the most requested herbs by Jordanian herbalists for stomach and diabetes treatment."
    },
    uses: {
      ar: ["العلاج رقم 1 للمغص المعوي وعسر الهضم", "خفض السكر في الدم", "فتح الشهية", "طرد الديدان", "خفض الحرارة"],
      en: ["#1 treatment for intestinal colic and indigestion", "Lowers blood sugar", "Stimulates appetite", "Expels worms", "Reduces fever"]
    },
    medicalConditions: ["digestive", "diabetes", "appetite", "fever", "parasites"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة صغيرة يغطيها زغب قطني أبيض أو رمادي، أوراق صغيرة متقابلة مسننة", en: "Small shrub covered in white/gray cottony fuzz, small opposite serrated leaves" },
      smell: { ar: "عطرية نفاذة ومميزة جداً عند فرك الأوراق", en: "Strongly aromatic and distinctive when leaves are rubbed" },
      taste: { ar: "شديد المرارة (من أكثر الأعشاب مرارة)", en: "Extremely bitter (one of the most bitter herbs)" }
    },
    internalUse: {
      ar: "3-5 جرامات من العشبة المجففة في كوب ماء مغلي لمدة 10 دقائق، تُشرب بجرعات صغيرة (نصف كوب) مرتين يومياً.",
      en: "3-5g dried herb in a cup of boiling water for 10 minutes; drink half cup twice daily."
    },
    externalUse: {
      ar: "غرغرة بالمنقوع المركز لعلاج تقرحات اللثة والفم. كمادات للجروح المتأخرة في الالتئام.",
      en: "Concentrated infusion gargle for mouth and gum ulcers. Compresses for slow-healing wounds."
    },
    warnings: { ar: "خطر سمية الكبد عند الاستخدام لأكثر من أسبوعين متواصلين. ممنوعة للحوامل والمرضعات والأطفال دون 12 سنة.", en: "Risk of liver toxicity if used more than 2 consecutive weeks. Forbidden for pregnant, breastfeeding women and children under 12." },
    toxicity: "moderate",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "3-5 جرام في كوب ماء مرتين يومياً، أسبوعين كحد أقصى", en: "3-5g per cup twice daily, max 2 weeks" },
    preparation: { ar: "نقع في ماء مغلي وتحلية بالعسل لتخفيف المرارة", en: "Steep in boiling water, sweeten with honey to mask bitterness" },
    activeCompounds: ["Diterpenoids", "Caryophyllene", "Tannins", "Flavonoids"],
    pubchemCid: 442349,
    harvestSeason: { ar: "أيار - تموز", en: "May - July" },
    region: { ar: "المرتفعات الجبلية الصخرية من الشمال للجنوب", en: "Rocky mountain highlands from north to south" }
  },
  {
    id: "chamomile",
    nameAr: "البابونج",
    nameEn: "Chamomile",
    scientificName: "Matricaria chamomilla",
    otherNames: { ar: ["عين القط", "تفاح الأرض", "شيح الربيع"], en: ["German chamomile", "Wild chamomile"] },
    family: { ar: "الفصيلة المركبة (Asteraceae)", en: "Asteraceae" },
    category: "nerve",
    image: IMG.chamomile,
    description: {
      ar: "زهرة بيضاء جميلة بمركز أصفر تغطي السهول الأردنية في الربيع. من أكثر الأعشاب استخداماً في العالم، تُعرف بخصائصها المهدئة ومضادة للالتهابات.",
      en: "A beautiful white flower with yellow center covering Jordanian plains in spring. One of the world's most used herbs, known for calming and anti-inflammatory properties."
    },
    uses: {
      ar: ["علاج الأرق والقلق والتوتر", "تهدئة مغص الرضع والأطفال", "علاج التهابات المعدة والقولون العصبي", "علاج الأكزيما والحساسية الجلدية", "كمادات للعين"],
      en: ["Treats insomnia, anxiety and stress", "Soothes infant and child colic", "Treats stomach and IBS inflammation", "Treats eczema and skin allergies", "Eye compresses"]
    },
    medicalConditions: ["anxiety", "sleep", "digestive", "colic", "skin"],
    physicalCharacteristics: {
      shape: { ar: "نبات رقيق متفرع، أوراق ريشية دقيقة، زهرة بقرص أصفر وبتلات بيضاء", en: "Delicate branched plant with fine feathery leaves; flower has yellow disc and white petals" },
      smell: { ar: "زكية مريحة منعشة تشبه التفاح", en: "Sweet, soothing apple-like fragrance" },
      taste: { ar: "عطري لطيف مع مرارة خفيفة", en: "Pleasantly aromatic with slight bitterness" }
    },
    internalUse: {
      ar: "ملعقة كبيرة من الأزهار المجففة في كوب، يُسكب فوقها الماء المغلي وتُغطى 5-10 دقائق ثم تُشرب قبل النوم.",
      en: "1 tbsp dried flowers in a cup; pour boiling water, cover 5-10 min, drink before bed."
    },
    externalUse: {
      ar: "كمادات قطنية بمنقوع البابونج البارد على العين. حمام بخار للوجه. غسول للشعر الفاتح.",
      en: "Cool chamomile-soaked cotton compresses on eyes. Facial steam bath. Hair rinse for light hair."
    },
    warnings: { ar: "آمن جداً. قد يسبب حساسية لمن يعانون من حساسية نباتات الفصيلة المركبة. لا تُغلى الأزهار، فقط تُنقع.", en: "Very safe. May cause allergies in those sensitive to Asteraceae. Do not boil flowers; only steep." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة إلى ملعقتين كبيرتين في كوب ماء ساخن", en: "1-2 tbsp in a cup of hot water" },
    preparation: { ar: "نقع 5-10 دقائق (لا غلي)", en: "Steep 5-10 minutes (do not boil)" },
    activeCompounds: ["Apigenin", "Alpha-bisabolol", "Chamazulene", "Quercetin", "Azulene"],
    pubchemCid: 5280443,
    harvestSeason: { ar: "آذار - نيسان", en: "March - April" },
    region: { ar: "سهول إربد، الرمثا، مأدبا، الأغوار، عمان", en: "Plains of Irbid, Ramtha, Madaba, Jordan Valley, Amman" }
  },
  {
    id: "fennel",
    nameAr: "الشومر",
    nameEn: "Fennel",
    scientificName: "Foeniculum vulgare",
    otherNames: { ar: ["الشمّار", "السنوت", "الرازيانج", "الحبة الحلوة"], en: ["Fennel", "Sweet fennel"] },
    family: { ar: "الفصيلة الخيمية (Apiaceae)", en: "Apiaceae" },
    category: "digestive",
    image: IMG.fennel,
    description: {
      ar: "نبات عشبي معمر بسيقان قائمة وأوراق خيطية دقيقة وأزهار صفراء على شكل خيمة. يُستخدم في الأردن كنوع من التوابل وفي المعجنات وكعلاج طبيعي للهضم.",
      en: "A perennial herb with erect stems, fine threadlike leaves, and yellow umbrella-shaped flowers. Used in Jordan as a spice, in pastries, and as a natural digestive remedy."
    },
    uses: {
      ar: ["طارد ممتاز للغازات والانتفاخ", "علاج مغص الرضع", "إدرار الحليب للمرضعات", "طارد للبلغم وعلاج السعال", "تخفيف الوزن وسد الشهية"],
      en: ["Excellent gas and bloating expeller", "Treats infant colic", "Promotes milk supply for nursing mothers", "Expectorant for cough", "Aids weight loss, suppresses appetite"]
    },
    medicalConditions: ["digestive", "gas", "lactation", "respiratory", "weight"],
    physicalCharacteristics: {
      shape: { ar: "نبات طويل (حتى مترين)، أوراق خضراء داكنة خيطية، بذور بيضاوية مخططة طولياً", en: "Tall plant (up to 2m), dark green threadlike leaves, oval seeds with longitudinal stripes" },
      smell: { ar: "عطرية نفاذة تشبه الينسون لكن أكثر حدة", en: "Pungent aroma like anise but sharper" },
      taste: { ar: "حلو مع مرارة خفيفة جداً", en: "Sweet with very slight bitterness" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من البذور (مسحوقة) في كوب ماء مغلي مغطى 10 دقائق. يمكن مضغ البذور بعد الوجبات الدسمة.",
      en: "1 tsp crushed seeds in covered cup of boiling water for 10 min. Chew seeds after heavy meals."
    },
    externalUse: {
      ar: "كمادات بمنقوع بارد للعين لتقليل التورم. غرغرة لعلاج التهاب اللثة.",
      en: "Cool infusion compresses for eye swelling. Gargle for gum inflammation."
    },
    warnings: { ar: "آمن جداً. تجنب الزيت المركز بكميات كبيرة للحوامل. صفّ المنقوع جيداً قبل استخدامه للعين.", en: "Very safe. Avoid concentrated oil in large amounts during pregnancy. Strain well before eye use." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من البذور في كوب ماء، حسب الحاجة", en: "1 tsp seeds per cup, as needed" },
    preparation: { ar: "نقع البذور المسحوقة في ماء مغلي 10 دقائق", en: "Steep crushed seeds in boiling water for 10 min" },
    activeCompounds: ["Anethole", "Fenchone", "Estragole", "Flavonoids"],
    pubchemCid: 637563,
    harvestSeason: { ar: "البذور: آب - أيلول، الأوراق: آذار - نيسان", en: "Seeds: August-September, Leaves: March-April" },
    region: { ar: "السلاسل الجبلية، عجلون، البلقاء، الشوبك", en: "Mountain ranges, Ajloun, Balqa, Shobak" }
  },
  {
    id: "anise",
    nameAr: "الينسون",
    nameEn: "Anise",
    scientificName: "Pimpinella anisum",
    otherNames: { ar: ["الأنيسون", "الحبة الحلوة", "الكمون الحلو"], en: ["Anise", "Aniseed"] },
    family: { ar: "الفصيلة الخيمية (Apiaceae)", en: "Apiaceae" },
    category: "respiratory",
    image: IMG.anise,
    description: {
      ar: "نبات عشبي حولي بسيقان رقيقة وأزهار بيضاء صغيرة تتحول لبذور بيضاوية. ركيزة أساسية في العطارة الأردنية والحلويات التقليدية مثل قراص العيد.",
      en: "Annual herb with delicate stems and small white flowers that develop into oval seeds. A staple in Jordanian herbal medicine and traditional sweets like 'qaras al-eid'."
    },
    uses: {
      ar: ["علاج السعال الجاف والتهاب الحلق", "طرد البلغم وتوسيع الشعب الهوائية", "تهدئة مغص الرضع", "مهدئ للأعصاب وعلاج الأرق", "إدرار الحليب وتخفيف آلام الدورة"],
      en: ["Treats dry cough and sore throat", "Expectorant and bronchodilator", "Soothes infant colic", "Calms nerves, treats insomnia", "Promotes lactation, eases menstrual pain"]
    },
    medicalConditions: ["respiratory", "cough", "colic", "sleep", "lactation"],
    physicalCharacteristics: {
      shape: { ar: "نبات يصل ارتفاعه 50سم، أوراقه السفلى قلبية والعليا ريشية، بذور صغيرة بيضاوية", en: "50cm plant, lower leaves heart-shaped, upper feathery, small oval seeds" },
      smell: { ar: "عطرية نفاذة حلوة مميزة", en: "Sweet pungent distinctive aroma" },
      taste: { ar: "حلو سكري دافئ منعش", en: "Sweet, warming, refreshing" }
    },
    internalUse: {
      ar: "تُغلى ملعقة صغيرة من البذور في كوب ماء لمدة دقيقتين أو تُنقع 10 دقائق وتُشرب دافئة.",
      en: "Boil 1 tsp seeds in a cup of water for 2 min or steep 10 min; drink warm."
    },
    externalUse: {
      ar: "زيت الينسون المخفف لتدليك صدر الأطفال للسعال أو البطن للمغص. طارد للقمل.",
      en: "Diluted anise oil for chest massage in children with cough or abdomen for colic. Lice repellent."
    },
    warnings: { ar: "تجنب الجرعات الكبيرة لمرضى السرطانات الهرمونية (سرطان الثدي) لتأثيره الإستروجيني. احفظ البذور في وعاء زجاجي بعيداً عن الضوء.", en: "Avoid large doses for hormone-sensitive cancers (breast cancer) due to estrogenic effect. Store seeds in glass away from light." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء مغلي، 2-3 مرات يومياً", en: "1 tsp per cup of boiling water, 2-3 times daily" },
    preparation: { ar: "غلي قصير أو نقع مغطى للحفاظ على الزيوت", en: "Brief boil or covered steep to preserve oils" },
    activeCompounds: ["Anethole", "Estragole", "Flavonoids"],
    pubchemCid: 637563,
    harvestSeason: { ar: "آب - أيلول", en: "August - September" },
    region: { ar: "المرتفعات والسهول الوسطى والشمالية، إربد، مأدبا", en: "Highlands and central/northern plains, Irbid, Madaba" }
  },
  {
    id: "parietaria",
    nameAr: "رجل الحمامة",
    nameEn: "Pellitory-of-the-Wall",
    scientificName: "Parietaria judaica / Parietaria officinalis",
    otherNames: { ar: ["حشيشة الزجاج", "ودينة", "كسار الحجر", "مخلب الحمامة"], en: ["Pellitory-of-the-wall", "Spreading pellitory"] },
    family: { ar: "الفصيلة القراصية (Urticaceae)", en: "Urticaceae" },
    category: "kidney",
    image: IMG.parietaria,
    description: {
      ar: "نبات عشبي ينمو في شقوق الجدران القديمة والأسوار الصخرية. سُمي 'رجل الحمامة' لشكل أوراقه وسيقانه المحمرة. يُعرف بقدرته الفائقة على إدرار البول وتفتيت الحصى.",
      en: "An herb growing in cracks of old walls and rocky barriers. Named 'pigeon's foot' for its leaf shape and reddish stems. Famous for diuretic action and stone-breaking ability."
    },
    uses: {
      ar: ["مدر بولي قوي وتفتيت حصى الكلى", "علاج التهاب المسالك البولية", "علاج التهاب البروستاتا", "علاج التهاب اللثة", "تنقية الدم"],
      en: ["Strong diuretic, breaks kidney stones", "Treats urinary tract infections", "Treats prostatitis", "Treats gum inflammation", "Blood purifier"]
    },
    medicalConditions: ["kidney", "urinary", "prostate", "gums"],
    physicalCharacteristics: {
      shape: { ar: "سيقان محمرة رقيقة، أوراق بيضاوية صغيرة، أزهار خضراء مجهرية", en: "Thin reddish stems, small oval leaves, microscopic green flowers" },
      smell: { ar: "ليس لها رائحة مميزة", en: "No distinctive scent" },
      taste: { ar: "عشبي قابض قليلاً", en: "Herbaceous, slightly astringent" }
    },
    internalUse: {
      ar: "ملعقة كبيرة من العشبة المجففة في كوب ماء مغلي 10 دقائق، يُشرب 2-3 مرات يومياً مع كميات وافرة من الماء.",
      en: "1 tbsp dried herb in boiling water for 10 min, 2-3 times daily with plenty of water."
    },
    externalUse: {
      ar: "غسول لتطهير الجروح. كمادات للالتهابات الجلدية.",
      en: "Wash for wound disinfection. Compresses for skin inflammation."
    },
    warnings: { ar: "قد يسبب حساسية حادة للأشخاص الذين يعانون من حساسية الفصيلة القراصية. اشرب كميات كبيرة من الماء عند استخدامه.", en: "May cause severe allergies in those sensitive to Urticaceae. Drink plenty of water when using." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة في كوب ماء، 2-3 مرات يومياً", en: "1 tbsp per cup, 2-3 times daily" },
    preparation: { ar: "نقع 10 دقائق في ماء مغلي", en: "Steep 10 min in boiling water" },
    activeCompounds: ["Flavonoids", "Tannins", "Calcium nitrate", "Mucilage"],
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "جدران المنازل القديمة، الأماكن الرطبة الظليلة، عمان والسلط", en: "Old house walls, moist shaded areas, Amman and Salt" }
  },
  {
    id: "mint",
    nameAr: "النعناع البري",
    nameEn: "Wild Mint",
    scientificName: "Mentha longifolia",
    otherNames: { ar: ["نعناع الجداول", "حبق الماء", "النمام البري"], en: ["Wild mint", "Horse mint"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "digestive",
    image: IMG.mint,
    description: {
      ar: "نبتة عطرية واسعة الانتشار في الأودية والمجاري المائية الأردنية. تتميز بنكهتها المنعشة وخصائصها في علاج اضطرابات الجهاز الهضمي.",
      en: "Aromatic plant widely spread in Jordanian valleys and watercourses. Known for refreshing flavor and digestive healing properties."
    },
    uses: {
      ar: ["طارد قوي للغازات", "علاج المغص والقولون", "تحسين الهضم", "تهدئة الغثيان والقيء", "تخفيف الصداع"],
      en: ["Strong gas expeller", "Treats colic and IBS", "Improves digestion", "Relieves nausea and vomiting", "Relieves headaches"]
    },
    medicalConditions: ["digestive", "gas", "nausea", "headache"],
    physicalCharacteristics: {
      shape: { ar: "أوراق رمحية مسننة، سيقان مربعة، أزهار وردية أو بنفسجية في سنابل", en: "Lance-shaped serrated leaves, square stems, pink/purple flowers in spikes" },
      smell: { ar: "منعشة قوية مميزة (رائحة المنثول)", en: "Strong refreshing distinctive (menthol scent)" },
      taste: { ar: "منعش بارد حلو قليلاً", en: "Refreshing, cool, slightly sweet" }
    },
    internalUse: {
      ar: "حفنة من الأوراق الطازجة أو ملعقة جافة في كوب ماء ساخن لمدة 5 دقائق. يُشرب بعد الوجبات.",
      en: "A handful fresh leaves or 1 tsp dried in hot water for 5 min. Drink after meals."
    },
    externalUse: {
      ar: "زيت النعناع المخفف لفرك الصدغين للصداع. كمادات باردة للحمى.",
      en: "Diluted mint oil for temple massage for headaches. Cool compresses for fever."
    },
    warnings: { ar: "آمن جداً. الجرعات الكبيرة جداً قد تسبب تهيجاً في المعدة. تجنب زيت النعناع المركز للأطفال الرضع.", en: "Very safe. Very large doses may cause stomach irritation. Avoid concentrated mint oil for infants." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "حفنة طازجة أو ملعقة جافة في كوب ماء", en: "Fresh handful or 1 tsp dried per cup" },
    preparation: { ar: "نقع طازج أو مجفف 5 دقائق", en: "Steep fresh or dried for 5 min" },
    activeCompounds: ["Menthol", "Menthone", "Flavonoids", "Rosmarinic acid"],
    pubchemCid: 89490,
    harvestSeason: { ar: "الربيع والصيف", en: "Spring and Summer" },
    region: { ar: "أودية الأردن، بالقرب من مصادر المياه", en: "Jordanian valleys, near water sources" }
  },
  {
    id: "rosemary",
    nameAr: "إكليل الجبل",
    nameEn: "Rosemary",
    scientificName: "Rosmarinus officinalis",
    otherNames: { ar: ["حصى البان", "الروزماري"], en: ["Rosemary"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "cardiovascular",
    image: IMG.rosemary,
    description: {
      ar: "شجيرة معمرة ذات أوراق إبرية خضراء وأزهار زرقاء، تُزرع في كثير من المناطق الأردنية. تتميز بخاصيتها في تنشيط الذاكرة والدورة الدموية.",
      en: "Perennial shrub with needle-like green leaves and blue flowers, cultivated in many Jordanian regions. Known for memory and circulation enhancement."
    },
    uses: {
      ar: ["تنشيط الذاكرة والتركيز", "تحسين الدورة الدموية", "علاج آلام العضلات والصداع", "مضاد للأكسدة", "تقوية الشعر ومنع تساقطه"],
      en: ["Enhances memory and concentration", "Improves blood circulation", "Relieves muscle pain and headaches", "Antioxidant", "Strengthens hair, prevents loss"]
    },
    medicalConditions: ["memory", "circulation", "muscle_pain", "hair", "headache"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة دائمة الخضرة، أوراق إبرية ضيقة خضراء داكنة فضية من الأسفل، أزهار زرقاء", en: "Evergreen shrub, narrow needle-like leaves dark green/silver-bottom, blue flowers" },
      smell: { ar: "عطرية كافورية صنوبرية قوية", en: "Strong camphor-pine aroma" },
      taste: { ar: "حار مرّ راتنجي", en: "Pungent, bitter, resinous" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من الأوراق في كوب ماء ساخن، مرة إلى مرتين يومياً.",
      en: "1 tsp leaves in hot water, 1-2 times daily."
    },
    externalUse: {
      ar: "زيت إكليل الجبل لتدليك فروة الرأس لتقوية الشعر. غسول الشعر.",
      en: "Rosemary oil for scalp massage to strengthen hair. Hair rinse."
    },
    warnings: { ar: "تجنب الجرعات العالية لمرضى ارتفاع ضغط الدم. تجنبه للحوامل بكميات علاجية.", en: "Avoid high doses for hypertension. Avoid therapeutic amounts during pregnancy." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: true, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء ساخن، 1-2 مرات يومياً", en: "1 tsp per cup, 1-2 times daily" },
    preparation: { ar: "غلي في الماء أو استخدام كزيت تدليك", en: "Boil in water or use as massage oil" },
    activeCompounds: ["Rosmarinic acid", "Carnosol", "Ursolic acid", "1,8-Cineole"],
    pubchemCid: 5281792,
    harvestSeason: { ar: "طوال العام، الأفضل في الربيع", en: "Year-round, best in Spring" },
    region: { ar: "الشمال الغربي للأردن، عجلون، جرش", en: "Northwestern Jordan, Ajloun, Jerash" }
  },
  {
    id: "nettle",
    nameAr: "القريص",
    nameEn: "Stinging Nettle",
    scientificName: "Urtica dioica",
    otherNames: { ar: ["القراص", "حريق", "أنجرة", "العشبة اللسّاعة"], en: ["Stinging nettle", "Common nettle"] },
    family: { ar: "الفصيلة القراصية (Urticaceae)", en: "Urticaceae" },
    category: "blood",
    image: IMG.nettle,
    description: {
      ar: "نبتة لسّاعة بشعيرات تفرز الهيستامين عند اللمس. غذاء خارق غني بالحديد والفيتامينات. تختفي خاصية اللسع تماماً عند الغلي أو التجفيف.",
      en: "Stinging plant with hairs that release histamine on contact. A superfood rich in iron and vitamins. Stinging property disappears when boiled or dried."
    },
    uses: {
      ar: ["علاج فقر الدم (الأنيميا)", "علاج تضخم البروستاتا الحميد", "علاج الحساسية والربو", "علاج آلام المفاصل", "تقوية الشعر ومنع التساقط"],
      en: ["Treats anemia", "Treats benign prostate enlargement", "Treats allergies and asthma", "Treats joint pain", "Strengthens hair, prevents loss"]
    },
    medicalConditions: ["anemia", "prostate", "allergy", "joints", "hair"],
    physicalCharacteristics: {
      shape: { ar: "أوراق بيضاوية مسننة قلبية الشكل، مكسوة بشعيرات لاسعة، أزهار خضراء صغيرة متدلية", en: "Heart-shaped serrated leaves with stinging hairs, small drooping green flowers" },
      smell: { ar: "عشبية قوية تشبه السبانخ المطبوخ", en: "Strong herbal, like cooked spinach" },
      taste: { ar: "غني بالمعادن قليل المرارة (يختفي اللسع بالطبخ)", en: "Mineral-rich, slightly bitter (sting disappears with cooking)" }
    },
    internalUse: {
      ar: "ملعقة من الأوراق المجففة في كوب ماء مغلي 10 دقائق، يشرب لفقر الدم. تطبخ الأوراق الطازجة كالسبانخ.",
      en: "1 tsp dried leaves in boiling water for 10 min for anemia. Cook fresh leaves like spinach."
    },
    externalUse: {
      ar: "غسول مغلي القريص لفروة الرأس يومياً لتقوية الشعر. مسحوق الأوراق لوقف نزيف الأنف.",
      en: "Daily nettle scalp rinse for hair strength. Leaf powder to stop nosebleeds."
    },
    warnings: { ar: "يُسبب تهيجاً جلدياً عند اللمس. استخدم القفازات. يجب الحذر مع أدوية مسيلة للدم وأدوية ضغط الدم.", en: "Skin irritation on contact. Use gloves. Caution with blood thinners and blood pressure medications." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة من الأوراق المجففة في كوب ماء", en: "1 tbsp dried leaves per cup" },
    preparation: { ar: "نقع أو سلق الأوراق", en: "Steep or boil leaves" },
    activeCompounds: ["Histamine", "Serotonin", "Formic acid", "Lectins", "Flavonoids", "Iron"],
    pubchemCid: 5281690,
    harvestSeason: { ar: "الشتاء وبداية الربيع (كانون ثاني - نيسان)", en: "Winter and early Spring (Jan - April)" },
    region: { ar: "مرتفعات عجلون، السلط، وادي السير", en: "Ajloun highlands, Salt, Wadi Sir" }
  },
  {
    id: "sisymbrium",
    nameAr: "الحويرنة",
    nameEn: "Hedge Mustard",
    scientificName: "Sisymbrium officinale",
    otherNames: { ar: ["عشب المغنين", "الفجيلة", "خردل السياج"], en: ["Hedge mustard", "Singer's plant"] },
    family: { ar: "الفصيلة الصليبية (Brassicaceae)", en: "Brassicaceae" },
    category: "respiratory",
    image: IMG.sisymbrium,
    description: {
      ar: "نبات ينمو برياً في الأردن مع بداية الربيع، يشتهر بطعمه اللاذع الذي يشبه الخردل. تُعد 'سلطة الحويرنة باللبن' من أشهر الأطباق الموسمية الأردنية.",
      en: "Grows wild in Jordan in early spring, known for its mustard-like pungent taste. 'Hawerneh and yogurt salad' is a famous seasonal Jordanian dish."
    },
    uses: {
      ar: ["جلاء الصوت وعلاج بحة الحنجرة (عشبة المغنين)", "طارد قوي للبلغم", "مدر للبول", "فاتح للشهية", "علاج التهاب اللوزتين"],
      en: ["Restores voice (singer's herb)", "Strong expectorant", "Diuretic", "Appetite stimulant", "Treats tonsillitis"]
    },
    medicalConditions: ["respiratory", "throat", "voice", "appetite"],
    physicalCharacteristics: {
      shape: { ar: "أوراق خضراء داكنة مفصصة ريشية تشبه الفجل، أزهار صفراء صغيرة", en: "Dark green pinnately divided leaves like radish, small yellow flowers" },
      smell: { ar: "نفاذة تشبه الخردل عند الفرك", en: "Mustard-like pungent when rubbed" },
      taste: { ar: "حريف لاذع حار قليلاً", en: "Pungent, sharp, slightly hot" }
    },
    internalUse: {
      ar: "سلطة بفرم الأوراق ناعماً مع اللبن وزيت الزيتون. أو غلي الأوراق وشربها مع العسل لبحة الصوت.",
      en: "Salad with finely chopped leaves, yogurt and olive oil. Or boil leaves and drink with honey for voice."
    },
    externalUse: {
      ar: "غرغرة بمغلي الحويرنة لتطهير الحلق وعلاج التهاب اللوزتين.",
      en: "Gargle with hawerneh decoction to disinfect throat and treat tonsillitis."
    },
    warnings: { ar: "آمنة كغذاء. الأشخاص الذين يعانون من مشاكل الغدة الدرقية أو القرحة المعدية الحادة يجب عدم الإفراط فيها.", en: "Safe as food. Those with thyroid issues or severe stomach ulcers should not overuse." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "حسب الاستخدام كغذاء أو ملعقة كبيرة في كوب ماء", en: "As food, or 1 tbsp per cup of water" },
    preparation: { ar: "تُؤكل طازجة أو تُغلى مع العسل", en: "Eat fresh or boil with honey" },
    activeCompounds: ["Glucosinolates (sulfur)", "Vitamin C", "Mucilage", "Omega-3"],
    harvestSeason: { ar: "بداية الربيع (شباط - آذار)", en: "Early Spring (February - March)" },
    region: { ar: "الأراضي الرطبة، السهول، جوانب الأسوار، إربد، عجلون، جرش، البلقاء", en: "Moist lands, plains, fence sides, Irbid, Ajloun, Jerash, Balqa" }
  },
  {
    id: "biarum",
    nameAr: "الرقيطة",
    nameEn: "Snake Lily",
    scientificName: "Biarum carduchorum",
    otherNames: { ar: ["لوف الحية", "جرو الحية", "أذن الحمار"], en: ["Snake lily", "Biarum"] },
    family: { ar: "الفصيلة اللوفية (Araceae)", en: "Araceae" },
    category: "joints",
    image: IMG.biarum,
    description: {
      ar: "نبات درني معمر بأزهار غريبة الشكل أرجوانية داكنة قريبة من الأسود، رائحتها نفاذة تجذب الحشرات. تظهر في الخريف بعد المطر. سامة في حالتها الخام.",
      en: "Perennial tuberous plant with strange dark purple-near-black flowers and pungent smell attracting insects. Appears in autumn after rain. Toxic when raw."
    },
    uses: {
      ar: ["تسكين آلام المفاصل والروماتيزم (خارجياً)", "علاج الثآليل والقروح الجلدية", "تفتيت الحصى (بعد معالجة)", "علاج السعال الديكي (وصفات قديمة)"],
      en: ["Joint pain and rheumatism relief (external)", "Treats warts and skin ulcers", "Stone-breaking (after processing)", "Whooping cough (old recipes)"]
    },
    medicalConditions: ["joints", "skin", "stones"],
    physicalCharacteristics: {
      shape: { ar: "زهرة بنصل أرجواني مسود مع لسان أسود طويل، أوراق خضراء مرقطة", en: "Flower with dark purple spathe and long black spadix, spotted green leaves" },
      smell: { ar: "كريهة جداً تشبه اللحم المتحلل (لجذب الذباب)", en: "Very foul, like rotting meat (attracts flies)" },
      taste: { ar: "حارق جداً لاذع (يسبب تورم اللسان)", en: "Extremely burning, causes tongue swelling" }
    },
    internalUse: {
      ar: "لا تُؤكل طازجة أبداً. يجب غليها مرات عديدة مع تبديل الماء أو تجفيفها طويلاً للتخلص من البلورات السامة. الاستخدام الداخلي بإشراف خبير فقط.",
      en: "Never eat raw. Must be boiled many times with water changes or dried long to remove toxic crystals. Internal use only under expert supervision."
    },
    externalUse: {
      ar: "تُهرس الدرنة الطازجة مع الطحين أو الزيت وتوضع كلبخة على المفاصل لتسكين ألم البرد والروماتيزم.",
      en: "Crush fresh tuber with flour or oil, apply as poultice on joints for cold pain and rheumatism."
    },
    warnings: { ar: "⚠️ نبات سام إذا أُكل دون معالجة حرارية صحيحة. يسبب تورم الفم والحلق وقد يؤدي للاختناق. يُمنع تماماً عبث الأطفال به.", en: "⚠️ Toxic if eaten without proper heat treatment. Causes mouth/throat swelling and possible choking. Keep away from children." },
    toxicity: "high",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "للاستخدام الخارجي فقط بشكل آمن", en: "External use only for safety" },
    preparation: { ar: "هرس الدرنة كلبخة (لا تُؤكل خاماً)", en: "Crush tuber as poultice (do not eat raw)" },
    activeCompounds: ["Calcium oxalate crystals", "Saponin alkaloids", "Flavonoids"],
    isToxic: true,
    harvestSeason: { ar: "الأزهار: تشرين الأول - تشرين الثاني، الدرنات: نهاية الموسم", en: "Flowers: October - November, Tubers: end of season" },
    region: { ar: "جبال عجلون، جرش، السهول الغربية", en: "Ajloun mountains, Jerash, western plains" }
  },
  {
    id: "plantain",
    nameAr: "لسان الحمل",
    nameEn: "Greater Plantain",
    scientificName: "Plantago major",
    otherNames: { ar: ["وذينة", "مصاصة", "ذنب الفأر", "بردية", "لسان الكبش"], en: ["Greater plantain", "Common plantain"] },
    family: { ar: "الفصيلة الحملية (Plantaginaceae)", en: "Plantaginaceae" },
    category: "skin",
    image: IMG.plantain,
    description: {
      ar: "نبات معمر يتحمل دهس الأقدام، يوجد على أطراف الممرات. صيدلية متكاملة بفضل الألانطوين الذي يحفز ترميم الأنسجة، يُعرف بقدرته الفائقة على علاج الجروح.",
      en: "Foot-traffic-tolerant perennial found along paths. A complete pharmacy thanks to allantoin that stimulates tissue regeneration; renowned for wound healing."
    },
    uses: {
      ar: ["التئام الجروح والحروق ولدغات الحشرات", "علاج السعال الديكي وبحة الصوت", "علاج الإسهال وقرحة المعدة", "وقف نزيف الأنف", "غسول للعيون الملتهبة"],
      en: ["Heals wounds, burns and insect bites", "Treats whooping cough and voice loss", "Treats diarrhea and stomach ulcers", "Stops nosebleeds", "Eye wash for inflammation"]
    },
    medicalConditions: ["wounds", "skin", "respiratory", "digestive", "bleeding"],
    physicalCharacteristics: {
      shape: { ar: "أوراق عريضة بيضاوية بوردة قاعدية ملتصقة بالأرض، عروق طولية بارزة، سنابل بذور طويلة", en: "Wide oval leaves in basal rosette, prominent longitudinal veins, long seed spikes" },
      smell: { ar: "عشبية عادية", en: "Ordinary herbaceous" },
      taste: { ar: "عشبي مرّ قليلاً وقابض", en: "Slightly bitter and astringent" }
    },
    internalUse: {
      ar: "ملعقة كبيرة من الأوراق المجففة في كوب ماء مغلي 10 دقائق، يُشرب مرتين يومياً للصدر والمعدة.",
      en: "1 tbsp dried leaves in boiling water for 10 min, twice daily for chest and stomach."
    },
    externalUse: {
      ar: "هرس الأوراق الطازجة وتطبيقها مباشرة على الجرح ولدغة الحشرة. غسول للعين بمنقوع بارد. لبخة لسحب القيح من الدمامل.",
      en: "Crush fresh leaves directly on wounds and insect bites. Cool infusion eye wash. Poultice to draw pus from boils."
    },
    warnings: { ar: "آمن جداً للاستخدام الموضعي. عند تناول البذور داخلياً اشرب كميات كبيرة من الماء لتجنب الانسداد المعوي.", en: "Very safe externally. When ingesting seeds internally drink lots of water to avoid intestinal blockage." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة في كوب ماء، مرتين يومياً", en: "1 tbsp per cup, twice daily" },
    preparation: { ar: "نقع أو هرس طازج للاستخدام الموضعي", en: "Steep or crush fresh for topical use" },
    activeCompounds: ["Allantoin", "Aucubin", "Mucilage", "Tannins", "Vitamin C, A, K"],
    pubchemCid: 91466,
    harvestSeason: { ar: "نيسان - آب", en: "April - August" },
    region: { ar: "إربد، عجلون، السلط، وادي السير، بساتين الزيتون", en: "Irbid, Ajloun, Salt, Wadi Sir, olive orchards" }
  },
  {
    id: "blackiris",
    nameAr: "السوسنة السوداء",
    nameEn: "Black Iris",
    scientificName: "Iris nigricans",
    otherNames: { ar: ["زهرة الأردن الوطنية"], en: ["Jordan's National Flower"] },
    family: { ar: "الفصيلة السوسنية (Iridaceae)", en: "Iridaceae" },
    category: "general",
    image: IMG.blackiris,
    description: {
      ar: "الزهرة الوطنية للأردن. لونها أرجواني داكن جداً يميل للسواد. تنمو في مناطق محددة في الأردن وتعتبر من النباتات المحمية قانونياً، يُمنع قطفها.",
      en: "Jordan's national flower. Very deep purple-near-black. Grows in specific Jordanian areas and is legally protected; collection forbidden."
    },
    uses: {
      ar: ["رمز وطني أردني", "زيت السوسن لأرقى أنواع العطور", "تنشيط الكبد (تاريخياً، الإيريدين)", "علاج التصبغات الجلدية (قديماً)"],
      en: ["Jordanian national symbol", "Iris oil for finest perfumes", "Liver stimulant (historically, iridin)", "Skin pigmentation treatment (ancient)"]
    },
    medicalConditions: [],
    physicalCharacteristics: {
      shape: { ar: "زهرة ملكية بستة بتلات (3 قائمة و3 منحنية)، أوراق خنجرية رمادية خضراء، ارتفاع 20-35سم", en: "Royal flower with 6 petals (3 erect, 3 falls), gray-green sword-shaped leaves, 20-35cm tall" },
      smell: { ar: "عطرية فاخرة", en: "Luxurious fragrance" },
      taste: { ar: "لا تُؤكل (محمية)", en: "Not consumed (protected)" }
    },
    warnings: { ar: "🛡️ نبتة محمية وطنياً. يُمنع قطفها أو اقتلاع أبصالها. مخصصة للسياحة البيئية والمشاهدة فقط.", en: "🛡️ Nationally protected plant. Cutting or uprooting forbidden. For ecotourism and viewing only." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "لا يُوصى باستخدامها طبياً", en: "Not recommended for medicinal use" },
    preparation: { ar: "نبتة محمية - مشاهدة فقط", en: "Protected plant - viewing only" },
    activeCompounds: ["Iridin", "Essential oils", "Tannins"],
    isProtected: true,
    harvestSeason: { ar: "آذار - نيسان (محمية - لا تُجمع)", en: "March - April (protected - do not collect)" },
    region: { ar: "مادبا، السلط، الكرك، البادية الشمالية", en: "Madaba, Salt, Karak, Northern Badia" }
  },
  {
    id: "harmal",
    nameAr: "الحرمل",
    nameEn: "Syrian Rue",
    scientificName: "Peganum harmala",
    otherNames: { ar: ["غلقة الذئب", "سذاب بري"], en: ["Syrian rue", "Wild rue"] },
    family: { ar: "الفصيلة الغردقية (Nitrariaceae)", en: "Nitrariaceae" },
    category: "joints",
    image: IMG.harmal,
    description: {
      ar: "نبات معمر يتحمل الجفاف والملوحة الشديدة، ينتشر في بادية الشام. ارتبط قديماً بالطب الروحاني والعلاجي. سام بجرعات عالية ويحتوي على قلويدات قوية تؤثر على الجهاز العصبي.",
      en: "Perennial highly drought- and salt-tolerant, spread across Levantine desert. Historically tied to spiritual and medicinal practices. Toxic in high doses, contains powerful alkaloids affecting the nervous system."
    },
    uses: {
      ar: ["علاج الصرع والشلل الرعاش (بإشراف طبي)", "مسكن لآلام الروماتيزم وعرق النسا", "طارد قوي للديدان والقمل", "تطهير الجو (بخور)", "تنظيم الدورة المتعسرة (بحذر شديد)"],
      en: ["Epilepsy and Parkinson's (under medical supervision)", "Pain reliever for rheumatism and sciatica", "Powerful worm and lice expeller", "Air purification (incense)", "Difficult menstruation (extreme caution)"]
    },
    medicalConditions: ["nervous", "joints", "parasites"],
    physicalCharacteristics: {
      shape: { ar: "نبات كثيف الأغصان، أوراق مفصصة خضراء، أزهار بيضاء، ثمار كروية بثلاث فصوص", en: "Densely branched plant, lobed green leaves, white flowers, three-lobed spherical fruits" },
      smell: { ar: "قوية نفاذة عند حرق البذور", en: "Strong pungent when seeds burned" },
      taste: { ar: "شديد المرارة", en: "Extremely bitter" }
    },
    internalUse: {
      ar: "⚠️ بضع بذور فقط (1-3 جرام كحد أقصى) بعد الغلي وتحت إشراف خبير، لعلاج الديدان أو السعال.",
      en: "⚠️ Only a few seeds (1-3g max) after boiling, under expert supervision, for worms or cough."
    },
    externalUse: {
      ar: "زيت الحرمل: نقع البذور المطحونة في زيت الزيتون 40 يوماً ثم تدليك المفاصل. لبخات للأمراض الجلدية. حرق البذور كبخور.",
      en: "Harmal oil: soak ground seeds in olive oil 40 days, massage joints. Poultices for skin diseases. Burn seeds as incense."
    },
    warnings: { ar: "⚠️ سمي إذا تم تناوله بجرعات غير دقيقة. قد يسبب الهلوسة، التقيؤ، انخفاض الضغط، أو إجهاض الحوامل. يمنع بلع البذور دون استشارة مختص.", en: "⚠️ Toxic if dosed inaccurately. May cause hallucinations, vomiting, low blood pressure, or abortion in pregnancy. Do not ingest seeds without professional consultation." },
    toxicity: "high",
    contraindications: { pregnant: true, diabetes: false, hypertension: true, kidneyDisease: false, heartDisease: true, children: true, breastfeeding: true },
    dosage: { ar: "خارجياً فقط، أو 1-3 جرام داخلياً تحت إشراف", en: "External only, or 1-3g internally under supervision" },
    preparation: { ar: "زيت أو بخور (الاستخدام الداخلي خطر)", en: "Oil or incense (internal use dangerous)" },
    activeCompounds: ["Harmine", "Harmaline", "Vasicine", "Quinazoline alkaloids"],
    pubchemCid: 5280953,
    isToxic: true,
    harvestSeason: { ar: "تموز - آب", en: "July - August" },
    region: { ar: "البادية الأردنية، المفرق، الأزرق، معان", en: "Jordanian badia, Mafraq, Azraq, Maan" }
  },
  {
    id: "sidr",
    nameAr: "السدر",
    nameEn: "Christ's Thorn Jujube",
    scientificName: "Ziziphus spina-christi",
    otherNames: { ar: ["نبق", "عرج", "دوم", "سدر بري"], en: ["Christ's thorn", "Sidr tree"] },
    family: { ar: "الفصيلة النبقية (Rhamnaceae)", en: "Rhamnaceae" },
    category: "hair",
    image: IMG.sidr,
    description: {
      ar: "شجرة معمرة دائمة الخضرة تتحمل الحرارة العالية والجفاف. من أهم الأشجار للنحل لإنتاج 'عسل السدر' الأغلى ثمناً والأكثر فوائد في الأردن.",
      en: "Evergreen perennial tree tolerating high heat and drought. One of the most important trees for bees producing the priciest and most beneficial 'sidr honey' in Jordan."
    },
    uses: {
      ar: ["تقوية الشعر ومنع التساقط (مطحون الأوراق)", "علاج الأكزيما والجرب والتهابات الجلد", "طارد للديدان ومنظف للأمعاء", "تسكين آلام المفاصل", "عسل السدر مضاد حيوي طبيعي"],
      en: ["Hair strengthening, prevents loss (leaf powder)", "Treats eczema, scabies, skin inflammation", "Anti-worm, intestinal cleanser", "Joint pain relief", "Sidr honey: natural antibiotic"]
    },
    medicalConditions: ["hair", "skin", "digestive", "joints", "immune"],
    physicalCharacteristics: {
      shape: { ar: "شجرة شائكة بأغصان متداخلة، أوراق بيضاوية بثلاث عروق، ثمار كروية صفراء/حمراء", en: "Thorny tree with intertwined branches, oval three-veined leaves, yellow/red spherical fruits" },
      smell: { ar: "أوراق برائحة عشبية، أزهار عطرية تجذب النحل", en: "Leaves herbaceous, flowers fragrant attracting bees" },
      taste: { ar: "ثمار حلوة بحموضة خفيفة، أوراق مرة قابضة", en: "Fruits sweet with slight tartness, leaves bitter astringent" }
    },
    internalUse: {
      ar: "مغلي الأوراق وصفاؤها: كوب واحد للنقاء وتخفيف آلام المعدة. الثمار طازجة كفاكهة مغذية.",
      en: "Strained leaf decoction: 1 cup for purification and stomach pain. Fresh fruits as nutritious food."
    },
    externalUse: {
      ar: "خلطة السدر للشعر: مطحون الأوراق + ماء دافئ كعجينة، تُترك على الشعر ساعتين قبل الغسل. غسول للجسم للحساسية.",
      en: "Sidr hair paste: leaf powder + warm water as paste, leave on hair 2 hours before washing. Body wash for skin allergies."
    },
    warnings: { ar: "آمن جداً للاستخدام الخارجي. يُنصح بعدم الإفراط في شرب مغلي الأوراق للحوامل.", en: "Very safe externally. Pregnant women should not overuse leaf decoction." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "كوب من مغلي الأوراق يومياً، أو خلطة شعر أسبوعياً", en: "1 cup leaf decoction daily, or weekly hair paste" },
    preparation: { ar: "غلي الأوراق أو طحنها للخلطات", en: "Boil leaves or grind for pastes" },
    activeCompounds: ["Saponins", "Flavonoids", "Alkaloids", "Tannins", "Vitamin C"],
    harvestSeason: { ar: "الأوراق: طوال العام، الثمار: شباط - آذار", en: "Leaves: year-round, Fruits: February - March" },
    region: { ar: "وادي الأردن، الأغوار، البحر الميت، العقبة، الطفيلة", en: "Jordan Valley, Ghor, Dead Sea, Aqaba, Tafilah" }
  },
  {
    id: "laurel",
    nameAr: "الغار",
    nameEn: "Bay Laurel",
    scientificName: "Laurus nobilis",
    otherNames: { ar: ["رند", "ورق اللورا", "باهشتة"], en: ["Bay leaves", "True laurel"] },
    family: { ar: "الفصيلة الغارية (Lauraceae)", en: "Lauraceae" },
    category: "respiratory",
    image: IMG.laurel,
    description: {
      ar: "شجرة معمرة دائمة الخضرة تنمو في المناطق الجبلية الشمالية الرطبة. تُستخدم أوراقها 'ورق اللورا' كتوابل، ويُستخلص من ثمارها زيت الغار الثمين لصناعة أجود أنواع الصابون.",
      en: "Evergreen perennial tree growing in moist northern mountain regions. Leaves 'lora' used as spice, fruits give precious laurel oil for finest soaps."
    },
    uses: {
      ar: ["تحسين الهضم وتنظيم السكر", "استنشاق البخار للسعال والجيوب الأنفية", "علاج قشرة الرأس والأكزيما (صابون الغار)", "تسكين آلام المفاصل والصداع", "خفض الكوليسترول"],
      en: ["Digestion improvement and sugar regulation", "Steam inhalation for cough and sinuses", "Treats dandruff and eczema (laurel soap)", "Joint pain and headache relief", "Lowers cholesterol"]
    },
    medicalConditions: ["respiratory", "digestive", "skin", "diabetes", "joints"],
    physicalCharacteristics: {
      shape: { ar: "شجرة كبيرة بأوراق رمحية خضراء داكنة جلدية، ثمار صغيرة كروية تتحول للأسود", en: "Large tree with leathery dark-green lance-shaped leaves, small spherical fruits turning black" },
      smell: { ar: "عطرية قوية نفاذة مميزة عند الفرك أو الغلي", en: "Strong distinctive aromatic when rubbed or boiled" },
      taste: { ar: "مرّ قابض (يُستخدم للنكهة ثم يُزال)", en: "Bitter astringent (used for flavor then removed)" }
    },
    internalUse: {
      ar: "ورقتان أو ثلاث في كوب ماء مغلي 10 دقائق لاضطرابات المعدة أو خفض السكر.",
      en: "2-3 leaves in boiling water for 10 min for stomach issues or sugar control."
    },
    externalUse: {
      ar: "غلي الأوراق واستنشاق البخار لفتح المجاري التنفسية. مغلي الغار كغسول نهائي للشعر.",
      en: "Boil leaves and inhale steam to open airways. Laurel decoction as final hair rinse."
    },
    warnings: { ar: "لا تُبلع الأوراق كاملة (قاسية وقد تجرح المريء). يجب استخدام زيت الغار بحذر للبشرة شديدة الحساسية.", en: "Do not swallow whole leaves (rigid, may cut esophagus). Use laurel oil cautiously on sensitive skin." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "2-3 أوراق في كوب ماء، مرتين يومياً", en: "2-3 leaves per cup, twice daily" },
    preparation: { ar: "غلي أو نقع الأوراق", en: "Boil or steep leaves" },
    activeCompounds: ["1,8-Cineole", "Lauric acid", "Flavonoids", "Vitamin A, C, Folic acid"],
    pubchemCid: 2758,
    harvestSeason: { ar: "الأوراق: طوال العام، الثمار: تشرين الأول - تشرين الثاني", en: "Leaves: year-round, Fruits: October - November" },
    region: { ar: "غابات عجلون، جرش، دبيّن، حدائق عمان والبلقاء", en: "Ajloun forests, Jerash, Dibeen, Amman and Balqa gardens" }
  },
  {
    id: "crataegus",
    nameAr: "الزعرور",
    nameEn: "Hawthorn",
    scientificName: "Crataegus aronia / Crataegus azarolus",
    otherNames: { ar: ["نغش", "زعرور الأودية"], en: ["Hawthorn", "Mediterranean medlar"] },
    family: { ar: "الفصيلة الوردية (Rosaceae)", en: "Rosaceae" },
    category: "cardiovascular",
    image: IMG.crataegus,
    description: {
      ar: "نبات شجري شائك معمر ينمو في المرتفعات الجبلية. يُعرف عالمياً وفي الطب العربي القديم كأحد أقوى المنظمات الطبيعية لعمل القلب والأوعية الدموية.",
      en: "Thorny perennial tree growing in mountain highlands. Recognized globally and in classical Arab medicine as one of the strongest natural cardiovascular regulators."
    },
    uses: {
      ar: ["تقوية عضلة القلب وتنظيم ضرباته", "خفض ضغط الدم المرتفع", "علاج تصلب الشرايين", "تهدئة القلق والأرق", "علاج الإسهال (الثمار)"],
      en: ["Strengthens heart muscle, regulates rhythm", "Lowers high blood pressure", "Treats atherosclerosis", "Calms anxiety and insomnia", "Treats diarrhea (fruits)"]
    },
    medicalConditions: ["heart", "hypertension", "circulation", "anxiety"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة شائكة، أوراق مفصصة خضراء زاهية، أزهار بيضاء صغيرة عناقيد، ثمار حمراء صغيرة كالتفاح", en: "Thorny shrub, deeply lobed bright green leaves, small white clustered flowers, small red apple-like fruits" },
      smell: { ar: "أزهار عطرية خفيفة", en: "Lightly fragrant flowers" },
      taste: { ar: "ثمار حلوة مع حموضة وقوام رملي", en: "Sweet fruits with acidity and mealy texture" }
    },
    internalUse: {
      ar: "ملعقة من الأوراق والأزهار المجففة في كوب ماء مغلي 10 دقائق، يُشرب مرتين يومياً (لأسابيع للنتائج). الثمار طازجة كفاكهة.",
      en: "1 tsp dried leaves/flowers in boiling water for 10 min, twice daily (weeks for results). Fresh fruits as food."
    },
    externalUse: {
      ar: "مربى ودبس من الثمار. غسولات للجلد.",
      en: "Jam and molasses from fruits. Skin washes."
    },
    warnings: { ar: "⚠️ يمنع تماماً مع أدوية القلب الكيماوية (الديجوكسين، الموسعات الوعائية) إلا بإشراف طبي، فقد يضاعف مفعولها.", en: "⚠️ Strictly forbidden with chemical heart drugs (digoxin, vasodilators) without medical supervision; may amplify their effects." },
    toxicity: "moderate",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: true, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب ماء، مرتين يومياً", en: "1 tsp per cup, twice daily" },
    preparation: { ar: "نقع الأوراق والأزهار في ماء مغلي", en: "Steep leaves/flowers in boiling water" },
    activeCompounds: ["Vitexin", "Hyperoside", "Quercetin", "Procyanidins", "Vitamin C"],
    pubchemCid: 5282215,
    harvestSeason: { ar: "الأزهار: نيسان - أيار، الثمار: أيلول - تشرين الأول", en: "Flowers: April - May, Fruits: September - October" },
    region: { ar: "عجلون، جرش، البلقاء، الطفيلة", en: "Ajloun, Jerash, Balqa, Tafilah" }
  },
  {
    id: "hibiscus",
    nameAr: "الكركديه",
    nameEn: "Hibiscus / Roselle",
    scientificName: "Hibiscus sabdariffa",
    otherNames: { ar: ["الغجر", "الكجرات", "الكركديب"], en: ["Roselle", "Sour tea"] },
    family: { ar: "الفصيلة الخبازية (Malvaceae)", en: "Malvaceae" },
    category: "cardiovascular",
    image: IMG.hibiscus,
    description: {
      ar: "شجيرة حولية تُجفف 'سبلاتها' الحمراء لتصنع المشروب الياقوتي الشهير. يُقدم بارداً في الصيف منعشاً وساخناً في الشتاء كعلاج لخفض الضغط.",
      en: "Annual shrub whose red 'calyces' are dried for the famous ruby drink. Served cold in summer as refreshment, hot in winter to lower blood pressure."
    },
    uses: {
      ar: ["خفض ضغط الدم المرتفع (بارد أو ساخن)", "خفض الكوليسترول والدهون الثلاثية", "مطهر معوي مضاد للبكتيريا", "علاج نزلات البرد (فيتامين C)", "إدارة الوزن"],
      en: ["Lowers high blood pressure (hot or cold)", "Lowers cholesterol and triglycerides", "Antibacterial intestinal disinfectant", "Treats colds (vitamin C)", "Weight management"]
    },
    medicalConditions: ["hypertension", "cholesterol", "immune", "weight"],
    physicalCharacteristics: {
      shape: { ar: "أوراق مفصصة، أزهار بيضاء/صفراء بمركز أرجواني، السبلات اللحمية الحمراء هي الجزء المستخدم", en: "Lobed leaves, white/yellow flowers with purple center, fleshy red calyces are the used part" },
      smell: { ar: "زكية خفيفة حامضية", en: "Pleasantly tart" },
      taste: { ar: "حامض جداً يشبه التوت البري (يُحلى بالسكر)", en: "Very tart like cranberry (sweetened)" }
    },
    internalUse: {
      ar: "السبلات في ماء بارد 6-12 ساعة، تُصفى وتُحلى (للحفاظ على فيتامين C). أو تُغلى قصيراً للاستخدام الساخن.",
      en: "Calyces in cold water 6-12 hours, strain and sweeten (preserves vitamin C). Or briefly boil for hot use."
    },
    externalUse: {
      ar: "غسول الشعر بالكركديه يمنحه لمعاناً ولوناً مائلاً للأحمر.",
      en: "Hibiscus hair rinse gives shine and reddish tint."
    },
    warnings: { ar: "خرافة شائعة: الكركديه يخفض الضغط المرتفع سواء كان بارداً أو ساخناً. يجب تجنبه لمن لديه هبوط ضغط، وباعتدال لمرضى حصى الكلى.", en: "Common myth busted: hibiscus lowers blood pressure whether hot or cold. Avoid for low blood pressure, moderation for kidney stone patients." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة من السبلات في كوب ماء", en: "1 tbsp calyces per cup of water" },
    preparation: { ar: "نقع بارد طويل أو غلي قصير", en: "Long cold steep or brief boil" },
    activeCompounds: ["Anthocyanins", "Citric acid", "Malic acid", "Vitamin C", "Mucilage"],
    pubchemCid: 5281673,
    harvestSeason: { ar: "الخريف", en: "Autumn" },
    region: { ar: "الأغوار ووادي الأردن (يُزرع)", en: "Ghor and Jordan Valley (cultivated)" }
  },
  {
    id: "colocynth",
    nameAr: "الحنظل",
    nameEn: "Bitter Apple",
    scientificName: "Citrullus colocynthis",
    otherNames: { ar: ["العلقم", "مرار الصحراء", "تفاح الصحراء المر", "البطيخ البري"], en: ["Bitter apple", "Colocynth", "Desert gourd"] },
    family: { ar: "الفصيلة القرعية (Cucurbitaceae)", en: "Cucurbitaceae" },
    category: "joints",
    image: IMG.colocynth,
    description: {
      ar: "نبات زاحف يشبه البطيخ، ينمو في التربة الرملية الجافة في البادية والأغوار. ثماره كرات صفراء شديدة المرارة، تُستخدم بحذر شديد لأنها مسهل قوي جداً.",
      en: "A creeping watermelon-like plant growing in dry sandy soils of badia and Ghor. Its yellow ball-fruits are extremely bitter, used with great caution as a powerful purgative."
    },
    uses: {
      ar: ["علاج آلام المفاصل وعرق النسا (موضعياً)", "مسهل قوي جداً للإمساك المزمن (بجرعات دقيقة)", "خفض السكر في الدم (شعبياً)", "علاج الجرب والفطريات الجلدية", "طارد للحشرات"],
      en: ["Joint pain and sciatica (topical)", "Very strong purgative for chronic constipation (precise doses)", "Lowers blood sugar (folk)", "Treats scabies and skin fungus", "Insect repellent"]
    },
    medicalConditions: ["joints", "constipation", "skin"],
    physicalCharacteristics: {
      shape: { ar: "ثمرة كروية ملساء بحجم كرة التنس، أوراق خشنة مفصصة كالبطيخ، أزهار صفراء", en: "Smooth tennis-ball-sized spherical fruit, rough lobed leaves like watermelon, yellow flowers" },
      smell: { ar: "خفيفة عند الفتح", en: "Mild when opened" },
      taste: { ar: "مرارة لا تُطاق", en: "Unbearable bitterness" }
    },
    internalUse: {
      ar: "⚠️ خطر كمسهل: حبة بحجم الحمص فقط بعد المعالجة. ينصح بعدم الاستخدام الداخلي بدون إشراف خبير.",
      en: "⚠️ Dangerous purgative: chickpea-sized piece only after processing. Internal use not recommended without expert."
    },
    externalUse: {
      ar: "للروماتيزم: تُشوى الثمرة وتُقطع وتوضع كلبخة دافئة على المفصل المصاب أو القدم.",
      en: "For rheumatism: roast the fruit, slice and apply as warm poultice on affected joint or foot."
    },
    warnings: { ar: "⚠️ سام بجرعات عالية. قد يسبب نزيف معوي حاد. يمنع تماماً للحوامل (مجهض)، الأطفال، ومرضى المعدة والقولون. يحتاج خبيراً.", en: "⚠️ Toxic at high doses. May cause severe intestinal bleeding. Strictly forbidden for pregnant women (abortifacient), children, stomach/colon patients. Requires expert." },
    toxicity: "high",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "خارجياً فقط بشكل آمن", en: "External only for safety" },
    preparation: { ar: "شوي الثمرة للبخات الموضعية", en: "Roast fruit for topical poultices" },
    activeCompounds: ["Cucurbitacins", "Alkaloids", "Saponins", "Resins"],
    pubchemCid: 442295,
    isToxic: true,
    harvestSeason: { ar: "نهاية الصيف وبداية الخريف", en: "End of Summer, early Autumn" },
    region: { ar: "البادية، الأغوار، البحر الميت، وادي عربة", en: "Badia, Ghor, Dead Sea, Wadi Araba" }
  },
  {
    id: "borage",
    nameAr: "لسان الثور",
    nameEn: "Borage",
    scientificName: "Borago officinalis",
    otherNames: { ar: ["الحمحم", "أبو العرق", "لسان البقر"], en: ["Borage", "Starflower"] },
    family: { ar: "الفصيلة الحمحمية (Boraginaceae)", en: "Boraginaceae" },
    category: "skin",
    image: IMG.borage,
    description: {
      ar: "نبتة عشبية حولية بأوراق خشنة وأزهار نجمية زرقاء سماوية. تنمو في السهول والمناطق الجبلية المعتدلة بكثافة في إربد والبلقاء وعمان.",
      en: "Annual herb with rough leaves and sky-blue star-shaped flowers. Grows densely in plains and moderate mountain regions in Irbid, Balqa and Amman."
    },
    uses: {
      ar: ["علاج الأكزيما وجفاف البشرة (زيت البذور)", "خفض الحرارة وعلاج الحمى", "مدر للبول ومطهر", "تهدئة الأعصاب", "علاج التهابات الصدر"],
      en: ["Treats eczema and dry skin (seed oil)", "Reduces fever", "Diuretic and antiseptic", "Calms nerves", "Treats chest inflammation"]
    },
    medicalConditions: ["skin", "fever", "kidney", "nervous"],
    physicalCharacteristics: {
      shape: { ar: "أوراق خضراء داكنة بيضاوية بشعيرات بيضاء شائكة، أزهار نجمية زرقاء سماوية", en: "Dark green oval leaves with prickly white hairs, sky-blue star-shaped flowers" },
      smell: { ar: "خفيفة منعشة تشبه الخيار", en: "Light cucumber-like refreshing scent" },
      taste: { ar: "منعش يشبه الخيار مع مرارة خفيفة", en: "Cucumber-like refreshing with slight bitterness" }
    },
    internalUse: {
      ar: "ملعقة من العشبة المجففة في كوب ماء مغلي 5 دقائق، تُشرب لتهدئة الأعصاب أو خفض الحرارة. الأوراق الغضة في السلطات.",
      en: "1 tsp dried herb in boiling water for 5 min for calming nerves or reducing fever. Young leaves in salads."
    },
    externalUse: {
      ar: "كمادات منقوع بارد للعين المتعبة. هرس الأوراق الطازجة لتلطيف الجلد المتهيج.",
      en: "Cool infusion compresses for tired eyes. Crush fresh leaves to soothe irritated skin."
    },
    warnings: { ar: "يحتوي على قلويدات قد تؤثر على الكبد بالاستخدام الطويل. يمنع لمرضى الكبد والحوامل والمرضعات. استخدم زيت البذور المقطر.", en: "Contains alkaloids that may affect liver with long-term use. Forbidden for liver patients, pregnant and breastfeeding. Use distilled seed oil." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة في كوب ماء، مرتين يومياً، لفترات قصيرة", en: "1 tsp per cup, twice daily, for short periods" },
    preparation: { ar: "نقع 5 دقائق في ماء مغلي", en: "Steep 5 min in boiling water" },
    activeCompounds: ["Gamma-linolenic acid (GLA)", "Pyrrolizidine alkaloids", "Mucilage"],
    pubchemCid: 5281245,
    harvestSeason: { ar: "آذار - نيسان", en: "March - April" },
    region: { ar: "سهول إربد، البلقاء، عمان، مرج الحمام، ناعور", en: "Irbid plains, Balqa, Amman, Marj al-Hamam, Naour" }
  },
  {
    id: "juniper",
    nameAr: "العرعر",
    nameEn: "Juniper",
    scientificName: "Juniperus phoenicea",
    otherNames: { ar: ["عَرعر", "نُبهل"], en: ["Phoenician juniper"] },
    family: { ar: "الفصيلة السروية (Cupressaceae)", en: "Cupressaceae" },
    category: "kidney",
    image: IMG.juniper,
    description: {
      ar: "شجرة معمرة دائمة الخضرة من الصنوبريات، تنمو ببطء وتعيش لمئات السنين. تشكل غابات العرعر في جنوب الأردن (محمية ضانا والطفيلة) لوحة طبيعية فريدة.",
      en: "Slow-growing evergreen conifer that lives hundreds of years. Forms unique juniper forests in southern Jordan (Dana Reserve and Tafilah)."
    },
    uses: {
      ar: ["مطهر قوي للمسالك البولية وتفتيت الحصى", "طارد للغازات وعلاج عسر الهضم", "تدليك المفاصل للروماتيزم (الزيت)", "علاج الصدفية والأكزيما (قطران العرعر)", "خفض السكر (الثمار)"],
      en: ["Powerful urinary disinfectant, breaks stones", "Gas expeller, treats indigestion", "Joint massage for rheumatism (oil)", "Treats psoriasis and eczema (juniper tar)", "Lowers blood sugar (fruits)"]
    },
    medicalConditions: ["kidney", "urinary", "digestive", "joints", "skin", "diabetes"],
    physicalCharacteristics: {
      shape: { ar: "شجرة بأوراق إبرية صغيرة قاسية خضراء داكنة، ثمار كروية صغيرة شمعية تتحول للأزرق المسود", en: "Tree with small rigid dark-green needle-leaves, small waxy spherical fruits turning blue-black" },
      smell: { ar: "كافورية قوية نفاذة منعشة", en: "Strong, pungent, refreshing camphor scent" },
      taste: { ar: "راتنجي مرّ قليلاً وحريف", en: "Resinous, slightly bitter and pungent" }
    },
    internalUse: {
      ar: "هرس 4-5 ثمرات وغليها في كوب ماء 10 دقائق، يُشرب مرتين يومياً (لا يتجاوز أسبوعين) لتطهير البول.",
      en: "Crush 4-5 berries, boil in cup of water for 10 min, drink twice daily (max 2 weeks) for urinary disinfection."
    },
    externalUse: {
      ar: "حرق أغصان العرعر لتبخير وتطهير البيوت. زيت العرعر المخفف لتدليك المفاصل.",
      en: "Burn juniper branches to fumigate and disinfect homes. Diluted juniper oil for joint massage."
    },
    warnings: { ar: "ممنوع لمرضى الفشل الكلوي أو التهابات الكلى الحادة. ممنوع تماماً للحوامل (يحفز انقباضات الرحم). لا يُشرب لأكثر من أسبوعين متواصلين.", en: "Forbidden for kidney failure or acute kidney inflammation. Strictly forbidden for pregnant women (stimulates uterine contractions). Do not drink for more than 2 consecutive weeks." },
    toxicity: "moderate",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: true, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "4-5 ثمرات في كوب ماء، مرتين يومياً، أسبوعين كحد أقصى", en: "4-5 berries per cup, twice daily, max 2 weeks" },
    preparation: { ar: "هرس وغلي الثمار", en: "Crush and boil berries" },
    activeCompounds: ["Pinene", "Cedrol", "Resin compounds", "Glycosides", "Vitamin C"],
    pubchemCid: 6549,
    harvestSeason: { ar: "الأوراق: طوال العام، الثمار: الخريف والشتاء", en: "Leaves: year-round, Fruits: Autumn and Winter" },
    region: { ar: "الطفيلة، الشوبك، البتراء، محمية ضانا، عجلون", en: "Tafilah, Shobak, Petra, Dana Reserve, Ajloun" }
  },
  {
    id: "sarcopoterium",
    nameAr: "البلان",
    nameEn: "Thorny Burnet",
    scientificName: "Sarcopoterium spinosum",
    otherNames: { ar: ["نتش", "قندول", "بلان الجبل"], en: ["Thorny burnet", "Spiny burnet"] },
    family: { ar: "الفصيلة الوردية (Rosaceae)", en: "Rosaceae" },
    category: "general",
    image: IMG.sarcopoterium,
    description: {
      ar: "نبات شجيري شوكي معمر ينمو على شكل كرات شوكية متداخلة. يحمي التربة من الانجراف ويوفر مأوى للطيور. أحد أهم النباتات الشعبية لعلاج السكري في الأردن.",
      en: "Thorny perennial shrub growing as interlocking spiny balls. Protects soil from erosion and shelters birds. One of Jordan's most important folk diabetes remedies."
    },
    uses: {
      ar: ["علاج السكري (الجذور)", "تفتيت حصى الكلى ومدر للبول", "علاج الإسهال المزمن", "غرغرة لشد اللثة", "مغطس لآلام النقرس والروماتيزم"],
      en: ["Diabetes treatment (roots)", "Breaks kidney stones, diuretic", "Treats chronic diarrhea", "Gum-tightening gargle", "Soak for gout and rheumatism pain"]
    },
    medicalConditions: ["diabetes", "kidney", "digestive", "joints"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة كروية شوكية، سيقان بيضاء رمادية متفرعة معقدة، أوراق صغيرة جداً تتساقط في الصيف", en: "Spherical thorny shrub, branched gray-white complex stems, very small leaves shed in summer" },
      smell: { ar: "ترابية خشبية", en: "Earthy woody" },
      taste: { ar: "مرّ وقابض جداً", en: "Very bitter and astringent" }
    },
    internalUse: {
      ar: "تنظيف الجذور وتقطيعها وغليها في الماء حتى يصبح بنياً داكناً. يُشرب فنجان صغير يومياً للسكري.",
      en: "Clean and chop roots, boil in water until dark brown. Drink small cup daily for diabetes."
    },
    externalUse: {
      ar: "مغلي الأوراق والأغصان كغسول للجروح والتقرحات الصعبة لسرعة الالتئام.",
      en: "Decoction of leaves and twigs as wash for difficult wounds and ulcers for fast healing."
    },
    warnings: { ar: "⚠️ حذر شديد لمرضى السكري الذين يأخذون الأنسولين أو أدوية كيماوية، قد يسبب هبوطاً حاداً. الاستخدام المطول قد يجهد الكبد.", en: "⚠️ Strong caution for diabetics on insulin or chemical drugs; may cause severe drop. Prolonged use may stress liver." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "فنجان صغير من مغلي الجذور يومياً", en: "Small cup of root decoction daily" },
    preparation: { ar: "غلي الجذور حتى يصبح الماء بنياً", en: "Boil roots until water turns brown" },
    activeCompounds: ["Tannins", "Flavonoids", "Triterpenes"],
    harvestSeason: { ar: "الجذور: الخريف والشتاء، الأوراق: الربيع", en: "Roots: Autumn-Winter, Leaves: Spring" },
    region: { ar: "إربد، عجلون، جبال الشراة، الطفيلة", en: "Irbid, Ajloun, Sharah mountains, Tafilah" }
  },
  {
    id: "paronychia",
    nameAr: "الدريهمة",
    nameEn: "Silver Whitlow-wort",
    scientificName: "Paronychia argentea",
    otherNames: { ar: ["حشيشة الفضة", "رجل الدجاجة", "المذهبة", "الفضية"], en: ["Silver whitlow-wort", "Algerian tea"] },
    family: { ar: "الفصيلة القرنفلية (Caryophyllaceae)", en: "Caryophyllaceae" },
    category: "kidney",
    image: IMG.paronychia,
    description: {
      ar: "نبات عشبي زاحف بأوراق صغيرة مغطاة بحراشف فضية لامعة تشبه الدراهم. مصنفة شعبياً 'صديقة الكلى' لقدرتها الفائقة على غسل الكلى وطرد الترسبات.",
      en: "Creeping herb with small leaves covered in shiny silver scales like coins. Folk-renowned 'friend of the kidney' for exceptional kidney-washing and deposit-flushing power."
    },
    uses: {
      ar: ["مدر بولي قوي وتنظيف الكلى", "تفتيت حصى المسالك البولية", "تخفيف التهاب البروستاتا", "تنقية الدم وطرد السموم", "تطهير القروح الجلدية (خارجياً)"],
      en: ["Strong diuretic, kidney cleansing", "Breaks urinary stones", "Eases prostatitis", "Blood purifier, toxin removal", "Disinfects skin ulcers (external)"]
    },
    medicalConditions: ["kidney", "urinary", "prostate", "blood", "skin"],
    physicalCharacteristics: {
      shape: { ar: "نبتة زاحفة، سيقان رقيقة، أوراق صغيرة تختبئ تحت حراشف فضية لامعة", en: "Creeping plant, thin stems, small leaves hidden under shiny silver scales" },
      smell: { ar: "بدون رائحة مميزة", en: "No distinctive scent" },
      taste: { ar: "عادي مع لمحة مرارة خفيفة", en: "Plain with hint of bitterness" }
    },
    internalUse: {
      ar: "غسل العشبة ووضعها في ماء مغلي 10 دقائق (نقع لا غلي) حتى يصفر الماء. كوب إلى كوبين يومياً.",
      en: "Wash the herb, place in boiling water for 10 min (steep, not boil) until water yellows. 1-2 cups daily."
    },
    externalUse: {
      ar: "غالباً تُخلط مع شعر الذرة أو رجل الحمامة كخلطة كلى أردنية شعبية.",
      en: "Often mixed with corn silk or pellitory as Jordanian folk kidney blend."
    },
    warnings: { ar: "آمنة بشكل عام. تجنبها مع انسداد المجاري البولية الكامل. اشرب كميات وافرة من الماء عند استخدامها.", en: "Generally safe. Avoid with complete urinary blockage. Drink plenty of water when using." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "كوب إلى كوبين يومياً", en: "1-2 cups daily" },
    preparation: { ar: "نقع لمدة 10 دقائق", en: "Steep for 10 minutes" },
    activeCompounds: ["Flavonoids", "Saponins", "Organic acids"],
    harvestSeason: { ar: "آذار - حزيران", en: "March - June" },
    region: { ar: "جبال عمان، البلقاء، السلط، مأدبا، الكرك", en: "Amman mountains, Balqa, Salt, Madaba, Karak" }
  },
  {
    id: "milkthistle",
    nameAr: "شوك الجمل",
    nameEn: "Milk Thistle",
    scientificName: "Silybum marianum",
    otherNames: { ar: ["السلبين", "مريمي", "الخرشف البري", "الشوك الحليبي"], en: ["Milk thistle", "Mary thistle"] },
    family: { ar: "الفصيلة المركبة (Asteraceae)", en: "Asteraceae" },
    category: "liver",
    image: IMG.milkthistle,
    description: {
      ar: "نبات شوكي ضخم بأوراق خضراء عريضة موشحة بعروق بيضاء حليبية وأزهار بنفسجية. يحتوي على السيليمارين، أقوى مضاد طبيعي لحماية وترميم الكبد في العالم.",
      en: "Massive thorny plant with broad green leaves veined with milky white and purple flowers. Contains silymarin, the world's strongest natural liver protector and regenerator."
    },
    uses: {
      ar: ["علاج تليف الكبد والتهاب الكبد الوبائي والدهون", "تنقية الدم من السموم والمعادن الثقيلة", "صحة المرارة ومنع الحصى", "حماية الكبد لمرضى السرطان", "علاج الأكزيما والصدفية"],
      en: ["Treats cirrhosis, hepatitis, fatty liver", "Blood detoxification from toxins and heavy metals", "Gallbladder health, prevents stones", "Liver protection for cancer patients", "Treats eczema and psoriasis"]
    },
    medicalConditions: ["liver", "blood", "skin"],
    physicalCharacteristics: {
      shape: { ar: "نبات حتى مترين، أوراق كبيرة شائكة ببقع بيضاء، زهرة كروية بنفسجية", en: "Plant up to 2m, large thorny leaves with white spots, spherical purple flower" },
      smell: { ar: "ليس له رائحة نفاذة", en: "Not strongly scented" },
      taste: { ar: "أوراق كالخس، بذور زيتية مرة قليلاً", en: "Leaves like lettuce, seeds oily slightly bitter" }
    },
    internalUse: {
      ar: "طحن البذور السوداء وأخذ ملعقة صغيرة يومياً مع العسل أو غليها كشاي. الكبسولات أكثر فعالية لأن السيليمارين لا يذوب جيداً في الماء.",
      en: "Grind black seeds, take 1 tsp daily with honey or boil as tea. Capsules more effective because silymarin doesn't dissolve well in water."
    },
    externalUse: {
      ar: "في القرى تُقشر السيقان الغضة في الربيع وتؤكل طازجة كالعكوب.",
      en: "In villages, peel young stems in spring and eat fresh like 'akkoub'."
    },
    warnings: { ar: "آمن جداً. قد يسبب تأثيراً مُسهلاً طفيفاً في البداية. حذر مع حساسية الفصيلة المركبة. استشر الطبيب للحوامل والمرضعات.", en: "Very safe. May cause mild laxative effect initially. Caution with Asteraceae allergy. Consult doctor if pregnant or breastfeeding." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من البذور المطحونة يومياً", en: "1 tsp ground seeds daily" },
    preparation: { ar: "طحن البذور مع العسل أو ككبسولات", en: "Grind seeds with honey or as capsules" },
    activeCompounds: ["Silymarin", "Silybin", "Silydianin", "Omega-3", "Vitamin E"],
    pubchemCid: 5213,
    harvestSeason: { ar: "البذور: آب - أيلول", en: "Seeds: August - September" },
    region: { ar: "مأدبا، إربد، المفرق، البادية الوسطى", en: "Madaba, Irbid, Mafraq, central badia" }
  },
  {
    id: "oleander",
    nameAr: "الدفلة",
    nameEn: "Oleander",
    scientificName: "Nerium oleander",
    otherNames: { ar: ["ورد الحمار", "دفلى", "سمّ الحمار"], en: ["Oleander", "Rose laurel"] },
    family: { ar: "الفصيلة الدفلية (Apocynaceae)", en: "Apocynaceae" },
    category: "general",
    image: IMG.oleander,
    description: {
      ar: "⚠️ شجيرة دائمة الخضرة شديدة السمية. كل أجزائها قاتلة (الأوراق، الأزهار، الجذور، حتى الدخان). تنمو في الوديان وتُزرع كزينة في الشوارع. تحتوي على الأوليندرين الذي يؤثر على القلب.",
      en: "⚠️ Highly toxic evergreen shrub. All parts are deadly (leaves, flowers, roots, even smoke). Grows in valleys and is planted decoratively along streets. Contains oleandrin which affects the heart."
    },
    uses: {
      ar: ["⚠️ ممنوع الاستخدام المنزلي نهائياً", "علاج اضطرابات القلب (في المختبرات الدوائية فقط)", "مبيد طبيعي للحشرات والقوارض", "علاج الجرب (تاريخياً، خطر جداً)"],
      en: ["⚠️ Domestic use absolutely forbidden", "Heart rhythm drugs (pharmaceutical labs only)", "Natural insect/rodent killer", "Scabies (historically, very dangerous)"]
    },
    medicalConditions: [],
    physicalCharacteristics: {
      shape: { ar: "أوراق رمحية طويلة قاسية تشبه الزيتون، أزهار في عناقيد بألوان وردي/أحمر/أبيض/أصفر", en: "Long rigid lance-shaped leaves like olive, flowers in clusters in pink/red/white/yellow" },
      smell: { ar: "عطرية خفيفة", en: "Lightly fragrant" },
      taste: { ar: "مرّ جداً ولاذع (وسيلة دفاع)", en: "Very bitter and acrid (defense)" }
    },
    warnings: { ar: "🚨 تحذير قاتل: نبتة قاتلة. ممنوع لمس أو أكل أي جزء. لا تحرق أوراقها (دخان سام). أبعد الأطفال والحيوانات. لا تشرب من ماء وقعت فيه أوراقها.", en: "🚨 Lethal warning: Deadly plant. Do not touch or ingest any part. Do not burn its leaves (toxic smoke). Keep children and animals away. Do not drink water it has fallen in." },
    toxicity: "toxic",
    contraindications: { pregnant: true, diabetes: true, hypertension: true, kidneyDisease: true, heartDisease: true, children: true, breastfeeding: true },
    dosage: { ar: "🚫 لا يُستخدم منزلياً تحت أي ظرف", en: "🚫 Never use domestically under any circumstance" },
    preparation: { ar: "🚫 ممنوع تحضيره في المنزل", en: "🚫 Forbidden to prepare at home" },
    activeCompounds: ["Oleandrin", "Neriine", "Cardiac glycosides"],
    pubchemCid: 11617562,
    isToxic: true,
    harvestSeason: { ar: "تزهر في الربيع والصيف (لا تجمع)", en: "Blooms Spring-Summer (do not collect)" },
    region: { ar: "وادي شعيب، الأغوار، العقبة، الشوارع الرئيسية", en: "Wadi Shoaib, Ghor, Aqaba, main streets" }
  },
  {
    id: "vitex",
    nameAr: "كف مريم",
    nameEn: "Chaste Tree",
    scientificName: "Vitex agnus-castus",
    otherNames: { ar: ["شجرة العفة", "فلفل الرهبان", "مديد", "أصابع العذراء"], en: ["Chaste tree", "Monk's pepper", "Vitex"] },
    family: { ar: "الفصيلة اللويزية (Verbenaceae)", en: "Verbenaceae" },
    category: "women",
    image: IMG.vitex,
    description: {
      ar: "شجيرة معمرة تنمو في مجاري الوديان الجافة. بذورها وأوراقها تُستخدم على نطاق واسع في عطارة الأردن لتنظيم هرمونات المرأة وعلاج اضطرابات الدورة الشهرية.",
      en: "Perennial shrub growing in dry valley channels. Its seeds and leaves are widely used in Jordanian herbalism for regulating women's hormones and menstrual disorders."
    },
    uses: {
      ar: ["تنظيم الهرمونات (بروجسترون وإستروجين)", "علاج متلازمة ما قبل الدورة (PMS)", "تنظيم الدورة الشهرية", "علاج حب الشباب الهرموني", "تخفيف آلام الثدي", "تسهيل الولادة (تراثياً)"],
      en: ["Hormone regulation (progesterone, estrogen)", "Treats PMS", "Regulates menstrual cycle", "Treats hormonal acne", "Relieves breast pain", "Eases childbirth (traditionally)"]
    },
    medicalConditions: ["women", "hormonal", "skin"],
    physicalCharacteristics: {
      shape: { ar: "أوراق مركبة كأصابع اليد خضراء داكنة من فوق فضية من تحت، أزهار بنفسجية في سنابل، ثمار كروية بنية مسودة", en: "Compound finger-like leaves dark green above silver below, purple flowers in spikes, dark brown spherical fruits" },
      smell: { ar: "عطرية نفاذة منعشة", en: "Pungent refreshing aromatic" },
      taste: { ar: "مرّ قليلاً وحار يشبه الفلفل", en: "Slightly bitter and pepper-like spicy" }
    },
    internalUse: {
      ar: "سحق ملعقة صغيرة من البذور في كوب ماء مغلي 10-15 دقيقة، يُشرب من شهر إلى 3 أشهر للنتائج الهرمونية.",
      en: "Crush 1 tsp seeds in cup of boiling water for 10-15 min, drink for 1-3 months for hormonal results."
    },
    externalUse: {
      ar: "تراثياً: توضع النبتة المجففة في وعاء ماء بجانب المرأة عند الطلق رمزياً لتسهيل الولادة.",
      en: "Traditionally: place dried plant in water vessel beside woman during labor symbolically to ease childbirth."
    },
    warnings: { ar: "⚠️ ممنوع تماماً أثناء الحمل (إلا وقت الولادة بإشراف). لا يُستخدم مع أدوية منع الحمل الهرمونية أو التلقيح الاصطناعي. قد يقلل إدرار الحليب.", en: "⚠️ Strictly forbidden during pregnancy (except labor under supervision). Do not use with hormonal contraceptives or IVF. May reduce milk supply." },
    toxicity: "moderate",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة من البذور في كوب ماء يومياً", en: "1 tsp seeds per cup daily" },
    preparation: { ar: "سحق ونقع البذور في ماء مغلي", en: "Crush and steep seeds in boiling water" },
    activeCompounds: ["Iridoid glycosides", "Aucubin", "Agnuside", "Diterpenes", "Flavonoids"],
    pubchemCid: 442438,
    harvestSeason: { ar: "أيلول - تشرين الأول", en: "September - October" },
    region: { ar: "الأغوار، وادي شعيب، البلقاء، الجنوب", en: "Ghor, Wadi Shoaib, Balqa, south" }
  },
  {
    id: "knotgrass",
    nameAr: "عصا الراعي",
    nameEn: "Knotgrass",
    scientificName: "Polygonum aviculare",
    otherNames: { ar: ["قرضب", "بطباط", "حشيشة الأوجاع", "حشيشة العقد"], en: ["Knotgrass", "Knotweed"] },
    family: { ar: "الفصيلة البطباطية (Polygonaceae)", en: "Polygonaceae" },
    category: "kidney",
    image: IMG.cyclamen,
    description: {
      ar: "نبات زاحف بسيقان طويلة مفصلية تشبه العقد. تحمل دهس الأقدام بشكل مذهل، تنمو في الممرات والحقول وحتى شقوق الأرصفة. تُستخدم لوقف النزيف وتنظيف الكلى.",
      en: "Creeping plant with long jointed stems like knots. Remarkably foot-traffic-tolerant, grows in paths, fields and even pavement cracks. Used to stop bleeding and cleanse kidneys."
    },
    uses: {
      ar: ["وقف نزيف الجروح والرعاف ونزيف اللثة", "مدر للبول وطرد الرمل من الكلى", "علاج السعال المزمن والتهاب القصبات", "خفض السكر شعبياً", "تطهير الجروح الملوثة"],
      en: ["Stops wound, nose and gum bleeding", "Diuretic, expels kidney sand", "Treats chronic cough and bronchitis", "Lowers sugar (folk)", "Disinfects contaminated wounds"]
    },
    medicalConditions: ["bleeding", "kidney", "respiratory", "wounds"],
    physicalCharacteristics: {
      shape: { ar: "سيقان زاحفة رقيقة مفصلية، أوراق صغيرة بيضاوية، أزهار مجهرية وردية أو خضراء", en: "Thin jointed creeping stems, small oval leaves, microscopic pink or green flowers" },
      smell: { ar: "بدون رائحة", en: "No scent" },
      taste: { ar: "عشبي قابض ومرّ قليلاً", en: "Astringent herbaceous, slightly bitter" }
    },
    internalUse: {
      ar: "ملعقة كبيرة من العشبة المجففة في كوب ماء مغلي 5 دقائق، يُشرب مرتين يومياً للمسالك أو الصدر.",
      en: "1 tbsp dried herb in boiling water for 5 min, twice daily for tract or chest."
    },
    externalUse: {
      ar: "للرعاف: هرس الأوراق الطازجة وعصرها على قطنة في الأنف. للجروح: مغلي العشبة كغسول.",
      en: "Nosebleed: crush fresh leaves, squeeze on cotton in nose. Wounds: herb decoction as wash."
    },
    warnings: { ar: "حذر لمن يعاني من مشاكل التجلط أو يأخذ أدوية مسيلة للدم. تجنبها أثناء الحمل.", en: "Caution for clotting issues or those on blood thinners. Avoid during pregnancy." },
    toxicity: "safe",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة كبيرة في كوب ماء، مرتين يومياً", en: "1 tbsp per cup, twice daily" },
    preparation: { ar: "غلي قصير أو نقع", en: "Brief boil or steep" },
    activeCompounds: ["Silicic acid", "Tannins", "Flavonoids", "Mucilage"],
    harvestSeason: { ar: "نيسان - تشرين الأول", en: "April - October" },
    region: { ar: "كل أنحاء الأردن، عمان، الزرقاء، إربد، شقوق الأرصفة", en: "All Jordan, Amman, Zarqa, Irbid, pavement cracks" }
  },
  {
    id: "galangal",
    nameAr: "الخولنجان",
    nameEn: "Galangal",
    scientificName: "Alpinia officinarum",
    otherNames: { ar: ["الخولنجان الصغير", "القسط العربي"], en: ["Lesser galangal"] },
    family: { ar: "الفصيلة الزنجبيلية (Zingiberaceae)", en: "Zingiberaceae" },
    category: "digestive",
    image: IMG.alpinia,
    description: {
      ar: "نبات معمر من الفصيلة الزنجبيلية. أصله جنوب شرق آسيا لكنه دخل الطب الأردني عبر طرق التجارة منذ قرون. يُستخدم كتوابل وعلاج معاً.",
      en: "Perennial from ginger family. Originally from Southeast Asia but entered Jordanian medicine via trade routes centuries ago. Used as both spice and remedy."
    },
    uses: {
      ar: ["علاج الغازات والانتفاخ وعسر الهضم", "طارد للبلغم وعلاج البرد والتهاب الحلق", "تنشيط الدورة الدموية وتدفئة الجسم", "تخفيف آلام الروماتيزم", "منشط عام للذاكرة والطاقة"],
      en: ["Treats gas, bloating, indigestion", "Expectorant, treats cold and sore throat", "Stimulates circulation, warms body", "Relieves rheumatism pain", "General memory and energy tonic"]
    },
    medicalConditions: ["digestive", "respiratory", "circulation", "joints"],
    physicalCharacteristics: {
      shape: { ar: "جذور عقدية صلبة بنية محمرة من الخارج وردية من الداخل، سيقان طويلة وأوراق رمحية", en: "Rigid knotty roots, reddish-brown outside, pink inside, tall stems and lance-shaped leaves" },
      smell: { ar: "عطرية تشبه الزنجبيل والصنوبر مع لمحة هيل", en: "Aromatic like ginger and pine with cardamom hint" },
      taste: { ar: "حار لاذع جداً (أقوى من الزنجبيل)", en: "Very pungent and hot (stronger than ginger)" }
    },
    internalUse: {
      ar: "نقع قطع من الجذور الجافة (أو ملعقة من المسحوق) في ماء مغلي 10 دقائق مع العسل، يُشرب دافئاً للبرد.",
      en: "Steep dried root pieces (or 1 tsp powder) in boiling water for 10 min with honey, drink warm for cold."
    },
    externalUse: {
      ar: "زيت الخولنجان لتدليك العضلات المجهدة وآلام الظهر.",
      en: "Galangal oil for tired muscle and back pain massage."
    },
    warnings: { ar: "تجنبه مع قرحة المعدة أو الحموضة الزائدة. حذر للحوامل بجرعات كبيرة. حذر مع حصى المرارة.", en: "Avoid with stomach ulcers or excess acidity. Caution for pregnant in large doses. Caution with gallstones." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من المسحوق في كوب ماء", en: "1 tsp powder per cup" },
    preparation: { ar: "نقع الجذور في ماء مغلي مع العسل", en: "Steep roots in boiling water with honey" },
    activeCompounds: ["Eugenol", "Cineole", "Galangol", "Flavonoids"],
    pubchemCid: 5281855,
    harvestSeason: { ar: "الجذور: الخريف", en: "Roots: Autumn" },
    region: { ar: "محلات العطارة (مستورد)، الأغوار (بيوت بلاستيكية)", en: "Herbal shops (imported), Ghor (greenhouses)" }
  },
  {
    id: "horsetail",
    nameAr: "ذنب الخيل",
    nameEn: "Horsetail",
    scientificName: "Equisetum arvense",
    otherNames: { ar: ["كنباث الحقول", "ذيل الفرس", "أذناب الخيل"], en: ["Horsetail", "Field horsetail"] },
    family: { ar: "الفصيلة الكنباثية (Equisetaceae)", en: "Equisetaceae" },
    category: "hair",
    image: IMG.equisetum,
    description: {
      ar: "نبات لا زهري معمر بسيقان مجوفة مفصلية تشبه ذيل الحصان. ينمو حول المياه. غني بالسيليكا، أقوى منشط طبيعي للشعر والأظافر والعظام.",
      en: "Non-flowering perennial with hollow jointed stems like a horse's tail. Grows around water. Rich in silica, the strongest natural booster for hair, nails and bones."
    },
    uses: {
      ar: ["تقوية الشعر والأظافر ومنع التساقط", "زيادة كثافة العظام والكسور", "مدر بولي قوي وتنظيف الكلى", "وقف النزيف الداخلي البسيط", "تحسين مرونة الجلد"],
      en: ["Strengthens hair, nails, prevents loss", "Increases bone density, fractures", "Strong diuretic, kidney cleansing", "Stops mild internal bleeding", "Improves skin elasticity"]
    },
    medicalConditions: ["hair", "bones", "kidney", "skin"],
    physicalCharacteristics: {
      shape: { ar: "سيقان قائمة خضراء مجوفة مفصلية، أوراق دقيقة كالإبر تعطي مظهراً ريشياً", en: "Erect hollow green jointed stems, fine needle-like leaves giving feathery appearance" },
      smell: { ar: "بدون رائحة", en: "No scent" },
      taste: { ar: "عشبي خفيف يميل للملوحة", en: "Mildly herbaceous, salty" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من العشبة المجففة في كوب ماء مغلي 10-15 دقيقة، مرتين يومياً لفترات قصيرة (أسبوعين كحد أقصى).",
      en: "1 tsp dried herb in boiling water for 10-15 min, twice daily for short periods (max 2 weeks)."
    },
    externalUse: {
      ar: "غلي العشبة في الماء 15 دقيقة (لإخراج السيليكا)، تُترك لتبرد وتُستخدم كغسول نهائي للشعر بعد الاستحمام.",
      en: "Boil herb in water 15 min (to extract silica), cool and use as final hair rinse after bath."
    },
    warnings: { ar: "حذر لمرضى الفشل الكلوي (محتوى عالي بالبوتاسيوم). قد يخفض فيتامين B1 (لا تستخدم لأكثر من أسبوعين). حذر لمرضى السكري والقلب.", en: "Caution for kidney failure (high potassium). May deplete vitamin B1 (do not use over 2 weeks). Caution for diabetes and heart patients." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: true, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة في كوب، مرتين يومياً، أسبوعين كحد أقصى", en: "1 tsp per cup, twice daily, max 2 weeks" },
    preparation: { ar: "غلي 15 دقيقة لإخراج السيليكا", en: "Boil 15 min to extract silica" },
    activeCompounds: ["Silica", "Flavonoids", "Potassium", "Manganese", "Niacin"],
    pubchemCid: 24261,
    harvestSeason: { ar: "الربيع وبداية الصيف", en: "Spring and early Summer" },
    region: { ar: "وادي شعيب، وادي السير، عيون الذيب في عجلون، الأغوار", en: "Wadi Shoaib, Wadi Sir, Ein al-Dhib in Ajloun, Ghor" }
  },
  {
    id: "melissa",
    nameAr: "المليسا",
    nameEn: "Lemon Balm",
    scientificName: "Melissa officinalis",
    otherNames: { ar: ["ترنجان", "حشيشة النحل", "نعناع الليمون"], en: ["Lemon balm", "Bee balm"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "nerve",
    image: IMG.melissa,
    description: {
      ar: "نبات معمر من فصيلة النعناع برائحة ليمونية منعشة تجذب النحل بقوة (المليسا = نحلة العسل). يُزرع في حدائق المرتفعات الأردنية لخصائصه المهدئة.",
      en: "Mint-family perennial with refreshing lemony scent strongly attracting bees (Melissa = honeybee). Cultivated in Jordanian highland gardens for calming properties."
    },
    uses: {
      ar: ["تهدئة الأعصاب والأرق والقلق", "علاج القولون العصبي والمغص", "تهدئة خفقان القلب من القلق", "تحسين التركيز والذاكرة", "علاج تقرحات البرد (الهربس)"],
      en: ["Calms nerves, insomnia, anxiety", "Treats IBS and colic", "Calms anxiety palpitations", "Improves focus and memory", "Treats cold sores (herpes)"]
    },
    medicalConditions: ["anxiety", "sleep", "digestive", "heart", "cognition"],
    physicalCharacteristics: {
      shape: { ar: "أوراق خضراء فاتحة بيضاوية مسننة كالنعناع لكن أرق وعروقها أبرز", en: "Light green oval serrated leaves like mint but thinner with more prominent veins" },
      smell: { ar: "ليمونية نفاذة منعشة عند لمس الأوراق", en: "Pungent refreshing lemony when touched" },
      taste: { ar: "لطيف يشبه الليمون مع حلاوة خفيفة", en: "Pleasantly lemony with slight sweetness" }
    },
    internalUse: {
      ar: "ملعقة كبيرة من الأوراق الطازجة أو المجففة في كوب ماء مغلي مغطى 10 دقائق (لا تُغلى)، يُشرب قبل النوم.",
      en: "1 tbsp fresh or dried leaves in covered cup of boiling water for 10 min (do not boil), drink before bed."
    },
    externalUse: {
      ar: "تُضاف بضع أوراق طازجة لإبريق الشاي للنكهة. كمادات منقوع المليسا لتقرحات البرد على الشفاه.",
      en: "Add fresh leaves to tea pot for flavor. Melissa infusion compresses for cold sores on lips."
    },
    warnings: { ar: "حذر لمرضى قصور الغدة الدرقية. توقف عن تناولها قبل أسبوعين من أي عملية جراحية (تزيد مفعول المهدئات).", en: "Caution for hypothyroidism. Stop 2 weeks before any surgery (amplifies sedatives)." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة كبيرة في كوب ماء قبل النوم", en: "1 tbsp per cup before bed" },
    preparation: { ar: "نقع 10 دقائق في ماء مغلي (لا غلي)", en: "Steep 10 min in boiling water (do not boil)" },
    activeCompounds: ["Citral", "Citronellal", "Rosmarinic acid", "Flavonoids", "Tannins"],
    pubchemCid: 638011,
    harvestSeason: { ar: "الربيع وبداية الصيف", en: "Spring and early Summer" },
    region: { ar: "عجلون، جرش، السلط، حدائق عمان", en: "Ajloun, Jerash, Salt, Amman gardens" }
  },
  {
    id: "chrysanthemum",
    nameAr: "الأقحوان",
    nameEn: "Crown Daisy",
    scientificName: "Glebionis coronaria / Chrysanthemum coronarium",
    otherNames: { ar: ["الربيان", "البهار", "زهرة الذهب", "الأقحوان التاجي"], en: ["Crown daisy", "Garland chrysanthemum"] },
    family: { ar: "الفصيلة المركبة (Asteraceae)", en: "Asteraceae" },
    category: "respiratory",
    image: IMG.chamomile,
    description: {
      ar: "نبات حولي ينمو في مختلف الترب الأردنية من السهول إلى حواف الطرق. يشبه البابونج لكن بتلاته أعرض وأزهاره أكبر، يمتاز بقدرته في تخفيف الصداع النصفي.",
      en: "Annual plant growing in various Jordanian soils from plains to roadsides. Similar to chamomile but with broader petals and larger flowers; known for migraine relief."
    },
    uses: {
      ar: ["تخفيف الصداع النصفي والشقيقة", "علاج البرد والسعال والتهاب الحلق", "غسول الوجه للنضارة", "غسول الشعر الفاتح", "تهدئة التشنجات"],
      en: ["Relieves migraines", "Treats colds, cough, sore throat", "Face wash for radiance", "Hair rinse for blonde hair", "Calms spasms"]
    },
    medicalConditions: ["headache", "respiratory", "skin"],
    physicalCharacteristics: {
      shape: { ar: "أوراق مفصصة، أزهار صفراء أو بيضاء بمركز أصفر، بتلات عريضة", en: "Lobed leaves, yellow or white flowers with yellow center, broad petals" },
      smell: { ar: "عطرية أقوى من البابونج", en: "More pungent than chamomile" },
      taste: { ar: "عطري يميل للمرارة", en: "Aromatic, slightly bitter" }
    },
    internalUse: {
      ar: "3-5 أزهار مجففة في كوب ماء مغلي مغطى 10 دقائق، تُشرب دافئة مع العسل للصداع وتطهير الصدر.",
      en: "3-5 dried flowers in covered cup of boiling water for 10 min, drink warm with honey for headache and chest."
    },
    externalUse: {
      ar: "مغلي بارد كغسول للوجه للنضارة. شطف للشعر الفاتح للمعان. الأوراق الغضة قبل الإزهار في السلطات.",
      en: "Cool decoction face wash for radiance. Rinse for blonde hair for shine. Young leaves before flowering in salads."
    },
    warnings: { ar: "حذر لمن يعاني حساسية الفصيلة المركبة. تجنب الجرعات الكبيرة للحوامل (تقلصات رحمية). قد يتداخل مع مسيلات الدم.", en: "Caution for Asteraceae allergy. Avoid large doses in pregnancy (uterine contractions). May interact with blood thinners." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "3-5 أزهار في كوب ماء", en: "3-5 flowers per cup" },
    preparation: { ar: "نقع 10 دقائق مع العسل", en: "Steep 10 min with honey" },
    activeCompounds: ["Sesquiterpene lactones", "Flavonoids", "Vitamin C", "Potassium"],
    pubchemCid: 442356,
    harvestSeason: { ar: "الربيع", en: "Spring" },
    region: { ar: "السهول وحواف الطرق في كل أنحاء الأردن", en: "Plains and roadsides throughout Jordan" }
  },
  {
    id: "anemone",
    nameAr: "شقائق النعمان",
    nameEn: "Crown Anemone",
    scientificName: "Anemone coronaria",
    otherNames: { ar: ["الدحنون", "الحنون", "شقيق", "زهر الدم"], en: ["Crown anemone", "Wind flower"] },
    family: { ar: "الفصيلة الحوذانية (Ranunculaceae)", en: "Ranunculaceae" },
    category: "nerve",
    image: IMG.poppy,
    description: {
      ar: "نبات حولي يظهر في الأردن مع دفء الربيع. زهرة حمراء قانية ببتلات رقيقة وأسدية سوداء. تختلف عن الخشخاش رغم التشابه (لا تحتوي على المخدرات).",
      en: "Annual plant appearing in Jordan with spring warmth. Bright red flower with delicate petals and black stamens. Different from poppy despite resemblance (no opiates)."
    },
    uses: {
      ar: ["علاج الأرق والتوتر (مهدئ خفيف)", "علاج السعال الديكي وتشنج القصبات", "تسكين آلام المفاصل والنقرس", "توريد البشرة والشفاه", "خافض للحرارة"],
      en: ["Treats insomnia and stress (mild sedative)", "Whooping cough and bronchial spasm", "Joint and gout pain", "Lip and skin tinting", "Fever reducer"]
    },
    medicalConditions: ["sleep", "respiratory", "joints", "fever"],
    physicalCharacteristics: {
      shape: { ar: "زهرة وحيدة على ساق طويلة، 5-8 بتلات حمراء قانية رقيقة، مركز أسود كثيف بالأسدية", en: "Single flower on long stalk, 5-8 deep red delicate petals, dense black stamen center" },
      smell: { ar: "بدون رائحة عطرية واضحة", en: "No clear fragrance" },
      taste: { ar: "مرّ قليلاً ولاذع", en: "Slightly bitter and pungent" }
    },
    internalUse: {
      ar: "تجفيف البتلات الحمراء جيداً، نقع ملعقة صغيرة من المسحوق في كوب ماء مغلي 5 دقائق، يُشرب قبل النوم.",
      en: "Dry red petals well, steep 1 tsp powder in boiling water for 5 min, drink before bed."
    },
    externalUse: {
      ar: "خلط البتلات المطحونة مع الحناء للون أحمر متوهج للشعر. خلطها مع الفازلين لتوريد الشفاه.",
      en: "Mix ground petals with henna for glowing red hair color. Mix with vaseline for lip tint."
    },
    warnings: { ar: "⚠️ النبات الطازج (الأخضر) مهيج للجلد والأمعاء. استخدم المجفف فقط داخلياً. ممنوع للحوامل والمرضعات. لا تفرط في الجرعة.", en: "⚠️ Fresh (green) plant irritates skin and gut. Use dried only internally. Forbidden for pregnant and breastfeeding. Do not overdose." },
    toxicity: "moderate",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة من البتلات المجففة قبل النوم", en: "1 tsp dried petals before bed" },
    preparation: { ar: "نقع البتلات المجففة في ماء مغلي", en: "Steep dried petals in boiling water" },
    activeCompounds: ["Anthocyanins", "Protoanemonin", "Tannins"],
    harvestSeason: { ar: "شباط - آذار (ذروة التفتح)", en: "February - March (peak bloom)" },
    region: { ar: "إربد، مادبا، السلط، أم قيس", en: "Irbid, Madaba, Salt, Umm Qais" }
  },
  {
    id: "adiantum",
    nameAr: "كزبرة البئر",
    nameEn: "Maidenhair Fern",
    scientificName: "Adiantum capillus-veneris",
    otherNames: { ar: ["شعر الأرض", "شعر الجياد", "الساق الأسود", "برشاوشان"], en: ["Maidenhair fern", "Venus hair"] },
    family: { ar: "الفصيلة الرهطية (Pteridaceae)", en: "Pteridaceae" },
    category: "hair",
    image: IMG.adiantum,
    description: {
      ar: "نبات سرخسي معمر لا يزهر، رقيق جداً، ينمو فقط في الأماكن الظليلة الرطبة. يرتبط في الأردن بجلسات الينابيع والوديان العميقة. اسمه الفارسي يعني 'دواء الصدر'.",
      en: "Non-flowering perennial fern, very delicate, grows only in moist shaded places. Linked in Jordan to spring and deep valley sites. Its Persian name means 'chest medicine'."
    },
    uses: {
      ar: ["علاج الربو والسعال الديكي والتهاب القصبات", "تقوية الشعر ومنع التساقط (الأشهر)", "علاج القشرة وتلميع الشعر", "تنظيم الدورة الشهرية", "تفتيت حصى الكلى"],
      en: ["Treats asthma, whooping cough, bronchitis", "Strengthens hair, prevents loss (most famous)", "Treats dandruff, adds shine", "Regulates menstruation", "Breaks kidney stones"]
    },
    medicalConditions: ["respiratory", "hair", "women", "kidney"],
    physicalCharacteristics: {
      shape: { ar: "سيقان رفيعة سوداء لامعة كالشعر، أوراق صغيرة رقيقة مروحية الشكل خضراء فاتحة", en: "Thin shiny black hair-like stems, small delicate fan-shaped light green leaves" },
      smell: { ar: "ندى وتربة رطبة", en: "Dew and damp earth" },
      taste: { ar: "عشبي خفيف بمرارة بسيطة", en: "Mildly herbaceous with slight bitterness" }
    },
    internalUse: {
      ar: "ملعقة كبيرة من الأوراق الجافة في كوب ماء مغلي 15 دقيقة، يُصفى ويُشرب مع العسل لطرد البلغم.",
      en: "1 tbsp dried leaves in boiling water for 15 min, strain and drink with honey to expel phlegm."
    },
    externalUse: {
      ar: "غلي العشبة 10 دقائق، تركها تبرد وتصفيتها، تدليك فروة الرأس بعد الاستحمام، تركها نصف ساعة قبل الشطف.",
      en: "Boil herb 10 min, cool and strain, massage scalp after bath, leave half hour before rinsing."
    },
    warnings: { ar: "ممنوعة تماماً للحوامل (تحفز انقباضات الرحم وقد تؤدي للإجهاض). مراقبة السكر لمرضى السكري. الإفراط قد يهيج المعدة.", en: "Strictly forbidden for pregnant women (stimulates uterine contractions, abortion risk). Monitor sugar in diabetics. Excess may irritate stomach." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة كبيرة من الأوراق الجافة في كوب", en: "1 tbsp dried leaves per cup" },
    preparation: { ar: "نقع 15 دقيقة في ماء مغلي مع العسل", en: "Steep 15 min in boiling water with honey" },
    activeCompounds: ["Mucilage", "Flavonoids", "Tannins", "Essential oils"],
    harvestSeason: { ar: "الربيع وبداية الصيف", en: "Spring and early Summer" },
    region: { ar: "وادي شعيب، وادي السير، عجلون (وادي الطواحين)، حمامات ماعين", en: "Wadi Shoaib, Wadi Sir, Ajloun (Wadi al-Tawahin), Ma'in Hot Springs" }
  },
  {
    id: "scolymus",
    nameAr: "المرار",
    nameEn: "Golden Thistle",
    scientificName: "Scolymus hispanicus",
    otherNames: { ar: ["شويكة", "سكوليمس", "مرار الجبل"], en: ["Golden thistle", "Spanish oyster thistle"] },
    family: { ar: "الفصيلة المركبة (Asteraceae)", en: "Asteraceae" },
    category: "liver",
    image: IMG.scolymus,
    description: {
      ar: "نبات شوكي بمرارة شديدة وأزهار صفراء ذهبية. يعشقه النحل في الأردن وينتج منه عسل طبي من أجود الأنواع. يحتوي على الإنولين المفيد للسكري والأمعاء.",
      en: "Thorny plant with extreme bitterness and golden yellow flowers. Beloved by Jordanian bees, producing finest medicinal honey. Contains inulin beneficial for diabetes and gut."
    },
    uses: {
      ar: ["تنقية الكبد والمرارة وعلاج اليرقان", "مدر للبول وتطهير المسالك", "صديق لمرضى السكري (الإنولين)", "فاتح للشهية والهضم", "مقوي عام في النقاهة"],
      en: ["Liver and gallbladder cleansing, jaundice", "Diuretic, urinary disinfection", "Diabetic-friendly (inulin)", "Appetite and digestion stimulant", "General tonic in convalescence"]
    },
    medicalConditions: ["liver", "diabetes", "appetite", "kidney"],
    physicalCharacteristics: {
      shape: { ar: "سيقان قوية بأوراق مجنحة شائكة، أزهار صفراء ذهبية بين الأشواك", en: "Strong stems with winged thorny leaves, golden yellow flowers between thorns" },
      smell: { ar: "ترابية خفيفة", en: "Light earthy" },
      taste: { ar: "مرّ جداً ولاذع", en: "Very bitter and sharp" }
    },
    internalUse: {
      ar: "ملعقة من الأوراق أو الجذور المجففة في كوب ماء مغلي 5 دقائق، يُشرب فنجان قبل الوجبات لفتح الشهية.",
      en: "1 tsp dried leaves or roots in boiling water for 5 min, small cup before meals to stimulate appetite."
    },
    externalUse: {
      ar: "في القرى تُقشر السيقان الغضة من الأشواك (كالعكوب) وتؤكل طازجة مع الملح أو تطبخ مع البيض.",
      en: "In villages, peel young stems of thorns (like 'akkoub') and eat fresh with salt or cook with eggs."
    },
    warnings: { ar: "استشر الطبيب لمن لديه حصوات كبيرة في المرارة. تجنب الجرعات الكبيرة للحوامل. قد يسبب حساسية لذوي حساسية الأقحوان.", en: "Consult doctor for large gallstones. Avoid large doses in pregnancy. May cause allergy in those with daisy family allergy." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "فنجان صغير قبل الوجبات", en: "Small cup before meals" },
    preparation: { ar: "غلي قصير للأوراق أو الجذور", en: "Brief boil of leaves or roots" },
    activeCompounds: ["Inulin", "Bitter compounds", "Flavonoids", "Potassium", "Calcium"],
    harvestSeason: { ar: "الأوراق والسيقان: شباط - آذار، الأزهار: أيار - حزيران، الجذور: الخريف - الشتاء", en: "Leaves/stems: Feb-Mar, Flowers: May-Jun, Roots: Autumn-Winter" },
    region: { ar: "إربد، عجلون، البلقاء، سهول مأدبا", en: "Irbid, Ajloun, Balqa, Madaba plains" }
  },
  {
    id: "pricklypear",
    nameAr: "الصبّار (التين الشوكي)",
    nameEn: "Prickly Pear",
    scientificName: "Opuntia ficus-indica",
    otherNames: { ar: ["التين الشوكي", "الهندية", "كف الضبع"], en: ["Prickly pear", "Indian fig"] },
    family: { ar: "الفصيلة الصبّارية (Cactaceae)", en: "Cactaceae" },
    category: "digestive",
    image: IMG.pricklypear,
    description: {
      ar: "نبات عصاري بسيقان كالألواح المغطاة بالأشواك، وثماره البيضاوية اللذيذة. يُزرع في إربد والبلقاء وعجلون كحدود زراعية وأصبح مشروعاً اقتصادياً مهماً.",
      en: "Succulent with paddle-like spiny stems and delicious oval fruits. Cultivated in Irbid, Balqa and Ajloun as field borders and now an important economic crop."
    },
    uses: {
      ar: ["علاج الإمساك وتنظيف القولون (الألياف)", "تنظيم السكر في الدم (الألواح)", "خفض الكوليسترول الضار", "إدارة الوزن والشبع", "علاج الحروق وترطيب البشرة (هلام الألواح)"],
      en: ["Treats constipation, cleans colon (fiber)", "Regulates blood sugar (pads)", "Lowers bad cholesterol", "Weight management, satiety", "Treats burns, moisturizes skin (pad gel)"]
    },
    medicalConditions: ["digestive", "diabetes", "cholesterol", "weight", "skin"],
    physicalCharacteristics: {
      shape: { ar: "ألواح بيضاوية مسطحة خضراء بأشواك كبيرة وأخرى مجهرية، أزهار صفراء/برتقالية، ثمار خضراء/صفراء/حمراء", en: "Flat oval green pads with large and microscopic spines, yellow/orange flowers, green/yellow/red fruits" },
      smell: { ar: "ثمار منعشة خفيفة", en: "Lightly refreshing fruits" },
      taste: { ar: "ثمار حلوة مائية منعشة، بذور صلبة", en: "Sweet juicy refreshing fruits, hard seeds" }
    },
    internalUse: {
      ar: "أكل الثمار باردة بعد تقشيرها بحذر. عصير الألواح: تنظيف الألواح الصغيرة من الأشواك تماماً وخلطها مع الماء أو الليمون للسكري.",
      en: "Eat fruits cold after careful peeling. Pad juice: clean young pads of all spines, blend with water or lemon for diabetes."
    },
    externalUse: {
      ar: "زيت بذور الصبار للتجاعيد والهالات السوداء (من أغلى زيوت العالم التجميلية).",
      en: "Cactus seed oil for wrinkles and dark circles (one of world's most expensive cosmetic oils)."
    },
    warnings: { ar: "كميات كبيرة من البذور دون ماء قد تسبب انسداد الأمعاء. الأشواك المجهرية تسبب تهيج جلدي. مرضى السكري راقبوا قياساتكم مع الأدوية.", en: "Large amounts of seeds without water may cause intestinal blockage. Microscopic spines cause skin irritation. Diabetics monitor levels with medications." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ثمرة إلى ثمرتين يومياً، أو كأس عصير الألواح", en: "1-2 fruits daily or pad juice glass" },
    preparation: { ar: "تقشير حذر للثمار، تنظيف كامل للألواح", en: "Careful fruit peeling, complete pad cleaning" },
    activeCompounds: ["Pectin", "Betalains", "Vitamin C, B6", "Magnesium", "Potassium"],
    pubchemCid: 5281079,
    harvestSeason: { ar: "الثمار: تموز - آب، الألواح: طوال العام", en: "Fruits: July-August, Pads: year-round" },
    region: { ar: "إربد (بلما)، السلط، البلقاء، عجلون", en: "Irbid (Bilma), Salt, Balqa, Ajloun" }
  },
  {
    id: "purslane",
    nameAr: "الفرفحينة",
    nameEn: "Purslane",
    scientificName: "Portulaca oleracea",
    otherNames: { ar: ["البقلة", "الرجلة", "بقلة حمقاء"], en: ["Purslane", "Pigweed"] },
    family: { ar: "الفصيلة الرجلية (Portulacaceae)", en: "Portulacaceae" },
    category: "cardiovascular",
    image: IMG.purslane,
    description: {
      ar: "نبات حولي زاحف بسيقان حمراء لينة وأوراق لحمية خضراء. غني جداً بأوميغا 3 (الأعلى بين النباتات الورقية)، يستخدم في الفتوش الأردني وقلاية البقلة الريفية.",
      en: "Annual creeper with soft red stems and fleshy green leaves. Extremely rich in omega-3 (highest among leafy plants), used in Jordanian fattoush and rural 'qalayet baqla'."
    },
    uses: {
      ar: ["خفض الكوليسترول والدهون الثلاثية", "تبريد الجسم وعلاج الحمى والعطش", "علاج الإسهال والتهابات الأمعاء", "تقليل التهاب المفاصل والجلد", "غذاء الذكاء للأطفال"],
      en: ["Lowers cholesterol and triglycerides", "Cools body, treats fever and thirst", "Treats diarrhea and intestinal inflammation", "Reduces joint and skin inflammation", "Brain food for children"]
    },
    medicalConditions: ["heart", "cholesterol", "fever", "digestive", "joints"],
    physicalCharacteristics: {
      shape: { ar: "سيقان زاحفة حمراء ملساء، أوراق سميكة بيضاوية لحمية، أزهار صغيرة صفراء", en: "Smooth red creeping stems, thick fleshy oval leaves, small yellow flowers" },
      smell: { ar: "بدون رائحة نفاذة", en: "No strong scent" },
      taste: { ar: "حامض قليلاً منعش مع لمحة ملحية", en: "Slightly tart, refreshing, slightly salty" }
    },
    internalUse: {
      ar: "تُضاف الأوراق الطازجة للسلطات والفتوش. تطبخ مع البصل وزيت الزيتون والبرغل (قلاية البقلة). عصير أخضر مع الليمون لتنظيف الشرايين.",
      en: "Fresh leaves added to salads and fattoush. Cooked with onion, olive oil, bulgur (qalayet baqla). Green juice with lemon for artery cleansing."
    },
    externalUse: {
      ar: "هرس الأوراق وتطبيقها ككمادات على الحروق البسيطة ولدغات الحشرات لتهدئة وتبريد الجلد.",
      en: "Crush leaves and apply as compresses on minor burns and insect bites to soothe and cool skin."
    },
    warnings: { ar: "تحتوي على أوكسالات عالية - حذر لمن لديه حصى الكلى (نوع أوكسالات الكالسيوم). آمنة كطعام للحوامل لكن تجنب البذور بجرعات علاجية.", en: "Contains high oxalates - caution for kidney stones (calcium oxalate type). Safe as food in pregnancy but avoid seeds in therapeutic doses." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "حسب الاستخدام كغذاء أو كأس عصير", en: "As food or 1 cup juice" },
    preparation: { ar: "طازجة في السلطات أو مطبوخة", en: "Fresh in salads or cooked" },
    activeCompounds: ["Alpha-linolenic acid (Omega-3)", "Melatonin", "Vitamin A, C, E", "Potassium", "Magnesium"],
    pubchemCid: 5281928,
    harvestSeason: { ar: "أيار - أيلول", en: "May - September" },
    region: { ar: "الأغوار، وادي شعيب، مزارع جرش وإربد", en: "Ghor, Wadi Shoaib, Jerash and Irbid farms" }
  },
  {
    id: "hyssop",
    nameAr: "الزوفا",
    nameEn: "Hyssop",
    scientificName: "Hyssopus officinalis",
    otherNames: { ar: ["أسنان داوود", "العشبة المقدسة"], en: ["Hyssop", "Holy herb"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "respiratory",
    image: IMG.hyssop,
    description: {
      ar: "نبات معمر شجيري صغير ينمو بين الصخور الجبلية. ارتبط تاريخياً بالتطهير، وفي الأردن يُستخدم كعلاج أساسي في الطب العربي لمشاكل الصدر المزمنة.",
      en: "Small perennial shrub growing among mountain rocks. Historically tied to purification; in Jordan used as a primary Arab medicine for chronic chest problems."
    },
    uses: {
      ar: ["علاج الربو والتهاب القصبات والسعال الديكي", "طارد للغازات ومقوي للهضم", "خافض للحرارة وعلاج الإنفلونزا", "كمادات للروماتيزم", "غرغرة للوزتين والفم"],
      en: ["Treats asthma, bronchitis, whooping cough", "Gas expeller, digestion booster", "Fever reducer, treats flu", "Compresses for rheumatism", "Gargle for tonsils and mouth"]
    },
    medicalConditions: ["respiratory", "digestive", "fever", "joints"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة قصيرة بسيقان خشبية، أوراق رمحية صغيرة متقابلة، أزهار جذابة بنفسجية في سنابل", en: "Short shrub with woody stems, small opposite lance-shaped leaves, attractive purple flowers in spikes" },
      smell: { ar: "عطرية نفاذة منعشة، مزيج ميرمية وزعتر مع كافور", en: "Strong refreshing aromatic, mix of sage, thyme and camphor" },
      taste: { ar: "مرّ قليلاً وعطري دافئ", en: "Slightly bitter, warm aromatic" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من العشبة المجففة في كوب ماء مغلي مغطى 10 دقائق، تُحلى بالعسل لتهدئة الصدر.",
      en: "1 tsp dried herb in covered boiling water for 10 min, sweeten with honey to calm chest."
    },
    externalUse: {
      ar: "حمام بخار: غلي النبات في وعاء كبير واستنشاق البخار لفتح الجيوب الأنفية.",
      en: "Steam bath: boil plant in large pot and inhale steam to open sinuses."
    },
    warnings: { ar: "⚠️ ممنوع تماماً لمرضى الصرع (يحفز النوبات). ممنوع للحوامل (انقباضات رحمية). لا تستخدم لأكثر من أسبوع إلى 10 أيام.", en: "⚠️ Strictly forbidden for epilepsy (triggers seizures). Forbidden for pregnant (uterine contractions). Do not use over 7-10 days." },
    toxicity: "moderate",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة في كوب، 7-10 أيام كحد أقصى", en: "1 tsp per cup, max 7-10 days" },
    preparation: { ar: "نقع مغطى مع العسل", en: "Covered steep with honey" },
    activeCompounds: ["Camphor", "Cineole", "Marrubiin", "Flavonoids", "Tannins"],
    pubchemCid: 442354,
    harvestSeason: { ar: "تموز - آب", en: "July - August" },
    region: { ar: "جبال عجلون، جرش، السلط، شقوق الصخور", en: "Ajloun, Jerash, Salt mountains, rock crevices" }
  },
  {
    id: "comfrey",
    nameAr: "السنفيتون",
    nameEn: "Comfrey",
    scientificName: "Symphytum officinale",
    otherNames: { ar: ["السنفيتون المخزني", "أذن الحمار", "جابر العظام"], en: ["Comfrey", "Knitbone"] },
    family: { ar: "الفصيلة الحمحمية (Boraginaceae)", en: "Boraginaceae" },
    category: "joints",
    image: IMG.comfrey,
    description: {
      ar: "نبات معمر بأوراق كبيرة خشنة وجذور قوية داكنة. سُمي 'جابر العظام' لأنه استُخدم آلاف السنين لتسريع التئام الكسور والتمزقات. يحتوي على الألانتوين السحري.",
      en: "Perennial with large rough leaves and strong dark roots. Called 'bone-setter' for millennia of use accelerating fracture and tear healing. Contains magical allantoin."
    },
    uses: {
      ar: ["تسريع التئام الكسور (لبخات)", "علاج تمزق الأربطة والالتواءات", "علاج القروح المزمنة وقروح الفراش", "آلام المفاصل والروماتيزم", "البواسير والدوالي"],
      en: ["Accelerates fracture healing (poultices)", "Treats torn ligaments and sprains", "Heals chronic ulcers and bedsores", "Joint pain and rheumatism", "Hemorrhoids and varicose veins"]
    },
    medicalConditions: ["joints", "wounds", "bones", "skin"],
    physicalCharacteristics: {
      shape: { ar: "نبات ضخم بأوراق خضراء داكنة عريضة بشعيرات خشنة، أزهار جرسية كريمي/وردي/بنفسجي", en: "Massive plant with broad rough-haired dark green leaves, bell-shaped cream/pink/purple flowers" },
      smell: { ar: "خضراء ترابية", en: "Green earthy" },
      taste: { ar: "مرّ هلامي (لا يُذاق خاماً)", en: "Bitter gelatinous (do not taste raw)" }
    },
    internalUse: {
      ar: "🚫 ممنوع شرب شاي السنفيتون لاحتوائه على قلويدات سامة للكبد. خارجي فقط.",
      en: "🚫 Comfrey tea forbidden due to liver-toxic alkaloids. External only."
    },
    externalUse: {
      ar: "هرس الأوراق الطازجة أو خلط الجذور المطحونة بالماء الدافئ كعجينة، توضع على مكان الإصابة (ليس الجرح المفتوح) لساعتين. زيت السنفيتون: نقع الأوراق في زيت زيتون 3 أسابيع شمس ثم تدليك المفاصل.",
      en: "Crush fresh leaves or mix ground roots with warm water as paste, on injury (not open wound) for 2 hours. Comfrey oil: soak leaves in olive oil 3 sunny weeks then massage joints."
    },
    warnings: { ar: "⚠️ للاستخدام الخارجي فقط. الجروح المفتوحة العميقة لا تُلصق فوراً (قد يُحبس القيح). لا يُستخدم على البشرة المتشققة.", en: "⚠️ External use only. Open deep wounds not closed immediately (may trap pus). Do not use on broken skin." },
    toxicity: "moderate",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: true, breastfeeding: true },
    dosage: { ar: "خارجياً: لبخة لساعتين أو زيت يومياً", en: "Externally: poultice 2 hours or oil daily" },
    preparation: { ar: "هرس الأوراق أو نقع في الزيت", en: "Crush leaves or soak in oil" },
    activeCompounds: ["Allantoin", "Rosmarinic acid", "Mucilage", "Tannins", "Pyrrolizidine alkaloids"],
    harvestSeason: { ar: "الأوراق: الربيع - الصيف، الجذور: الخريف", en: "Leaves: Spring-Summer, Roots: Autumn" },
    region: { ar: "حدائق المرتفعات، عمان، عجلون، السلط", en: "Highland gardens, Amman, Ajloun, Salt" }
  },
  {
    id: "wildmustard",
    nameAr: "الخردل البري",
    nameEn: "Wild Mustard",
    scientificName: "Sinapis arvensis",
    otherNames: { ar: ["الخريشة", "لفت بري", "قبأ"], en: ["Wild mustard", "Charlock"] },
    family: { ar: "الفصيلة الصليبية (Brassicaceae)", en: "Brassicaceae" },
    category: "joints",
    image: IMG.mustard,
    description: {
      ar: "نبات حولي سريع النمو ينتشر كبساط أصفر يغطي الحقول الأردنية في آذار. بذوره الصغيرة مخزن طبي هائل، تستخدم لبخات الخردل لتسكين آلام المفاصل.",
      en: "Fast-growing annual spreading as yellow carpet over Jordanian fields in March. Tiny seeds are a vast medicine cabinet; mustard plasters relieve joint pain."
    },
    uses: {
      ar: ["تخفيف آلام المفاصل والروماتيزم (لبخة)", "فتح الصدر وعلاج البرد (لبخة الصدر)", "تنشيط الدورة الدموية وتدفئة الأطراف", "فاتح للشهية ومحفز للهضم", "مغطس للأقدام للفطريات"],
      en: ["Joint pain and rheumatism relief (poultice)", "Opens chest, treats cold (chest poultice)", "Stimulates circulation, warms limbs", "Appetite and digestion stimulant", "Foot soak for fungus"]
    },
    medicalConditions: ["joints", "respiratory", "circulation", "digestive"],
    physicalCharacteristics: {
      shape: { ar: "أزهار صفراء صغيرة رباعية البتلات، أوراق خضراء خشنة مفصصة، قرون رفيعة بها بذور كروية", en: "Small four-petal yellow flowers, rough lobed green leaves, thin pods with spherical seeds" },
      smell: { ar: "خفيفة وهي حية، نفاذة حريفة عند سحق البذور بالماء", en: "Mild when alive, pungent and sharp when seeds crushed with water" },
      taste: { ar: "لاذع جداً وحار (حريف)", en: "Very pungent and hot" }
    },
    internalUse: {
      ar: "بجرعات صغيرة جداً يحفز إفرازات المعدة. حذر من الإفراط داخلياً (مهيج).",
      en: "Very small doses stimulate stomach secretions. Caution against internal overuse (irritating)."
    },
    externalUse: {
      ar: "لبخة الخردل: طحن البذور وخلطها بماء دافئ ودقيق كعجينة، توضع داخل قماش (لا مباشرة) على الألم 10-15 دقيقة. مغطس قدمين بمسحوق البذور للبرد.",
      en: "Mustard plaster: grind seeds, mix with warm water and flour as paste, place inside cloth (not direct) on pain for 10-15 min. Foot soak with seed powder for cold."
    },
    warnings: { ar: "⚠️ مادة محمرة قوية - قد تسبب حروق الجلد إذا تُركت مباشرة لفترة طويلة. ضع عازلاً قماشياً ولا تتجاوز 15 دقيقة. حذر شديد لذوي حساسية الصليبيات.", en: "⚠️ Strong rubefacient - may cause skin burns if left direct too long. Use cloth barrier, max 15 minutes. Strong caution for Brassicaceae allergy." },
    toxicity: "mild",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "لبخة خارجية لمدة 10-15 دقيقة فقط", en: "External poultice 10-15 minutes only" },
    preparation: { ar: "طحن البذور مع ماء دافئ ودقيق", en: "Grind seeds with warm water and flour" },
    activeCompounds: ["Sinigrin (mustard glucosinolate)", "Omega-3, Omega-6", "Selenium", "Magnesium"],
    pubchemCid: 5235,
    harvestSeason: { ar: "الأزهار: آذار - نيسان، البذور: أيار - حزيران", en: "Flowers: March-April, Seeds: May-June" },
    region: { ar: "إربد، البلقاء، مأدبا، السهول حول المطار", en: "Irbid, Balqa, Madaba, plains around airport" }
  },
  {
    id: "aloe",
    nameAr: "الألوفيرا",
    nameEn: "Aloe Vera",
    scientificName: "Aloe barbadensis miller",
    otherNames: { ar: ["صبار الحيا", "الصبر", "نبتة الخلود"], en: ["Aloe vera", "Plant of immortality"] },
    family: { ar: "الفصيلة الصبارية (Asphodelaceae)", en: "Asphodelaceae" },
    category: "skin",
    image: IMG.aloe,
    description: {
      ar: "نبات عصاري معمر بأوراق رمحية تختزن كميات هائلة من الماء. تنجح زراعتها في الأغوار ووادي السير. يحتوي هلامها على أكثر من 75 مركباً حيوياً للبشرة والشعر.",
      en: "Perennial succulent with sword-like leaves storing massive water. Cultivated in Ghor and Wadi Sir. Its gel contains over 75 bioactive compounds for skin and hair."
    },
    uses: {
      ar: ["علاج الحروق والجروح (الحروق الشمسية)", "علاج الإمساك وحموضة المعدة", "ترطيب البشرة وعلاج حب الشباب", "تقوية الشعر وعلاج القشرة", "مادة مطهرة لتقرحات الفم"],
      en: ["Treats burns and wounds (sunburn)", "Treats constipation and acid reflux", "Skin moisturizer, treats acne", "Strengthens hair, treats dandruff", "Antiseptic for mouth ulcers"]
    },
    medicalConditions: ["burns", "skin", "digestive", "hair", "wounds"],
    physicalCharacteristics: {
      shape: { ar: "أوراق سميكة لحمية بحواف مسننة (ليست شائكة)، خضراء مرقطة بقع بيضاء، هلام شفاف لزج بالداخل", en: "Thick fleshy leaves with serrated edges (not spiny), green spotted with white, transparent sticky gel inside" },
      smell: { ar: "عشبية خفيفة جداً", en: "Very light herbaceous" },
      taste: { ar: "هلام مرّ ومنعش", en: "Bitter and refreshing gel" }
    },
    internalUse: {
      ar: "خلط لب الهلام (بعد إزالة الطبقة الصفراء قرب القشرة) مع عصير برتقال أو ماء، يُشرب لتنظيف القولون.",
      en: "Mix gel pulp (after removing yellow layer near skin) with orange juice or water for colon cleansing."
    },
    externalUse: {
      ar: "قطع الورقة طولياً واستخراج الهلام بالملعقة، وضعه مباشرة على الحروق أو الوجه 20 دقيقة ثم يُغسل بالماء الفاتر.",
      en: "Cut leaf lengthwise, extract gel with spoon, apply directly to burns or face for 20 min then rinse with lukewarm water."
    },
    warnings: { ar: "⚠️ الطبقة الصفراء (الألوين) مسهل قوي - أزلها بعناية للشرب. يمنع الشرب للحوامل (انقباضات الرحم) والمرضعات (إسهال للرضيع). جرب على بقعة صغيرة أولاً.", en: "⚠️ Yellow layer (aloin) is strong purgative - remove carefully for drinking. Drinking forbidden for pregnant (uterine contractions) and breastfeeding (infant diarrhea). Patch test first." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "هلام للجلد حسب الحاجة، أو 30 مل عصير يومياً", en: "Skin gel as needed or 30ml juice daily" },
    preparation: { ar: "استخراج الهلام الشفاف", en: "Extract clear gel" },
    activeCompounds: ["Aloin", "Acemannan", "Polysaccharides", "Vitamin A, C, E, B12"],
    pubchemCid: 91478,
    harvestSeason: { ar: "طوال العام", en: "Year-round" },
    region: { ar: "الأغوار، العقبة، حدائق عمان والزرقاء", en: "Ghor, Aqaba, Amman and Zarqa gardens" }
  },
  {
    id: "centaurium",
    nameAr: "القنطريون",
    nameEn: "Centaury",
    scientificName: "Centaurium erythraea",
    otherNames: { ar: ["قنطريون وردي", "حشيشة الحمى", "عشبة الحية", "المرارة"], en: ["Common centaury", "Pink centaury"] },
    family: { ar: "الفصيلة الجنطيانية (Gentianaceae)", en: "Gentianaceae" },
    category: "digestive",
    image: IMG.centaurium,
    description: {
      ar: "نبات حولي بزهور وردية جميلة لكن طعمه مرّ للغاية. ينمو في المروج والمراعي الجبلية. عُرف قديماً بـ'حشيشة الحمى' لقدرته على خفض الحرارة.",
      en: "Annual with beautiful pink flowers but extremely bitter taste. Grows in mountain meadows and pastures. Anciently called 'fever herb' for fever reduction."
    },
    uses: {
      ar: ["فاتح للشهية ومحفز للهضم", "تنقية الدم وعلاج فقر الدم", "خفض الحرارة (حشيشة الحمى)", "صحة الكبد وإفراز الصفراء", "طرد الديدان"],
      en: ["Appetite and digestion stimulant", "Blood purifier, treats anemia", "Fever reducer (fever herb)", "Liver health, bile secretion", "Worm expeller"]
    },
    medicalConditions: ["digestive", "appetite", "fever", "liver", "blood"],
    physicalCharacteristics: {
      shape: { ar: "ساقة مربعة، أوراق بيضاوية تخرج من القاعدة كوردة، أزهار صغيرة وردية في عناقيد", en: "Square stem, oval basal-rosette leaves, small pink flowers in clusters" },
      smell: { ar: "بدون رائحة قوية", en: "No strong scent" },
      taste: { ar: "مرّ جداً ودائم الأثر", en: "Very bitter and lingering" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من العشبة المجففة في كوب ماء مغلي 10-15 دقيقة، تُشرب دافئة قبل الوجبات بـ 20 دقيقة.",
      en: "1 tsp dried herb in boiling water for 10-15 min, drink warm 20 min before meals."
    },
    externalUse: {
      ar: "المغلي البارد لتنظيف القروح الجلدية البطيئة الالتئام (مطهر).",
      en: "Cool decoction to clean slow-healing skin ulcers (antiseptic)."
    },
    warnings: { ar: "ممنوع لمن يعاني من قرحة المعدة أو الاثني عشر (يحفز إفراز الحمض). تجنبه للحوامل والمرضعات. لا يُستخدم في التهابات الأمعاء الحادة.", en: "Forbidden for stomach or duodenal ulcers (stimulates acid). Avoid in pregnancy and breastfeeding. Not for acute intestinal inflammation." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: true },
    dosage: { ar: "ملعقة صغيرة قبل الوجبات", en: "1 tsp before meals" },
    preparation: { ar: "نقع 10-15 دقيقة في ماء مغلي", en: "Steep 10-15 min in boiling water" },
    activeCompounds: ["Bitter glycosides (seco-iridoids)", "Flavonoids", "Phenolic acids"],
    harvestSeason: { ar: "حزيران - تموز", en: "June - July" },
    region: { ar: "عجلون، جرش، السلط، شمال إربد", en: "Ajloun, Jerash, Salt, north Irbid" }
  },
  {
    id: "fenugreek",
    nameAr: "الحلبة",
    nameEn: "Fenugreek",
    scientificName: "Trigonella foenum-graecum",
    otherNames: { ar: ["فريقة", "حلبة رومية"], en: ["Fenugreek", "Greek hay"] },
    family: { ar: "الفصيلة البقولية (Fabaceae)", en: "Fabaceae" },
    category: "hormonal",
    image: IMG.fenugreek,
    description: {
      ar: "نبات حولي تُزرع في الأردن منذ القدم. الجزء الأكثر استخداماً البذور الذهبية، بينما الأوراق الخضراء (الحلبة الخضراء) تُؤكل كخضار ورقية.",
      en: "Annual cultivated in Jordan since ancient times. Most used part is golden seeds, while green leaves are eaten as leafy vegetables."
    },
    uses: {
      ar: ["تنظيم السكر والكوليسترول (السكري النوع الثاني)", "إدرار الحليب للمرضعات", "علاج قرحة المعدة وملين للأمعاء", "زيادة الوزن وفتح الشهية", "تقوية الشعر ومنع التساقط"],
      en: ["Regulates sugar and cholesterol (Type 2 diabetes)", "Promotes lactation", "Treats stomach ulcers, gentle laxative", "Weight gain, appetite stimulant", "Strengthens hair, prevents loss"]
    },
    medicalConditions: ["diabetes", "cholesterol", "lactation", "digestion", "hair"],
    physicalCharacteristics: {
      shape: { ar: "نبات 10-50سم، أوراق ثلاثية كالبرسيم، قرون طويلة ببذور مكعبة الشكل صفراء/بنية", en: "10-50cm plant, trifoliate clover-like leaves, long pods with cube-shaped yellow/brown seeds" },
      smell: { ar: "عطرية قوية نفاذة جداً", en: "Strongly pungent aromatic" },
      taste: { ar: "مرّ مع نكهة عطرية (تخف بالتحميص)", en: "Bitter with aromatic flavor (mellows with toasting)" }
    },
    internalUse: {
      ar: "غلي البذور في الماء 5-10 دقائق مع نعناع أو قرفة. الحلبة المنبتة طازجة. صينية الحلبة بالسميد وزيت الزيتون.",
      en: "Boil seeds in water 5-10 min with mint or cinnamon. Sprouted fenugreek fresh. Fenugreek tray with semolina and olive oil."
    },
    externalUse: {
      ar: "مغلي البذور لغسل الشعر. لبخة بذور مطحونة للدمامل والتهابات الجلد.",
      en: "Seed decoction as hair wash. Ground seed poultice for boils and skin inflammations."
    },
    warnings: { ar: "تجنبها بجرعات علاجية في الأشهر الأولى من الحمل (تحفز انقباضات الرحم). تفرز رائحة قوية عبر العرق والبول. حذر مع مسيلات الدم (الوارفارين).", en: "Avoid therapeutic doses in early pregnancy (stimulates uterine contractions). Strong smell secreted through sweat and urine. Caution with blood thinners (Warfarin)." },
    toxicity: "mild",
    contraindications: { pregnant: true, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من البذور في كوب ماء يومياً", en: "1 tsp seeds per cup daily" },
    preparation: { ar: "غلي البذور أو إنباتها", en: "Boil seeds or sprout them" },
    activeCompounds: ["Galactomannan", "Diosgenin", "4-Hydroxyisoleucine", "Trigonelline", "Iron, Phosphorus, Magnesium"],
    pubchemCid: 9920,
    harvestSeason: { ar: "أيار - حزيران", en: "May - June" },
    region: { ar: "سهول حوران (إربد)، مأدبا، الكرك", en: "Hauran plains (Irbid), Madaba, Karak" }
  },
  {
    id: "nigella",
    nameAr: "حبة البركة",
    nameEn: "Black Seed",
    scientificName: "Nigella sativa",
    otherNames: { ar: ["الحبة السوداء", "الشونيز", "كمون أسود"], en: ["Black seed", "Black caraway", "Kalonji"] },
    family: { ar: "الفصيلة الحوذانية (Ranunculaceae)", en: "Ranunculaceae" },
    category: "immune",
    image: IMG.nigella,
    description: {
      ar: "بذور صغيرة سوداء تُعرف بـ'دواء كل داء إلا الموت'. تحتوي على الثيموكينون، أقوى مضاد التهابات وأكسدة طبيعي.",
      en: "Small black seeds known as 'cure for everything except death'. Contains thymoquinone, the strongest natural anti-inflammatory and antioxidant."
    },
    uses: {
      ar: ["تقوية المناعة", "مضاد للالتهابات", "علاج أمراض الجهاز التنفسي والربو", "خفض ضغط الدم والكوليسترول", "علاج الحساسية ومشاكل الجلد"],
      en: ["Strengthens immunity", "Anti-inflammatory", "Treats respiratory diseases and asthma", "Lowers blood pressure and cholesterol", "Treats allergies and skin problems"]
    },
    medicalConditions: ["immune", "inflammation", "respiratory", "hypertension", "allergy"],
    physicalCharacteristics: {
      shape: { ar: "بذور صغيرة سوداء ثلاثية الأضلاع، نبات بأوراق ريشية وأزهار زرقاء", en: "Small triangular black seeds, plant with feathery leaves and blue flowers" },
      smell: { ar: "عطرية قوية مميزة", en: "Strong distinctive aromatic" },
      taste: { ar: "حار قليلاً ومرّ", en: "Slightly hot and bitter" }
    },
    internalUse: {
      ar: "ملعقة صغيرة يومياً من البذور المطحونة أو ملعقة صغيرة من زيت حبة البركة على الريق.",
      en: "1 tsp daily of ground seeds or 1 tsp black seed oil on empty stomach."
    },
    externalUse: {
      ar: "زيت حبة البركة لتدليك المفاصل والتهابات الجلد. لبخة المسحوق للدمامل.",
      en: "Black seed oil massage for joints and skin inflammations. Powder poultice for boils."
    },
    warnings: { ar: "تزيد من سيولة الدم - حذر مع مضادات التخثر. تجنب الجرعات الكبيرة للحوامل. آمنة كتوابل غذائية.", en: "Increases blood fluidity - caution with anticoagulants. Avoid large doses in pregnancy. Safe as food spice." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة يومياً من البذور أو الزيت", en: "1 tsp daily of seeds or oil" },
    preparation: { ar: "تُؤكل البذور أو يُضاف الزيت للطعام", en: "Eat seeds or add oil to food" },
    activeCompounds: ["Thymoquinone", "Carvacrol", "Thymol", "Nigellone"],
    pubchemCid: 10297,
    harvestSeason: { ar: "الصيف والخريف", en: "Summer and Autumn" },
    region: { ar: "تُزرع في جميع أنحاء الأردن", en: "Cultivated throughout Jordan" }
  },
  {
    id: "lavender",
    nameAr: "الخزامى",
    nameEn: "Lavender",
    scientificName: "Lavandula stoechas",
    otherNames: { ar: ["لافندر", "اللافند"], en: ["Lavender", "Spanish lavender"] },
    family: { ar: "الفصيلة الشفوية (Lamiaceae)", en: "Lamiaceae" },
    category: "nerve",
    image: IMG.lavender,
    description: {
      ar: "نبتة عطرية بأزهار بنفسجية جميلة تنمو في المناطق الجبلية الأردنية. تُعرف بخصائصها المهدئة والعطرية الفريدة وتُستخدم في صناعة العطور.",
      en: "Aromatic plant with beautiful purple flowers growing in Jordanian mountainous regions. Known for unique calming and aromatic properties; used in perfumery."
    },
    uses: {
      ar: ["تهدئة التوتر والقلق", "تحسين جودة النوم", "علاج الصداع", "مضاد للتشنجات", "تحسين المزاج"],
      en: ["Relieves stress and anxiety", "Improves sleep quality", "Treats headaches", "Antispasmodic", "Improves mood"]
    },
    medicalConditions: ["anxiety", "sleep", "headache", "stress"],
    physicalCharacteristics: {
      shape: { ar: "شجيرة بسيقان طويلة وأوراق فضية، أزهار بنفسجية في سنابل تيجانية", en: "Shrub with tall stems and silver leaves, purple flowers in crowned spikes" },
      smell: { ar: "عطرية لطيفة مهدئة مميزة", en: "Pleasant calming distinctive aroma" },
      taste: { ar: "عطري بنكهة الزهور", en: "Aromatic with floral notes" }
    },
    internalUse: {
      ar: "ملعقة صغيرة من الزهور المجففة في كوب ماء ساخن لمدة 10 دقائق، تُشرب قبل النوم.",
      en: "1 tsp dried flowers in hot water for 10 min, drink before bed."
    },
    externalUse: {
      ar: "زيت الخزامى لتدليك الصدغين للصداع. وسائد محشوة بالخزامى للنوم.",
      en: "Lavender oil for temple massage for headaches. Lavender-stuffed pillows for sleep."
    },
    warnings: { ar: "آمن بشكل عام. قد يسبب حساسية جلدية عند بعض الأشخاص.", en: "Generally safe. May cause skin sensitivity in some people." },
    toxicity: "safe",
    contraindications: { pregnant: false, diabetes: false, hypertension: false, kidneyDisease: false, heartDisease: false, children: false, breastfeeding: false },
    dosage: { ar: "ملعقة صغيرة من الزهور في كوب", en: "1 tsp flowers per cup" },
    preparation: { ar: "نقع في الماء الساخن أو زيت عطري", en: "Steep in hot water or essential oil" },
    activeCompounds: ["Linalool", "Linalyl acetate", "Camphor", "1,8-Cineole"],
    pubchemCid: 6549,
    harvestSeason: { ar: "الربيع والصيف المبكر", en: "Spring and early Summer" },
    region: { ar: "المناطق الجبلية شمال وجنوب الأردن", en: "Northern and southern Jordan mountains" }
  },
];

export const getPlantById = (id: string): Plant | undefined =>
  PLANTS.find((p) => p.id === id);

export const getPlantsByCategory = (category: PlantCategory): Plant[] =>
  PLANTS.filter((p) => p.category === category);

export const searchPlants = (query: string, lang: "ar" | "en"): Plant[] => {
  const q = query.toLowerCase().trim();
  if (!q) return PLANTS;
  return PLANTS.filter(
    (p) =>
      p.nameAr.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.scientificName.toLowerCase().includes(q) ||
      (p.otherNames?.ar.some((n) => n.toLowerCase().includes(q)) ?? false) ||
      (p.otherNames?.en.some((n) => n.toLowerCase().includes(q)) ?? false) ||
      p.description[lang].toLowerCase().includes(q) ||
      p.uses[lang].some((u) => u.toLowerCase().includes(q))
  );
};

export const CATEGORIES = [
  { id: "digestive" as PlantCategory, nameAr: "الجهاز الهضمي", nameEn: "Digestive", icon: "activity" },
  { id: "respiratory" as PlantCategory, nameAr: "الجهاز التنفسي", nameEn: "Respiratory", icon: "wind" },
  { id: "immune" as PlantCategory, nameAr: "المناعة", nameEn: "Immune", icon: "shield" },
  { id: "skin" as PlantCategory, nameAr: "الجلد", nameEn: "Skin", icon: "droplet" },
  { id: "nerve" as PlantCategory, nameAr: "الأعصاب", nameEn: "Nerve", icon: "zap" },
  { id: "cardiovascular" as PlantCategory, nameAr: "القلب والأوعية", nameEn: "Cardiovascular", icon: "heart" },
  { id: "hormonal" as PlantCategory, nameAr: "الهرمونات", nameEn: "Hormonal", icon: "sun" },
  { id: "joints" as PlantCategory, nameAr: "المفاصل والعظام", nameEn: "Joints & Bones", icon: "anchor" },
  { id: "kidney" as PlantCategory, nameAr: "الكلى والمسالك", nameEn: "Kidney & Urinary", icon: "filter" },
  { id: "liver" as PlantCategory, nameAr: "الكبد", nameEn: "Liver", icon: "shield" },
  { id: "women" as PlantCategory, nameAr: "صحة المرأة", nameEn: "Women's Health", icon: "user" },
  { id: "hair" as PlantCategory, nameAr: "الشعر والبشرة", nameEn: "Hair & Skin", icon: "scissors" },
  { id: "blood" as PlantCategory, nameAr: "الدم والمناعة", nameEn: "Blood", icon: "droplet" },
  { id: "general" as PlantCategory, nameAr: "عام", nameEn: "General", icon: "star" },
];
