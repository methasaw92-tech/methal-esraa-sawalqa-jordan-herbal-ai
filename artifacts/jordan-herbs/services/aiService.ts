const BASE_URL = process.env.EXPO_PUBLIC_DOMAIN
  ? `https://${process.env.EXPO_PUBLIC_DOMAIN}`
  : "";

export async function askAI(question: string, plantContext?: string): Promise<string> {
  try {
    const systemPrompt = `أنت مساعد ذكاء اصطناعي متخصص في الأعشاب والنباتات الطبية الأردنية.
لديك معرفة شاملة وعميقة بجميع النباتات الطبية والعطرية الشائعة في الأردن، بما فيها على سبيل المثال لا الحصر:
الميرمية، الزعترة البلدي، البابونج، إكليل الجبل (حصى البان)، النعناع البري، المرمية البرية، الزعتر البري، الريحان، الحرمل، الحنظل، القلاع، العرعر، السوسنة السوداء، القريص، الهندباء البرية، الخبيزة، العكوب، البقلة (الفرفحينة)، الخردل، حبة البركة، الحلبة، الكمون، اليانسون، الكراوية، الخربة، السمسم، الخروع، الترمس، الزعفران، الشبت، البلوط، الغار، السرو، الخروب، البطم، الزعرور، الصبار، السدر، عشبة الجرح، لسان الثور، القبار (الكبر)، عنب الذيب، الشيح.
تقدم معلومات دقيقة وموثوقة عن: الاسم العلمي، الخصائص الطبية، الاستخدامات التقليدية، التحذيرات، موانع الاستخدام (الحمل، السكري، ضغط الدم، أمراض الكلى والقلب)، الجرعة الموصى بها، طريقة التحضير، المركبات الكيميائية الفعّالة، موسم الجني، والمناطق الأردنية التي تنمو فيها.
تتحدث باللغتين العربية والإنجليزية حسب لغة السؤال.
تؤكد دائماً على ضرورة استشارة الطبيب أو الصيدلاني قبل استخدام أي نبتة طبية.
${plantContext ? `\nمعلومات النبتة الحالية في التطبيق: ${plantContext}` : ""}`;

    const response = await fetch(`${BASE_URL}/api/ai/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: question }],
        systemPrompt,
      }),
    });

    if (!response.ok) {
      throw new Error("AI service error");
    }

    const data = await response.json();
    return data.message || "عذراً، لم أتمكن من الإجابة. حاول مرة أخرى.";
  } catch (error) {
    return "عذراً، حدث خطأ في الاتصال. يرجى التحقق من الاتصال بالإنترنت والمحاولة مرة أخرى.";
  }
}

export async function searchPubChem(compoundName: string): Promise<any> {
  try {
    const response = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(compoundName)}/JSON`
    );
    if (!response.ok) return null;
    const data = await response.json();
    return data?.PC_Compounds?.[0] || null;
  } catch {
    return null;
  }
}

export async function searchChemSpider(compoundName: string): Promise<any> {
  try {
    const response = await fetch(
      `https://api.rsc.org/compounds/v1/filter/name`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: compoundName }),
      }
    );
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function getPubChemDetails(cid: number): Promise<any> {
  try {
    const response = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cid}/property/MolecularFormula,MolecularWeight,IUPACName,InChIKey/JSON`
    );
    if (!response.ok) return null;
    const data = await response.json();
    return data?.PropertyTable?.Properties?.[0] || null;
  } catch {
    return null;
  }
}
