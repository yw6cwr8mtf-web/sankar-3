import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type {
  CaseEngine,
  CaseSecret,
  SettingKey,
  SuspectSecret,
} from '../src/shared/types';
import {
  answerProceduralInterrogation,
  generateProceduralCase,
} from './proceduralEngine';

const MODEL_NAME = 'gemini-4-hydrogen';

export function hasConfiguredAiKey(): boolean {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  return Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
}

function getAiClient(): GoogleGenAI | null {
  if (!hasConfiguredAiKey()) return null;
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!.trim(),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function formatAiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || '');
  if (raw.includes('503') || raw.includes('UNAVAILABLE') || raw.includes('high demand')) {
    return 'خادم الذكاء الاصطناعي يشهد ضغطاً مؤقتاً (503). يمكنك إعادة المحاولة أو التبديل إلى المحرك السريع الفوري.';
  }
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return 'تم تجاوز حد الطلبات المؤقت لمفتاح الذكاء الاصطناعي. يمكنك التبديل إلى المحرك السريع الفوري أو مراجعة الحصة.';
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return 'تعذر التحقق من صلاحية مفتاح الذكاء الاصطناعي في الإعدادات (Settings > Secrets).';
  }
  if (raw.includes('انتهت مهلة')) {
    return raw;
  }
  return 'تعذر توليد القضية عبر الذكاء الاصطناعي حالياً. يرجى المحاولة مرة أخرى أو استخدام المحرك السريع.';
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: NodeJS.Timeout;
  const timeoutPromise = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error(label)), ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timer!);
  }
}

async function withRetry<T>(fn: () => Promise<T>, retries = 1): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      return await withTimeout(
        fn(),
        22000,
        'انتهت مهلة الاتصال بنموذج توليد القضايا. يرجى المحاولة مرة أخرى.'
      );
    } catch (err) {
      lastErr = err;
      if (i < retries) {
        await new Promise((r) => setTimeout(r, 600));
      }
    }
  }
  throw new Error(formatAiError(lastErr));
}

const SETTING_PROMPTS: Record<SettingKey, string> = {
  manor: 'قصر تاريخي عريق في ليلة عاصفة',
  train: 'قطار ليلي فاخر وسط عاصفة',
  yacht: 'يخت كلاسيكي في عرض البحر ليلاً',
};

const CASE_ARCHETYPES = [
  'تسمم بطيء في مشروب خاص',
  'جريمة داخل غرفة مقفلة من الداخل',
  'ابتزاز متسلسل ينتهي بقتل',
  'سرقة تحفة نادرة تحولت لجريمة قتل',
  'صراع ميراث ووصية معدّلة',
  'تصفية حساب قديم بين شركاء سفر',
];

