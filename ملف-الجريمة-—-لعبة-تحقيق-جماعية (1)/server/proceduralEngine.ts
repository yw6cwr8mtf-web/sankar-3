import type {
  CaseSecret,
  ClueSecret,
  SettingKey,
  SuspectSecret,
  TwistEvent,
} from '../src/shared/types';

interface VictimTemplate {
  name: string;
  title: string;
  bioHook: string;
}

interface SettingTemplate {
  key: SettingKey;
  locations: string[];
  descriptions: string[];
  victims: VictimTemplate[];
  weapons: Array<{ name: string; forensicTrace: string; causeOfDeath: string }>;
  motives: Array<{ name: string; recordEvidence: string }>;
  timeSlots: string[];
}

interface SuspectArchetype {
  name: string;
  title: string;
  age: number;
  relation: string;
  demeanor: string;
  avatarVariant: number;
  innocentSecret: string;
  guiltyAlibiClaim: string;
  innocentAlibiClaim: string;
  alibiHole: string;
}

const SETTINGS: Record<SettingKey, SettingTemplate> = {
  manor: {
    key: 'manor',
    locations: ['قصر الزمالك التاريخي', 'قصر المنيل المهجور', 'فيلا جاردن سيتي العتيقة'],
    descriptions: [
      'ليلة عاصفة انقطع فيها التيار الكهربائي لدقائق داخل قصر أثري يطل على النيل، بينما كانت الأبواب الخارجية موصدة من الداخل.',
      'أمسية مغلقة لفتح وصية عائلية داخل مكتبة القصر الفاخرة وسط مقتنيات نادرة ومراقبة أمنية معطّلة.',
    ],
    victims: [
      { name: 'سليمان باشا المنياوي', title: 'جامع تحف ومخطوطات نادرة', bioHook: 'كان يستعد لبيع مخطوطة تساوي ثروة' },
      { name: 'الدكتور فؤاد الشهابي', title: 'أستاذ آثار ومؤرخ', bioHook: 'هدّد بكشف تزييف في مجموعة القصر' },
      { name: 'ليلى هانم رأفت', title: 'مالكة دار المزادات', bioHook: 'غيّرت بنود وصيتها قبل الحفل بساعات' },
    ],
    weapons: [
      {
        name: 'سم الأكونيت في فنجان القهوة',
        forensicTrace: 'آثار قلويد نباتي نادر في رواسب الفنجان المكسور قرب المكتب.',
        causeOfDeath: 'تسمم حاد سريع المفعول',
      },
      {
        name: 'خنجر دمشقي أثري',
        forensicTrace: 'زاوية الطعنة تطابق نصلاً مزخرفاً مفقوداً من خزانة العرض الزجاجية.',
        causeOfDeath: 'طعنة نافذة في الصدر',
      },
      {
        name: 'تمثال برونزي ثقيل',
        forensicTrace: 'بقايا ألياف مخملية ودماء مجهرية على قاعدة تمثال مكسور.',
        causeOfDeath: 'ضربة قاتلة في مؤخرة الرأس',
      },
      {
        name: 'حبل ستائر حريري',
        forensicTrace: 'كدمات عنقية وخيوط حرير ذهبي عالقة بأظافر الضحية.',
        causeOfDeath: 'اختناق متعمد',
      },
    ],
    motives: [
      { name: 'إخفاء اختلاس مالي ضخم', recordEvidence: 'كشف حساب سري يثبت عجزاً بقيمة 4 ملايين جنيه وقعّت الضحية على تجميده.' },
      { name: 'الاستيلاء على الميراث والوصية', recordEvidence: 'مسودة وصية محروقة جزئياً في المدفأة تستبعد أحد الحضور تماماً.' },
      { name: 'إسكات فضيحة تزوير آثار', recordEvidence: 'تقرير فحص معملي يفضح استبدال قطع أصلية بأخرى مقلدة منذ عامين.' },
      { name: 'الانتقام لابتزاز قديم', recordEvidence: 'مظروف رسائل تهديد مخفي داخل درج سري يحمل توقيعاً مشفراً.' },
    ],
    timeSlots: ['11:20 مساءً', '12:05 بعد منتصف الليل', '10:45 مساءً'],
  },
  train: {
    key: 'train',
    locations: ['قطار الشرق السريع الليلي', 'قطار الصعيد الملكي الخاص', 'عربة الصالون في القطار العابر'],
    descriptions: [
      'رحلة ليلية فاخرة تقطع الصحراء وسط عاصفة رملية، وتوقّف القطار اضطرارياً عند محطة مهجورة لحظة اكتشاف الجريمة.',
      'عربة الدرجة الأولى المغلقة في قطار خاص يضم أربعة مسافرين فقط بين محطتين تفصلهما ساعات.',
    ],
    victims: [
      { name: 'مراد بيك العسال', title: 'صحفي استقصائي بارز', bioHook: 'كان يحمل حقيبة وثائق ستُنشر صباح الغد' },
      { name: 'نادر السيوفي', title: 'تاجر ألماس دولي', bioHook: 'أخفى جوهرة نادرة داخل مقصورته المغلقة' },
      { name: 'سهام كامل', title: 'مستشارة قانونية لشركة كبرى', bioHook: 'اكتشفت صفقة مشبوهة قبل صعودها القطار' },
    ],
    weapons: [
      {
        name: 'مخدر الكلوروفورم مع كتم الأنفاس',
        forensicTrace: 'منديل مبلل بمادة كيميائية متطايرة عُثر عليه أسفل مقعد الصالون.',
        causeOfDeath: 'اختناق كيميائي',
      },
      {
        name: 'سكين فضية من عربة الطعام',
        forensicTrace: 'نصل مفقود من طاقم المطبخ يحمل بصمات ممسوحة بعناية بقطعة قماش.',
        causeOfDeath: 'جرح غائر في الشريان السباتي',
      },
      {
        name: 'حقنة إنسولين بجرعة قاتلة',
        forensicTrace: 'أثر وخز دقيق خلف الأذن وغطاء إبرة مرمي في سلة الممر.',
        causeOfDeath: 'صدمة دوائية حادة',
      },
      {
        name: 'قضيب فولاذي لفرامل الطوارئ',
        forensicTrace: 'خدوش معدنية وزيت شحم صناعي متطابق مع قفازات ملطخة.',
        causeOfDeath: 'ارتجاج دماغي قاتل',
      },
    ],
    motives: [
      { name: 'منع نشر ملف فساد خطير', recordEvidence: 'مسودة مقال صحفي مفصّلة مختومة بعبارة "للنشر الفوري" في حقيبة الضحية.' },
      { name: 'سرقة ماسة نادرة لا تُقدّر بثمن', recordEvidence: 'إيصال خزنة القطار يكشف فتح الخزنة بالمفتاح الاحتياطي قبل التوقف بـ 10 دقائق.' },
      { name: 'تصفية حساب قديم من رحلة سابقة', recordEvidence: 'تذكرة قديمة وصورة ممزقة تثبت وجود الضحية في حادثة اختفاء سابقة.' },
      { name: 'الفرار من ديون وملاحقة قضائية', recordEvidence: 'برقية عاجلة تطالب الضحية بتسليم شيك الضمان عند الوصول.' },
    ],
    timeSlots: ['01:15 فجراً', '11:50 مساءً', '02:10 فجراً'],
  },
  yacht: {
    key: 'yacht',
    locations: ['يخت اللؤلؤة النيلي', 'اليخت الملكي في البحر الأحمر', 'مركب الباشا الذهبي'],
    descriptions: [
      'يخت فاخر راسٍ في عرض المياه الهادئة بعيداً عن الشاطئ؛ لا قوارب نجاة تحركت ولا أحد غادر المتن منذ الغروب.',
      'حفل عشاء خاص على متن يخت كلاسيكي تحوّل إلى مسرح جريمة حين انقطع اللاسلكي وغرقت القمرة الرئيسية في الظلام.',
    ],
    victims: [
      { name: 'شريف باشا البحراوي', title: 'مليونير ومالك أسطول شحن', bioHook: 'كان على وشك تسليم مفاتيح شركته لشخص غير متوقع' },
      { name: 'ياسمين الفقي', title: 'مصممة مجوهرات شهيرة', bioHook: 'اكتشفت سرقة تصاميمها قبيل الإبحار' },
      { name: 'اللواء متقاعد عادل ناصف', title: 'رئيس أمن سابق', bioHook: 'استدعى الجميع لكشف خائن قديم الليلة' },
    ],
    weapons: [
      {
        name: 'سم سمكة البخاخ في مشروب العشاء',
        forensicTrace: 'شلل عصبي حاد وبقايا سم بحري في الكأس الزرقاء المحطمة.',
        causeOfDeath: 'توقف تنفسي نتيجة سم بحري',
      },
      {
        name: 'رمح صيد معدني قصير',
        forensicTrace: 'تطابق قطر الجرح مع رأس رمح مفقود من مخزن الغوص السفلي.',
        causeOfDeath: 'إصابة نافذة في الظهر',
      },
      {
        name: 'بوصلة نحاسية ثقيلة',
        forensicTrace: 'زجاج البوصلة مهشم وبصمة جزئية من زيت المحركات على الحافة.',
        causeOfDeath: 'ضربة عنيفة على الصدغ',
      },
      {
        name: 'كابل كهربائي معرّى في الحوض',
        forensicTrace: 'حروق موضعية وآثار فصل متعمد لقاطع الحماية الرئيسي.',
        causeOfDeath: 'صعق كهربائي متعمد',
      },
    ],
    motives: [
      { name: 'الاستحواذ على صفقة الميناء الجديد', recordEvidence: 'عقد شراكة موقع بالأحرف الأولى يمنح المنافس الحصة الأكبر في حال وفاة الضحية.' },
      { name: 'التستر على تهريب عبر سفن الشحن', recordEvidence: 'سجل شحنات بحري مشفر يربط سفينة مفقودة بأحد ركاب اليخت.' },
      { name: 'الغدر بسبب خيانة عاطفية ومالية', recordEvidence: 'رسالة هاتفية محذوفة مسترجعة تتوعد الضحية بكشف الأسرار الليلة.' },
      { name: 'سرقة خزنة المجوهرات الخاصة', recordEvidence: 'مخطط تفصيلي لقمرة القيادة وموقع الخزنة مخبأ داخل حقيبة السفر.' },
    ],
    timeSlots: ['10:30 مساءً', '11:55 مساءً', '01:05 فجراً'],
  },
};

