import { siteConfig, type FaqItem, type Lang } from '../data/site';

function getSameAsLinks(): string[] {
  return [siteConfig.socials.instagram, siteConfig.socials.youtube, siteConfig.socials.linkedin].filter(
    (url): url is string => Boolean(url && url.trim().length > 0),
  );
}

export function buildLocalBusinessSchema(
  lang: Lang,
  options: { includePriceRange?: boolean } = {},
) {
  const { includePriceRange = true } = options;
  const sameAs = getSameAsLinks();
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: siteConfig.brandName,
    description: siteConfig.positioning[lang].directSummary,
    url: siteConfig.siteUrl,
    telephone: siteConfig.contact.telephone,
    ...(includePriceRange ? { priceRange: siteConfig.priceRange } : {}),
    areaServed: siteConfig.districts[lang].map((area) => ({
      '@type': 'Place',
      name: `${area}, Hong Kong`,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: lang === 'zh' ? '紅磡及跑馬地' : 'Hung Hom & Happy Valley',
      addressRegion: 'Hong Kong',
      addressCountry: 'HK',
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildPersonSchema(lang: Lang) {
  const sameAs = getSameAsLinks();
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.coachName,
    alternateName: siteConfig.brandName,
    jobTitle:
      lang === 'zh'
        ? '一對一私人健身及矯正性運動教練'
        : '1-on-1 Personal Trainer & Corrective Exercise Specialist',
    description: siteConfig.positioning[lang].directSummary,
    url: `${siteConfig.siteUrl}${lang === 'zh' ? '/about/' : '/en/about/'}`,
    knowsAbout:
      lang === 'zh'
        ? [
            '矯正性運動訓練 (NASM-CES)',
            '功能性肌力訓練 (CFSC Level 1 & 2, FRSA)',
            '神經動能治療 (Neurokinetic Therapy Lv1)',
            '生活與身心健康教練 (Harvard Medical School)',
          ]
        : [
            'Corrective Exercise (NASM-CES)',
            'Functional Strength Training (CFSC Level 1 & 2, FRSA)',
            'Neurokinetic Therapy (NKT Level 1)',
            'Lifestyle and Wellness Coaching (Harvard Medical School)',
          ],
    hasCredential: siteConfig.credentials.map((cred) => ({
      '@type': 'EducationalOccupationalCredential',
      name: lang === 'zh' ? `${cred.nameEn}｜${cred.nameZh}` : cred.nameEn,
      recognizedBy: {
        '@type': 'Organization',
        name: cred.issuer,
      },
    })),
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildServicesSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: siteConfig.packages.map((pkg, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: pkg.name[lang],
        description: pkg.summary[lang],
        areaServed: pkg.location[lang],
        provider: {
          '@type': 'Person',
          name: siteConfig.coachName,
          brand: siteConfig.brandName,
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'HKD',
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: 700,
            maxPrice: 1000,
            priceCurrency: 'HKD',
          },
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  };
}

export function buildFaqSchema(items: FaqItem[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.details
          ? `${item.directAnswer[lang]} ${item.details[lang]}`
          : item.directAnswer[lang],
      },
    })),
  };
}