export async function generateDynamicCase(
  settingKey: SettingKey,
  previousSignatures: Set<string>,
  engine: CaseEngine = 'ai'
): Promise<CaseSecret> {
  if (engine === 'fast') {
    return generateProceduralCase(settingKey, previousSignatures);
  }
  const ai = getAiClient();
  if (!ai) {
    return generateProceduralCase(settingKey, previousSignatures);
  }

  const archetype =
    CASE_ARCHETYPES[Math.floor(Math.random() * CASE_ARCHETYPES.length)];
  const randomSeed = Math.floor(10000 + Math.random() * 90000);
  const avoidList = Array.from(previousSignatures).slice(-4).join(' | ');

  const prompt = `أنشئ لغز جريمة قتل قصير ومكثف باللغة العربية الفصحى السلسة وقابل للحل بالمنطق.
- المكان: ${SETTING_PROMPTS[settingKey]}
- النمط: ${archetype}
- البذرة: ${randomSeed}
${avoidList ? `- تجنب تكرار: ${avoidList}` : ''}

اجعل كل جملة موجزة (١٠-١٨ كلمة) مع الالتزام الصارم:
- 4 مشتبهين (suspect-1 إلى suspect-4)، واحد فقط isCulprit: true، وللأبرياء أسرار ثانوية.
- 9 أدلة (clue-1 إلى clue-9): 3 للجولة 1، 3 للجولة 2، 3 للجولة 3، فئاتها فقط "scene" أو "forensic" أو "records".
- 4 أسلحة مرشحة (أحدها trueWeapon) و4 دوافع مرشحة (أحدها trueMotive).
- تطوران (twists) للجولتين 2 و 3.
- لكل مشتبه به 3 أسئلة مقترحة و3 إجابات مقابلة.`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            settingDescription: { type: Type.STRING },
            victimName: { type: Type.STRING },
            victimTitle: { type: Type.STRING },
            timeOfDeath: { type: Type.STRING },
            causeOfDeath: { type: Type.STRING },
            openingSummary: { type: Type.STRING },
            culpritId: { type: Type.STRING },
            trueWeapon: { type: Type.STRING },
            trueMotive: { type: Type.STRING },
            fullSolution: { type: Type.STRING },
            candidateWeapons: { type: Type.ARRAY, items: { type: Type.STRING } },
            candidateMotives: { type: Type.ARRAY, items: { type: Type.STRING } },
            suspects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  title: { type: Type.STRING },
                  age: { type: Type.INTEGER },
                  relationToVictim: { type: Type.STRING },
                  alibi: { type: Type.STRING },
                  demeanor: { type: Type.STRING },
                  secret: { type: Type.STRING },
                  motive: { type: Type.STRING },
                  isCulprit: { type: Type.BOOLEAN },
                  suggestedQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                  presetAnswers: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  'id',
                  'name',
                  'title',
                  'age',
                  'relationToVictim',
                  'alibi',
                  'demeanor',
                  'secret',
                  'motive',
                  'isCulprit',
                  'suggestedQuestions',
                  'presetAnswers',
                ],
              },
            },
            clues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  locationHint: { type: Type.STRING },
                  roundAvailable: { type: Type.INTEGER },
                  detail: { type: Type.STRING },
                },
                required: ['id', 'title', 'category', 'locationHint', 'roundAvailable', 'detail'],
              },
            },
            twists: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  round: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ['round', 'title', 'description'],
              },
            },
          },
          required: [
            'title',
            'settingDescription',
            'victimName',
            'victimTitle',
            'timeOfDeath',
            'causeOfDeath',
            'openingSummary',
            'culpritId',
            'trueWeapon',
            'trueMotive',
            'fullSolution',
            'candidateWeapons',
            'candidateMotives',
            'suspects',
            'clues',
            'twists',
          ],
        },
      },
    })
  );

  const rawText = response.text?.trim();
  if (!rawText) {
    throw new Error('لم يُرجع نموذج الذكاء الاصطناعي بيانات صالحة للقضية.');
  }

  const parsed = JSON.parse(rawText);

  // Normalize and validate critical invariants so gameplay is never softlocked
  const suspects: SuspectSecret[] = (parsed.suspects || []).slice(0, 4).map((s: any, idx: number) => ({
    id: `suspect-${idx + 1}`,
    name: String(s.name || `مشتبه ${idx + 1}`),
    title: String(s.title || 'ضيف'),
    age: Number(s.age) || 35,
    relationToVictim: String(s.relationToVictim || 'معرفة سابقة'),
    alibi: String(s.alibi || 'يدّعي وجوده في غرفته'),
    demeanor: String(s.demeanor || 'حذر'),
    avatarVariant: idx % 5,
    suggestedQuestions:
      Array.isArray(s.suggestedQuestions) && s.suggestedQuestions.length >= 2
        ? s.suggestedQuestions.slice(0, 3).map(String)
        : [
            'أين كنت وقت وقوع الجريمة؟',
            'ما علاقتك الأخيرة بالضحية؟',
            'هل تخفي شيئاً عن فريق التحقيق؟',
          ],
    secret: String(s.secret || 'يخفي خلافاً شخصياً'),
    motive: String(s.motive || 'دافع غامض'),
    isCulprit: Boolean(s.isCulprit),
    presetAnswers:
      Array.isArray(s.presetAnswers) && s.presetAnswers.length >= 2
        ? s.presetAnswers.slice(0, 3).map(String)
        : [
            'كنت في مكاني ولم أتحرك لحظة.',
            'علاقتي بالضحية كانت معقدة لكنني لست قاتلاً.',
            'ابحثوا عن شخص آخر لديه مصلحة أكبر!',
          ],
  }));

  if (suspects.length < 4) {
    throw new Error('عدد المشتبه بهم في القضية المولّدة غير مكتمل.');
  }

  // Ensure exactly 1 culprit
  let culprit = suspects.find((s) => s.id === parsed.culpritId) || suspects.find((s) => s.isCulprit);
  if (!culprit) {
    culprit = suspects[0];
  }
  for (const s of suspects) {
    s.isCulprit = s.id === culprit.id;
  }

  const candidateWeapons: string[] = Array.isArray(parsed.candidateWeapons)
    ? parsed.candidateWeapons.map(String).slice(0, 4)
    : [];
  const trueWeapon = String(parsed.trueWeapon || candidateWeapons[0] || 'سم غامض');
  if (!candidateWeapons.includes(trueWeapon)) {
    candidateWeapons[0] = trueWeapon;
  }

  const candidateMotives: string[] = Array.isArray(parsed.candidateMotives)
    ? parsed.candidateMotives.map(String).slice(0, 4)
    : [];
  const trueMotive = String(parsed.trueMotive || candidateMotives[0] || 'الطمع والانتقام');
  if (!candidateMotives.includes(trueMotive)) {
    candidateMotives[0] = trueMotive;
  }

  const validCategories = new Set(['scene', 'forensic', 'records']);
  const clues = (parsed.clues || []).slice(0, 9).map((c: any, idx: number) => ({
    id: `clue-${idx + 1}`,
    title: String(c.title || `دليل رقم ${idx + 1}`),
    category: (validCategories.has(c.category) ? c.category : ['scene', 'forensic', 'records'][idx % 3]) as
      | 'scene'
      | 'forensic'
      | 'records',
    locationHint: String(c.locationHint || 'مسرح الجريمة'),
    roundAvailable: Math.min(3, Math.max(1, Number(c.roundAvailable) || (Math.floor(idx / 3) + 1))),
    detail: String(c.detail || 'تفاصيل جنائية مهمة.'),
  }));

  const twists = (parsed.twists || []).slice(0, 2).map((t: any, idx: number) => ({
    round: idx + 2,
    title: String(t.title || `تطور جديد في الجولة ${idx + 2}`),
    description: String(t.description || 'ظهرت معطيات جديدة تقلب مسار التحقيق.'),
  }));

  return {
    caseNumber: `CASE-${Math.floor(1000 + Math.random() * 9000)}`,
    title: String(parsed.title || 'جريمة منتصف الليل'),
    settingKey,
    settingDescription: String(parsed.settingDescription || SETTING_PROMPTS[settingKey]),
    victimName: String(parsed.victimName || 'الضحية'),
    victimTitle: String(parsed.victimTitle || 'شخصية مرموقة'),
    timeOfDeath: String(parsed.timeOfDeath || '11:30 مساءً'),
    causeOfDeath: String(parsed.causeOfDeath || 'تسمم غامض'),
    openingSummary: String(parsed.openingSummary || 'انكشفت جريمة غامضة في منتصف الليل.'),
    suspects,
    clues,
    candidateWeapons,
    candidateMotives,
    twists,
    culpritId: culprit.id,
    trueWeapon,
    trueMotive,
    fullSolution: String(parsed.fullSolution || ''),
  };
}