const SUSPECT_POOL: SuspectArchetype[] = [
  {
    name: 'فريد الدسوقي',
    title: 'الشريك التجاري',
    age: 49,
    relation: 'شريك أعمال منذ 12 عاماً',
    demeanor: 'هادئ ومتحفظ بشكل مريب',
    avatarVariant: 0,
    innocentSecret: 'كان يتفاوض سراً مع منافس لبيع حصته دون علم الضحية.',
    guiltyAlibiClaim: 'كنت في الشرفة أدخن وحدي طوال تلك الساعة.',
    innocentAlibiClaim: 'كنت أراجع العقود في غرفتي وأرسلت بريداً إلكترونياً في تمام الوقت.',
    alibiHole: 'رماد سيجارته لم يُعثر عليه في الشرفة، بل وُجد حذاء موحل في الممر الخلفي يطابق مقاسه.',
  },
  {
    name: 'ليلى المنصوري',
    title: 'السكرتيرة الخاصة',
    age: 33,
    relation: 'مديرة أعمال الضحية ومخزن أسراره',
    demeanor: 'متوترة وتراقب ردود أفعال الجميع',
    avatarVariant: 1,
    innocentSecret: 'أخفت نسخة من ملف ضريبي لتحمي شقيقها من الملاحقة.',
    guiltyAlibiClaim: 'كنت أرتب الملفات في الطابق العلوي ولم أسمع أي ضجيج.',
    innocentAlibiClaim: 'كنت أتحدث هاتفياً مع المحامي من الغرفة المجاورة.',
    alibiHole: 'سجل المكالمات يثبت أن هاتفها كان مغلقاً لمدة 25 دقيقة وقت وقوع الجريمة.',
  },
  {
    name: 'الدكتور طارق زهران',
    title: 'الطبيب الشخصي',
    age: 44,
    relation: 'الطبيب المرافق منذ سنوات',
    demeanor: 'دقيق ومنطقي يتحدث بنبرة باردة',
    avatarVariant: 2,
    innocentSecret: 'كان يصرف للضحية مسكنات غير مرخصة مقابل أتعاب باهظة.',
    guiltyAlibiClaim: 'كنت في مقصورتي أقرأ مجلة طبية منذ العاشرة مساءً.',
    innocentAlibiClaim: 'كنت أفحص حقيبتي الطبية في الممر أمام غرفة الطعام.',
    alibiHole: 'مفاتيح خزنة الأدوية الخاصة به فُقدت ثم أُعيدت وعليها آثار دماء أو مادة غريبة.',
  },
  {
    name: 'نورين عبد العزيز',
    title: 'وريثة وخبيرة فنون',
    age: 29,
    relation: 'قريبة الضحية من الدرجة الثانية',
    demeanor: 'واثقة وساخرة رغم هول الموقف',
    avatarVariant: 3,
    innocentSecret: 'تغرق في ديون مقامرة سرية وتخشى الفضيحة أمام العائلة.',
    guiltyAlibiClaim: 'كنت ألتقط صوراً للمكان في الجانب البعيد.',
    innocentAlibiClaim: 'كنت أستمع للموسيقى بسماعات الرأس في الصالون الغربي.',
    alibiHole: 'كاميرا المراقبة المعطلة جزئياً التقطت طرف وشاحها الأحمر قرب مسرح الجريمة.',
  },
  {
    name: 'اللواء كمال حشمت',
    title: 'مستشار أمني',
    age: 57,
    relation: 'حارس الثقة القديم للضحية',
    demeanor: 'صارم وقليل الكلام',
    avatarVariant: 4,
    innocentSecret: 'تلقى رشوة لغض الطرف عن ثغرة أمنية في الشهر الماضي.',
    guiltyAlibiClaim: 'كنت أقوم بجولة تفقدية حول المداخل الخارجية.',
    innocentAlibiClaim: 'كنت عند غرفة المولدات أحاول إصلاح الإضاءة.',
    alibiHole: 'ساعة يده تحطمت وتوقفت عند دقيقة الوفاة نفسها أثناء شجار قصير.',
  },
  {
    name: 'سلمى الشاذلي',
    title: 'صحفية ومؤلفة',
    age: 36,
    relation: 'تكتب سيرة الضحية الذاتية',
    demeanor: 'فضولية وتطرح أسئلة أكثر مما تجيب',
    avatarVariant: 1,
    innocentSecret: 'كانت تسجل حوارات الضحية خفية لنشر كتاب مثير للجدل.',
    guiltyAlibiClaim: 'كنت أدون ملاحظاتي في الرواق المظلم.',
    innocentAlibiClaim: 'كنت في المكتبة أبحث عن أرشيف الصحف القديمة.',
    alibiHole: 'مسجل الصوت الخاص بها يحتوي على 12 ثانية محذوفة في اللحظة الحاسمة.',
  },
  {
    name: 'هشام البلتاجي',
    title: 'مهندس صيانة ومعدات',
    age: 41,
    relation: 'مشرف الصيانة والأنظمة',
    demeanor: 'عملي لكنه يتهرب من النظر في العيون',
    avatarVariant: 0,
    innocentSecret: 'استبدل قطعاً أصلية بأخرى رخيصة وربح الفارق المالي.',
    guiltyAlibiClaim: 'كنت في غرفة التحكم أفحص لوحة الكهرباء.',
    innocentAlibiClaim: 'كنت أصلح قفل النافذة في الممر الشرقي.',
    alibiHole: 'هو الوحيد الذي يملك شفرة تعطيل الإنذار، وقد استخدمت قبل الجريمة بـ 3 دقائق.',
  },
  {
    name: 'ماجدولين رزق',
    title: 'عازفة ومغنية أوبرا',
    age: 38,
    relation: 'ضيفة شرف وصديقة قديمة',
    demeanor: 'درامية وسريعة الانفعال',
    avatarVariant: 3,
    innocentSecret: 'كانت على علاقة سرية بأحد الخصوم اللدودين للضحية.',
    guiltyAlibiClaim: 'كنت أتدرب على المقطوعة الموسيقية في غرفتي.',
    innocentAlibiClaim: 'كنت أحتسي الشاي في الشرفة المطلة على الساحة.',
    alibiHole: 'أحد الحضور أكد أن الغرفة كانت صامتة تماماً خلال وقت الجريمة.',
  },
];

