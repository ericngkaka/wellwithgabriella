import type { Lang } from './site';

export type PageKey = 'home' | 'about' | 'services' | 'locations' | 'faq' | 'contact' | 'questions';

const routeSlugs: Record<PageKey, string> = {
  home: '',
  about: 'about',
  services: 'services',
  locations: 'locations',
  faq: 'faq',
  contact: 'contact',
  questions: 'questions',
};

export function getPagePath(lang: Lang, key: PageKey): string {
  const slug = routeSlugs[key];
  if (lang === 'zh') {
    return slug ? `/${slug}/` : '/';
  }
  return slug ? `/en/${slug}/` : '/en/';
}

export function getAlternatePath(currentPath: string, targetLang: Lang): string {
  const normalized = currentPath.startsWith('/') ? currentPath : `/${currentPath}`;
  if (targetLang === 'en') {
    if (normalized === '/en' || normalized.startsWith('/en/')) return normalized;
    return normalized === '/' ? '/en/' : `/en${normalized}`;
  }
  if (normalized === '/en' || normalized === '/en/') return '/';
  if (normalized.startsWith('/en/')) return normalized.slice(3);
  return normalized;
}

export const navItems: { key: PageKey; label: { zh: string; en: string } }[] = [
  { key: 'home', label: { zh: '首頁', en: 'Home' } },
  { key: 'about', label: { zh: '關於我', en: 'About' } },
  { key: 'services', label: { zh: '服務方案', en: 'Services' } },
  { key: 'locations', label: { zh: '地區頁', en: 'Locations' } },
  { key: 'faq', label: { zh: '常見問題', en: 'FAQ' } },
  { key: 'questions', label: { zh: '訓練知識', en: 'Guides' } },
  { key: 'contact', label: { zh: '預約聯絡', en: 'Contact' } },
];

export const uiText = {
  zh: {
    langLabel: 'EN',
    bookCta: 'WhatsApp 預約評估',
    viewServices: '查看服務方案',
    learnMore: '了解更多',
    skipToContent: '跳至主要內容',
    draftNotice: '網站骨架草稿：部分實務細節（如具體工作室地址、WhatsApp 號碼及實價套票）正待最後確認。',
    footerTagline: '紅磡・跑馬地｜矯正性運動與無痛功能性肌力私人教練',
    footerRights: '版權所有',
    navMenu: '開啟選單',
    tableHeaders: {
      package: '方案',
      audience: '適合對象',
      duration: '時長／堂數',
      price: '收費參考',
      location: '地點',
    },
  },
  en: {
    langLabel: '繁中',
    bookCta: 'Book via WhatsApp',
    viewServices: 'View Programs',
    learnMore: 'Learn more',
    skipToContent: 'Skip to main content',
    draftNotice: 'Site skeleton draft: exact studio address, WhatsApp number, and final package rates are pending confirmation.',
    footerTagline: 'Hung Hom & Happy Valley · Corrective Exercise & Functional Strength Coaching',
    footerRights: 'All rights reserved.',
    navMenu: 'Toggle navigation',
    tableHeaders: {
      package: 'Program',
      audience: 'Best For',
      duration: 'Duration',
      price: 'Rate',
      location: 'Location',
    },
  },
} as const;