export async function generateSuspectReply(params: {
  caseData: CaseSecret;
  suspect: SuspectSecret;
  question: string;
  presetIndex?: number;
  engine?: CaseEngine;
}): Promise<string> {
  const ai = params.engine === 'fast' ? null : getAiClient();
  if (!ai) {
    return answerProceduralInterrogation(
      params.suspect,
      params.question,
      params.presetIndex
    );
  }

  // If a preset question was picked and has a crisp prepared answer, we can still let Gemini enrich or respond cleanly for custom questions
  if (
    typeof params.presetIndex === 'number' &&
    params.presetIndex >= 0 &&
    params.presetIndex < params.suspect.presetAnswers.length
  ) {
    return params.suspect.presetAnswers[params.presetIndex];
  }

  const systemInstruction = `أنت تتقمص شخصية مشتبه به في لعبة تحقيق جريمة قتل باللغة العربية.
بيانات شخصيتك:
- الاسم: ${params.suspect.name} (${params.suspect.title})
- الطباع: ${params.suspect.demeanor}
- علاقتك بالضحية (${params.caseData.victimName}): ${params.suspect.relationToVictim}
- حجة غيابك المعلنة: ${params.suspect.alibi}
- سرك الخفي: ${params.suspect.secret}
- هل أنت القاتل الحقيقي؟ ${params.suspect.isCulprit ? 'نعم، أنت القاتل الحقيقي وتنكر تماماً لكن قد تظهر عليك هفوات أو توتر.' : 'لا، أنت بريء من القتل، لكنك تخشى انكشاف سرك الثانوي.'}

أجب على سؤال المحقق في 2 إلى 3 جمل عربية طبيعية ومشوقة في صلب الشخصية، ولا تعترف بالقتل مباشرة أبداً.`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: `سؤال المحقق: ${params.question}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction,
      },
    })
  );

  return (
    response.text?.trim() ||
    answerProceduralInterrogation(params.suspect, params.question, params.presetIndex)
  );
}