function pickRandom<T>(arr: T[], randomFn: () => number): T {
  return arr[Math.floor(randomFn() * arr.length)];
}

function shuffle<T>(arr: T[], randomFn: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateProceduralCase(
  settingKey: SettingKey,
  previousSignatures: Set<string> = new Set(),
  randomFn: () => number = Math.random
): CaseSecret {
  const tpl = SETTINGS[settingKey];

  let location = pickRandom(tpl.locations, randomFn);
  let victim = pickRandom(tpl.victims, randomFn);
  let shuffledSuspects = shuffle(SUSPECT_POOL, randomFn).slice(0, 4);
  let culpritIdx = Math.floor(randomFn() * 4);
  let weaponPool = shuffle(tpl.weapons, randomFn);
  let motivePool = shuffle(tpl.motives, randomFn);

  // Avoid repeating recent victim + culprit + location combos
  for (let attempt = 0; attempt < 8; attempt++) {
    const sig = `${location}|${victim.name}|${shuffledSuspects[culpritIdx].name}`;
    if (!previousSignatures.has(sig)) break;
    location = pickRandom(tpl.locations, randomFn);
    victim = pickRandom(tpl.victims, randomFn);
    shuffledSuspects = shuffle(SUSPECT_POOL, randomFn).slice(0, 4);
    culpritIdx = Math.floor(randomFn() * 4);
    weaponPool = shuffle(tpl.weapons, randomFn);
    motivePool = shuffle(tpl.motives, randomFn);
  }

  const trueWeaponObj = weaponPool[0];
  const trueMotiveObj = motivePool[0];
  const timeOfDeath = pickRandom(tpl.timeSlots, randomFn);
  const settingDesc = pickRandom(tpl.descriptions, randomFn);
  const caseNumber = `CASE-${Math.floor(1000 + randomFn() * 9000)}`;

  const suspects: SuspectSecret[] = shuffledSuspects.map((arch, idx) => {
    const isCulprit = idx === culpritIdx;
    const alibi = isCulprit ? arch.guiltyAlibiClaim : arch.innocentAlibiClaim;
    const secret = isCulprit
      ? `هو الجاني الحقيقي؛ خطط للجريمة بدافع (${trueMotiveObj.name}) مستخدماً (${trueWeaponObj.name}).`
      : arch.innocentSecret;

    return {
      id: `suspect-${idx + 1}`,
      name: arch.name,
      title: arch.title,
      age: arch.age,
      relationToVictim: arch.relation,
      alibi,
      demeanor: arch.demeanor,
      avatarVariant: arch.avatarVariant,
      suggestedQuestions: [
        `أين كنت تحديداً عند الساعة ${timeOfDeath}؟`,
        `ما طبيعة خلافك الأخير مع ${victim.name}؟`,
        `هل لاحظت شيئاً مريباً قرب مسرح الجريمة؟`,
      ],
      secret,
      motive: isCulprit ? trueMotiveObj.name : motivePool[(idx + 1) % motivePool.length].name,
      isCulprit,
      presetAnswers: isCulprit
        ? [
            `أقسم أنني لم أقترب من المكان! ${arch.guiltyAlibiClaim} لا أعرف كيف توصلتم لغير ذلك.`,
            `علاقتنا كانت مهنية تماماً، نعم حدث نقاش حاد قبل يومين لكنه انتهى في حينه.`,
            `ربما كان أحدهم يحاول إبعاد الشبهات عنه وزرع أدلة ضدي!`,
          ]
        : [
            `كما ذكرت للمحققين: ${arch.innocentAlibiClaim} لم أغادر موقعي لحظة واحدة.`,
            `سأعترف بشيء واحد كي لا أُتهم بالقتل: ${arch.innocentSecret} لكن يدي لم تتلطخ بالدم.`,
            `انتبهوا جيداً إلى ${shuffledSuspects[culpritIdx].name}، فقد بدا متوتراً للغاية قبل انقطاع النور!`,
          ],
    };
  });

  const culprit = suspects[culpritIdx];
  const innocent1 = suspects[(culpritIdx + 1) % 4];
  const innocent2 = suspects[(culpritIdx + 2) % 4];
  const innocent3 = suspects[(culpritIdx + 3) % 4];

  const culpritArch = shuffledSuspects[culpritIdx];

  const clues: ClueSecret[] = [
    // Round 1 Clues (3)
    {
      id: 'clue-1',
      title: 'تقرير الفحص الشرعي الأولي',
      category: 'forensic',
      locationHint: 'طاولة الطب الشرعي',
      roundAvailable: 1,
      detail: `أثبت الفحص أن الوفاة وقعت عند ${timeOfDeath} بسبب ${trueWeaponObj.causeOfDeath}. ${trueWeaponObj.forensicTrace}`,
    },
    {
      id: 'clue-2',
      title: 'ملاحظة مكتوبة بخط متعجل',
      category: 'scene',
      locationHint: 'جيب معطف الضحية',
      roundAvailable: 1,
      detail: `ورقة مطوية كتب عليها ${victim.name}: "موعدنا الحاسم الليلة، لن أسمح باستمرار الخداع بعد الآن".`,
    },
    {
      id: 'clue-3',
      title: `شهادة جانبية حول ${innocent1.name}`,
      category: 'records',
      locationHint: 'سجل الاستقبال',
      roundAvailable: 1,
      detail: `ظن البعض أن ${innocent1.name} متورط، لكن سجلات المكان تثبت إخفاءه لأمر آخر: ${innocent1.secret}`,
    },
    // Round 2 Clues (3)
    {
      id: 'clue-4',
      title: 'ثغرة زمنية في رواية أحد الحضور',
      category: 'scene',
      locationHint: 'الممر الرئيسي',
      roundAvailable: 2,
      detail: `بمراجعة التوقيت الدقيق عند ${timeOfDeath} تبين تناقض خطير يخص ${culprit.name}: ${culpritArch.alibiHole}`,
    },
    {
      id: 'clue-5',
      title: 'وثيقة الدافع الخفي',
      category: 'records',
      locationHint: 'الخزنة المقفلة جزئياً',
      roundAvailable: 2,
      detail: `${trueMotiveObj.recordEvidence} وتشير الأحرف الأولى في الهامش إلى ارتباط مباشر بـ ${culprit.name}.`,
    },
    {
      id: 'clue-6',
      title: `تبرئة جزئية لـ ${innocent2.name}`,
      category: 'forensic',
      locationHint: 'تقرير البصمات',
      roundAvailable: 2,
      detail: `فحص البصمات يثبت أن ${innocent2.name} لم يلمس أداة الجريمة، وإنما كان يخشى انكشاف أمره: ${innocent2.secret}`,
    },
    // Round 3 Clues (3)
    {
      id: 'clue-7',
      title: 'الدليل المادي القاطع',
      category: 'forensic',
      locationHint: 'مخبأ خلف اللوحة / الخزانة',
      roundAvailable: 3,
      detail: `عُثر على أثر يربط (${trueWeaponObj.name}) مباشرة بـ ${culprit.name}؛ إذ تطابقت بقايا الألياف والزيت مع مقتنياته الشخصية.`,
    },
    {
      id: 'clue-8',
      title: 'سجل التحركات الأخيرة',
      category: 'records',
      locationHint: 'مذكرة الخدمة الليلية',
      roundAvailable: 3,
      detail: `شهادة العامل المناوب تؤكد رؤية ${culprit.name} يغادر موقع الجريمة مسرعاً قبل إطلاق صافرة الإنذار بدقيقتين، بينما كان ${innocent3.name} في موقع بعيد.`,
    },
    {
      id: 'clue-9',
      title: 'اعتراف صامت في مسودة غير مرسلة',
      category: 'scene',
      locationHint: 'أسفل السجادة / المقعد',
      roundAvailable: 3,
      detail: `رسالة موجهة إلى ${culprit.name} يطلب فيها الضحية تصفية الأمر وإلا سيفضح (${trueMotiveObj.name}) أمام الجميع صباحاً.`,
    },
  ];

  const twists: TwistEvent[] = [
    {
      round: 2,
      title: 'تطور خطير: انكشاف ثغرة في حجج الغياب',
      description: `أبلغ خبير الأدلة عن تلاعب بساعة الجدار في ${location} بمقدار 15 دقيقة، ما ينسف حجة الغياب التي اعتمد عليها أحد المشتبه بهم!`,
    },
    {
      round: 3,
      title: 'تطور حاسم: العثور على المخبأ السري',
      description: `خلال تفتيش دقيق لـ ${location}، سقط جزء مخفي كشف عن بقايا أداة الجريمة والرسالة الأخيرة للضحية ${victim.name}.`,
    },
  ];

  const fullSolution = `نفّذ ${culprit.name} (${culprit.title}) الجريمة في ${location} عند الساعة ${timeOfDeath} مستخدماً (${trueWeaponObj.name}). كان دافعه الحقيقي (${trueMotiveObj.name}) بعد أن هدده ${victim.name} بكشف الحقيقة. حاول ${culprit.name} التمويه بادعاء (${culprit.alibi})، لكن الأدلة الجنائية كشفت تناقض روايته وربطته مباشرة بأداة الجريمة.`;

  return {
    caseNumber,
    title: `جريمة في ${location}`,
    settingKey,
    settingDescription: `${settingDesc} (${location}).`,
    victimName: victim.name,
    victimTitle: victim.title,
    timeOfDeath,
    causeOfDeath: trueWeaponObj.causeOfDeath,
    openingSummary: `عُثر على ${victim.name} (${victim.title}) جثة هامدة في ${location}. ${victim.bioHook}، والآن المشتبه بهم الأربعة محاصرون مع فريق التحقيق.`,
    suspects,
    clues,
    candidateWeapons: weaponPool.map((w) => w.name),
    candidateMotives: motivePool.map((m) => m.name),
    twists,
    culpritId: culprit.id,
    trueWeapon: trueWeaponObj.name,
    trueMotive: trueMotiveObj.name,
    fullSolution,
  };
}

export function answerProceduralInterrogation(
  suspect: SuspectSecret,
  question: string,
  presetIndex?: number
): string {
  if (
    typeof presetIndex === 'number' &&
    presetIndex >= 0 &&
    presetIndex < suspect.presetAnswers.length
  ) {
    return suspect.presetAnswers[presetIndex];
  }

  const q = question.trim();
  if (q.includes('أين') || q.includes('فين') || q.includes('وقت') || q.includes('ساعة')) {
    return suspect.isCulprit
      ? `قلت لكم بوضوح: ${suspect.alibi}. لماذا تعيدون نفس السؤال وكأنكم تبحثون عن شماعة؟`
      : `كنت في مكاني المحدد: ${suspect.alibi}. يمكنك التحقق من بقية الأدلة.`;
  }
  if (q.includes('سبب') || q.includes('خلاف') || q.includes('دافع') || q.includes('مال') || q.includes('فلوس')) {
    return suspect.isCulprit
      ? `لا يوجد أي دافع يدفعني لارتكاب جريمة! أعتقد أنكم تلاحقون خيوطاً وهمية.`
      : `لأكون صريحاً معك، لدي سر صغير أخفيته خوفاً من الفضيحة (${suspect.secret})، لكنه لا يبرر القتل أبداً.`;
  }
  if (q.includes('أداة') || q.includes('سم') || q.includes('سلاح') || q.includes('قتل')) {
    return suspect.isCulprit
      ? `لم ألمس أي أداة جريمة! من يتهمني عليه أن يقدم دليلاً مادياً قاطعاً.`
      : `لم أرَ الأداة بنفسي، لكن تصرفات أحد الموجودين هنا كانت مريبة قبل انقطاع الإضاءة.`;
  }

  return suspect.isCulprit
    ? `تلك مجرد تكهنات لا أساس لها. ${suspect.alibi} ولن أضيف كلمة أخرى دون محامٍ.`
    : `صدقني يا حضرة المحقق، أنا بريء تماماً من دمه، كل ما يشغلني كان (${suspect.secret}).`;
}
