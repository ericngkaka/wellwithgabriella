export type Lang = 'zh' | 'en';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface Credential {
  id: string;
  nameEn: string;
  nameZh: string;
  issuer: string;
  year?: string;
}

export interface ServicePackage {
  id: string;
  featured?: boolean;
  name: LocalizedText;
  audience: LocalizedText;
  duration: LocalizedText;
  price: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: {
    zh: string[];
    en: string[];
  };
}

export interface DistrictInfo {
  id: string;
  name: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  venueNote: LocalizedText;
  transitNote: LocalizedText;
  coverage: {
    zh: string[];
    en: string[];
  };
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  directAnswer: LocalizedText;
  details?: LocalizedText;
}

export interface Testimonial {
  id: string;
  name: LocalizedText;
  meta?: LocalizedText;
  photo: string;
  photoAlt: LocalizedText;
  quote: LocalizedText;
}

/**
 * Single Source of Truth ("事實表") for WellWithGabriella.
 * Keep NAP, positioning, credentials, pricing, and links identical here
 * so every page and JSON-LD schema stays 100% consistent.
 */
export const siteConfig = {
  brandName: 'WellWithGabriella',
  coachName: 'Gabriella',
  siteUrl: 'https://wellwithgabriella.com',

  // TODO: Confirm email and optional YouTube / LinkedIn URLs before launch
  contact: {
    whatsappNumber: '85297519562',
    whatsappDisplay: '+852 9751 9562',
    telephone: '+852-9751-9562',
    email: 'hello@wellwithgabriella.com',
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScFWnxs8a2MZqnS6veV-2ghlurG43afQd_5YWvi9jh-FVLBEg/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScFWnxs8a2MZqnS6veV-2ghlurG43afQd_5YWvi9jh-FVLBEg/viewform?embedded=true',
    replyPromise: {
      zh: '一般於 24 小時內回覆 WhatsApp 或電郵查詢',
      en: 'Typically replies to WhatsApp and email inquiries within 24 hours',
    },
  },

  socials: {
    instagram: 'https://www.instagram.com/being_well_g/',
    instagramHandle: '@being_well_g',
    youtube: '', // Optional: add YouTube channel URL for schema sameAs
    linkedin: '', // Optional: add LinkedIn profile URL for schema sameAs
  },

  priceRange: 'HK$700 - HK$1,000',
  hourlyRateText: {
    zh: 'HK$700 – $1,000 / 小時',
    en: 'HK$700 – $1,000 / hour',
  },

  districts: {
    zh: ['紅磡', '跑馬地'],
    en: ['Hung Hom', 'Happy Valley'],
  },

  // Niche positioning (1 target group + 1 clear outcome)
  positioning: {
    zh: {
      h1: '30+ 女性私人健身教練｜功能性訓練、正念體態改善，以及銀髮族訓練',
      directSummary:
        'WellWithGabriella 由具備 NASM-CES 矯正性訓練、CFSC 功能性肌力及 NKT 神經動能治療資歷的女教練 Gabriella 主理，用功能性訓練幫久坐人群改善核心無力與體態，同時把運動當作照顧壓力與精神狀態的入口。協助學員從動作評估出發，安全地建立肌力並養成可持續的健康習慣。',
      eyebrow: '致力讓健身回歸身心健康的初心',
    },
    en: {
      h1: '30+ Women’s Personal Trainer | Functional Training, Mindful Posture & Senior Fitness',
      directSummary:
        'WellWithGabriella is led by female coach Gabriella—certified in NASM-CES Corrective Exercise, CFSC Functional Strength, and NKT Neurokinetic Therapy—helping desk-bound adults improve core weakness and posture through functional training while using movement to care for stress and mental well-being. Every journey starts with a movement assessment to build strength safely and sustain lifelong healthy habits.',
      eyebrow: 'Bringing Fitness Back to Mind-Body Wellness',
    },
  },

  credentials: [
    {
      id: 'nasm-icpt',
      nameEn: 'International Certified Personal Trainer (NASM-ICPT)',
      nameZh: '美國國家運動醫學院國際認證私人健身教練',
      issuer: 'National Academy of Sports Medicine (NASM)',
    },
    {
      id: 'nasm-ces',
      nameEn: 'Corrective Exercise Specialist (NASM-CES)',
      nameZh: '美國國家運動醫學院矯正性訓練專家',
      issuer: 'National Academy of Sports Medicine (NASM)',
    },
    {
      id: 'cfsc',
      nameEn: 'Certified Functional Strength Coach (CFSC) Level 1, 2',
      nameZh: '美國功能性肌力教練認證（一級及二級）',
      issuer: 'Certified Functional Strength Coach (CFSC)',
    },
    {
      id: 'frsa',
      nameEn: 'Functional Training Specialist (FRSA)',
      nameZh: 'FRSA 功能性訓練專家',
      issuer: 'FRSA',
    },
    {
      id: 'harvard',
      nameEn: 'Harvard Medical School Lifestyle and Wellness Coaching',
      nameZh: '哈佛生活與身心健康教練課程',
      issuer: 'Harvard Medical School',
    },
    {
      id: 'nkt',
      nameEn: 'Neurokinetic Therapy Lv1',
      nameZh: '神經動能治療一級認證',
      issuer: 'NeuroKinetic Therapy (NKT)',
    },
  ] satisfies Credential[],

  // TODO: Confirm exact 3 service tiers, session counts, and pricing within HK$700-$1,000/hr
  packages: [
    {
      id: 'assessment',
      name: {
        zh: '首次體態與動作評估體驗堂',
        en: 'Initial Movement & Posture Assessment',
      },
      audience: {
        zh: '首次接觸或希望找出痛症／代償根源之學員',
        en: 'First-time clients seeking movement screening and a tailored plan',
      },
      duration: {
        zh: '60 分鐘｜1 堂',
        en: '60 mins · 1 session',
      },
      price: {
        zh: 'HK$700 – $1,000（待定實價）',
        en: 'HK$700 – $1,000 (exact rate TBC)',
      },
      location: {
        zh: '紅磡／跑馬地',
        en: 'Hung Hom / Happy Valley',
      },
      summary: {
        zh: '適合初次體驗之 60 分鐘一對一評估課，透過 NKT 及功能性動作篩查了解關節活動度與代償模式，制定個人化訓練藍圖，收費介乎 HK$700–$1,000。',
        en: 'A 60-minute 1-on-1 diagnostic session using NKT and functional movement screening to identify compensations and map out your training plan (HK$700–$1,000).',
      },
      highlights: {
        zh: ['靜態及動態體態評估', 'NKT 肌肉代償與動作測試', '制定階段性肌力與矯正計劃'],
        en: [
          'Static & dynamic posture assessment',
          'NKT muscle compensation screening',
          'Personalized corrective & strength roadmap',
        ],
      },
    },
    {
      id: 'corrective-10',
      featured: true,
      name: {
        zh: '一對一矯正及功能性肌力課程（10 堂）',
        en: '1-on-1 Corrective & Functional Strength (10 Sessions)',
      },
      audience: {
        zh: '希望改善姿勢、建立核心穩定及無痛增肌之學員',
        en: 'Clients aiming to fix posture, build core stability, and gain strength pain-free',
      },
      duration: {
        zh: '每堂 60 分鐘｜10 堂',
        en: '60 mins / session · 10 sessions',
      },
      price: {
        zh: 'HK$700 – $1,000 / 堂（待定套票價）',
        en: 'HK$700 – $1,000 / session (package TBC)',
      },
      location: {
        zh: '紅磡／跑馬地',
        en: 'Hung Hom / Happy Valley',
      },
      summary: {
        zh: '每週 1–2 堂 60 分鐘進階訓練，結合 NASM-CES 矯正策略與 CFSC 功能性肌力課表，從動作控制過渡到全身力量提升，每堂 HK$700–$1,000。',
        en: '10 weekly or bi-weekly 60-minute sessions combining NASM-CES corrective drills and CFSC progressive strength training at HK$700–$1,000 per session.',
      },
      highlights: {
        zh: ['每次課前動作微調與熱身', '循序漸進負重與核心控制', '課後居家伸展與練習指引'],
        en: [
          'Pre-session mobility & activation prep',
          'Progressive functional strength programming',
          'Take-home mobility & posture cues',
        ],
      },
    },
    {
      id: 'lifestyle-20',
      name: {
        zh: '長期體態重塑與身心健康指導（20 堂）',
        en: 'Long-Term Strength & Lifestyle Coaching (20 Sessions)',
      },
      audience: {
        zh: '追求長期體能進步、減壓及生活習慣重塑之學員',
        en: 'Clients seeking lasting body recomposition and sustainable wellness habits',
      },
      duration: {
        zh: '每堂 60 分鐘｜20 堂',
        en: '60 mins / session · 20 sessions',
      },
      price: {
        zh: 'HK$700 – $1,000 / 堂（待定套票價）',
        en: 'HK$700 – $1,000 / session (package TBC)',
      },
      location: {
        zh: '紅磡／跑馬地',
        en: 'Hung Hom / Happy Valley',
      },
      summary: {
        zh: '結合功能性肌力週期訓練及 Harvard 生活與身心健康教練方法，配合睡眠、壓力與日常活動建議，建立長期可持續嘅健康節奏，每堂 HK$700–$1,000。',
        en: '20-session periodized functional strength program paired with Harvard-informed lifestyle and wellness habit coaching at HK$700–$1,000 per session.',
      },
      highlights: {
        zh: ['週期化力量與體能追蹤', '結合日常生活及作息習慣調整', '定期覆檢體態與動作品質'],
        en: [
          'Periodized strength progression tracking',
          'Practical lifestyle, sleep & recovery habits',
          'Periodic movement reassessment checkpoints',
        ],
      },
    },
  ] satisfies ServicePackage[],

  districtDetails: [
    {
      id: 'hung-hom',
      name: { zh: '紅磡 Hung Hom', en: 'Hung Hom' },
      headline: {
        zh: '紅磡一對一私人健身訓練',
        en: '1-on-1 Personal Training in Hung Hom',
      },
      summary: {
        zh: '於紅磡區提供一對一私人健身指導，鄰近黃埔及紅磡站一帶，適合九龍區上班族及區內住客放工或晨間進行高效 60 分鐘訓練。',
        en: 'Conveniently located 1-on-1 personal training in Hung Hom near Whampoa and Hung Hom MTR, ideal for Kowloon professionals and local residents.',
      },
      venueNote: {
        zh: '授課場地：紅磡合作私人訓練室／預約制場地（具體地址將於預約確認後提供；可按需要補上）',
        en: 'Venue: Partner private training studio in Hung Hom (exact studio address shared upon booking confirmation)',
      },
      transitNote: {
        zh: '交通：鄰近港鐵黃埔站／紅磡站／何文田站',
        en: 'Transit: Accessible via Whampoa, Hung Hom, and Ho Man Tin MTR stations',
      },
      coverage: {
        zh: ['紅磡', '黃埔', '何文田', '土瓜灣'],
        en: ['Hung Hom', 'Whampoa', 'Ho Man Tin', 'To Kwa Wan'],
      },
    },
    {
      id: 'happy-valley',
      name: { zh: '跑馬地 Happy Valley', en: 'Happy Valley' },
      headline: {
        zh: '跑馬地一對一私人健身訓練',
        en: '1-on-1 Personal Training in Happy Valley',
      },
      summary: {
        zh: '於跑馬地提供安靜、專注度高的一對一私人健身及矯正訓練，遠離大型連鎖健身房擠迫環境，適合港島區女性及重視私隱與動作品質之學員。',
        en: 'Focused, uncrowded 1-on-1 personal training and corrective exercise sessions in Happy Valley, designed for clients who value privacy and movement precision.',
      },
      venueNote: {
        zh: '授課場地：跑馬地合作私人訓練室（具體地址將於預約確認後提供；可按需要補上）',
        en: 'Venue: Partner private training studio in Happy Valley (exact address shared upon booking confirmation)',
      },
      transitNote: {
        zh: '交通：鄰近跑馬地電車總站／銅鑼灣站步行或短程車程',
        en: 'Transit: Near Happy Valley Tram Terminus and minutes from Causeway Bay MTR',
      },
      coverage: {
        zh: ['跑馬地', '銅鑼灣', '大坑', '灣仔'],
        en: ['Happy Valley', 'Causeway Bay', 'Tai Hang', 'Wan Chai'],
      },
    },
  ] satisfies DistrictInfo[],

  faqs: [
    {
      id: 'locations-pricing',
      question: {
        zh: 'WellWithGabriella 喺邊度教？私人教練收費大概幾多？',
        en: 'Where does WellWithGabriella train clients and what are the rates?',
      },
      directAnswer: {
        zh: 'WellWithGabriella 主要喺香港紅磡及跑馬地提供一對一私人健身訓練，收費介乎每小時 HK$700 至 HK$1,000，視乎訓練方案及堂數而定。',
        en: 'WellWithGabriella offers 1-on-1 personal training in Hung Hom and Happy Valley, Hong Kong, with session rates ranging from HK$700 to HK$1,000 per hour depending on the program.',
      },
      details: {
        zh: '所有課程均為一對一專注指導，會先進行動作及體態評估再安排課表，不會硬性推銷不適合嘅大額套票。',
        en: 'Every program begins with an individual movement and posture screen before programming progressive sessions tailored to your goals.',
      },
    },
    {
      id: 'credentials-difference',
      question: {
        zh: 'Gabriella 有咩專業認證？同一般健身教練有咩分別？',
        en: 'What certifications does Gabriella hold, and how is her coaching different?',
      },
      directAnswer: {
        zh: 'Gabriella 持有 NASM-ICPT、NASM-CES（矯正訓練專家）、CFSC 一二級功能性肌力教練、FRSA、NKT 神經動能治療一級及哈佛生活與身心健康教練認證，專注先改善代償與活動度，再安全建立肌力。',
        en: 'Gabriella holds NASM-ICPT, NASM-CES (Corrective Exercise), CFSC Level 1 & 2, FRSA, Neurokinetic Therapy (NKT) Level 1, and Harvard Medical School Lifestyle and Wellness Coaching credentials—prioritizing pain-free movement quality before loading strength.',
      },
    },
    {
      id: 'beginners-pain',
      question: {
        zh: '完全冇健身經驗，或者成日肩頸腰背緊痛適唔適合跟 Gabriella 練？',
        en: 'Is training with Gabriella suitable for complete beginners or people with stiffness/discomfort?',
      },
      directAnswer: {
        zh: '非常適合。透過 NASM-CES 矯正訓練與 NKT 肌肉測試，Gabriella 會先搵出關節受限或肌肉過度代償嘅原因，由基礎呼吸、核心穩定與安全動作學起，唔會一嚟就盲目加重量。',
        en: 'Yes. Using NASM-CES corrective strategies and NKT screening, Gabriella identifies movement restrictions and muscle compensations first, building foundational core control and proper mechanics before adding load.',
      },
      details: {
        zh: '如有急性創傷或醫療診斷需要，建議先配合醫生或物理治療師評估，再銜接功能性肌力訓練。',
        en: 'For acute injuries or medical conditions, please obtain clearance from a physician or physiotherapist so training can safely complement your recovery.',
      },
    },
    {
      id: 'first-session',
      question: {
        zh: '第一堂體驗／評估會做啲咩？要準備啲咩？',
        en: 'What happens in the first assessment session, and what should I bring?',
      },
      directAnswer: {
        zh: '第一堂為 60 分鐘一對一評估及體驗，包括生活作息與目標了解、靜態及動態姿勢觀察、基礎動作測試及針對性熱身訓練；只需著輕便運動服裝及運動鞋並帶備水樽即可。',
        en: 'Your first 60-minute session covers goal and lifestyle intake, static/dynamic posture screening, functional movement testing, and guided activation work. Simply wear comfortable athletic clothes and sneakers and bring water.',
      },
    },
    {
      id: 'frequency',
      question: {
        zh: '一星期要上幾多堂先見到效果？',
        en: 'How many sessions per week are recommended to see results?',
      },
      directAnswer: {
        zh: '大多數初學或改善體態嘅學員每星期上 1 至 2 堂，配合每次 10–15 分鐘簡單居家練習，通常 4 至 8 週會感受到姿勢、動作流暢度同日常精神明顯改善。',
        en: 'Most clients train 1 to 2 times per week alongside brief 10–15 minute home mobility drills, typically noticing improvements in posture, movement ease, and daily energy within 4 to 8 weeks.',
      },
    },
    {
      id: 'language',
      question: {
        zh: '上堂可以用廣東話、普通話定英文溝通？',
        en: 'What languages are sessions conducted in?',
      },
      directAnswer: {
        zh: '所有一對一訓練及評估均可按學員需要以廣東話（繁體中文溝通）或全英語授課，確保每一個動作提示都清晰易明。',
        en: 'All 1-on-1 coaching and assessments can be conducted in Cantonese or English, depending on your preference.',
      },
    },
  ] satisfies FaqItem[],

  testimonials: [
    {
      id: 'jenny',
      name: { zh: 'Jenny', en: 'Jenny' },
      meta: { zh: '重訓與身心連結學員（2年）', en: 'Strength & Mind-Body Client (2 Years)' },
      photo: '/images/testimonials/jenny.jpg',
      photoAlt: { zh: '學員 Jenny 相片', en: 'Client Jenny portrait' },
      quote: {
        zh: 'Gabriella 改變了我對重訓的概念。她耐心聆聽，解釋及指導令我明白對身體的訓練除了力量也要溫柔的心。她很了解如何從身心靈多方面慢慢拆解身體的阻礙（也就是重拾身心的連結）。重訓過程中令我了解肌肉藏著的記憶，已習慣身體虚弱的我，現在竟然有信心多方面會慢慢變好。非常多謝 Gabriella！',
        en: 'Gabriella completely changed how I view strength training. Through her patient listening, clear explanations, and guidance, I learned that training the body requires gentleness alongside strength. She understands how to gradually release physical blocks from a holistic mind-body perspective and rebuild that connection. Even though I had grown used to feeling physically weak, I now genuinely feel confident that things will keep improving. Thank you so much, Gabriella!',
      },
    },
    {
      id: 'ada',
      name: { zh: 'Ada', en: 'Ada' },
      meta: { zh: '健身訓練學員（3年）', en: 'Strength Training Client (3 Years)' },
      photo: '/images/testimonials/ada.jpg',
      photoAlt: { zh: '學員 Ada 相片', en: 'Client Ada photo' },
      quote: {
        zh: '最初做gym係想加快新陳代謝可以食多啲好嘢。點知原來每次上Gabriella堂都長知識，唔止關於weight training，重有飲食,其他健康嘅知識！人到中年，多啲肌肉真係好重要，keep返個新陳代謝，咁個人先至夠穩定同有力！對我黎講，買包包，就不如令自己內外都健康! 而搵到個夾自己，溝通到嘅PT就會更有效。我同Gabriella就幾夾~佢會為我度身訂造唔同嘅training, 重keep review, 會update。',
        en: 'I first started working out to boost my metabolism so I could enjoy good food, yet every session with Gabriella has taught me so much—not just about weight training, but also nutrition and everyday health! Entering midlife, building muscle is truly essential for keeping metabolism up and feeling stable and strong. Rather than buying another handbag, investing in inner and outer health is so much more worthwhile—and finding a PT you click and communicate well with makes all the difference. Gabriella tailors every program to me and keeps reviewing and updating it as I progress.',
      },
    },
    {
      id: 'grandma-yuen',
      name: { zh: '袁婆婆', en: 'Grandma Yuen' },
      meta: { zh: '銀髮族肌力與活動力訓練（1 年）', en: 'Senior Mobility & Strength (1 Year)' },
      photo: '/images/testimonials/grandma-yuen.jpg',
      photoAlt: { zh: '學員袁婆婆相片', en: 'Client Grandma Yuen photo' },
      quote: {
        zh: '原本膝頭痛，平日屈膝做家務都有困難，只能勉強彎腰，亦因為行動不便唔敢成日出區外。跟左教練做運動做左一年，開始有信心同朋友去旅行，行樓梯上落亦唔使下下依賴拐仗。唔使終日「無所事事」咁留喺屋企。',
        en: 'I used to have knee pain that made bending down for daily chores difficult and left me hesitant to travel outside my neighborhood. After training with Gabriella for a year, I feel confident going on trips with friends again, and I no longer have to rely on a walking cane for every flight of stairs—instead of spending all day stuck at home.',
      },
    },
  ] satisfies Testimonial[],
};

export function getWhatsAppUrl(lang: Lang): string {
  const text =
    lang === 'zh'
      ? '你好 Gabriella，我想查詢紅磡／跑馬地一對一私人健身訓練。'
      : 'Hi Gabriella, I would like to inquire about 1-on-1 personal training in Hung Hom / Happy Valley.';
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
