// Central registry of all marketing tools.
// Each tool is derived from one of the 40 marketing skills in /marketing/skills.

export type ToolCategory =
  | 'sisalto'        // Content & Copy
  | 'mainonta'       // Paid & Distribution
  | 'seo'            // SEO & Discovery
  | 'konversio'      // CRO
  | 'strategia'      // Strategy
  | 'kasvu';         // Growth

export interface Tool {
  slug: string;
  name: string;            // Finnish name
  shortName: string;       // For sidebar
  description: string;     // Finnish description
  category: ToolCategory;
  skill: string;           // Source skill in /marketing/skills
  icon: string;            // SVG inline path
  estimatedTime: string;   // "n. 30 s"
}

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  sisalto: 'Sisältö & teksti',
  mainonta: 'Mainonta',
  seo: 'SEO & löydettävyys',
  konversio: 'Konversio (CRO)',
  strategia: 'Strategia',
  kasvu: 'Kasvu',
};

export const TOOLS: Tool[] = [
  {
    slug: 'copywriting',
    name: 'Verkkosivutekstit',
    shortName: 'Verkkosivutekstit',
    description: 'Kirjoita selkeää, vakuuttavaa ja konvertoivaa tekstiä etusivulle, laskeutumissivulle tai tuotesivulle.',
    category: 'sisalto',
    skill: 'copywriting',
    icon: 'M4 7h16M4 12h10M4 17h16',
    estimatedTime: 'n. 30 s',
  },
  {
    slug: 'cold-email',
    name: 'Kylmäsähköpostit (B2B)',
    shortName: 'Kylmäsähköpostit',
    description: 'Tuota lyhyitä, henkilökohtaisia B2B-kylmäsähköposteja ja seurantaviestejä, jotka saavat vastauksia.',
    category: 'sisalto',
    skill: 'cold-email',
    icon: 'M3 8l9 6 9-6M3 8v10a2 2 0 002 2h14a2 2 0 002-2V8M3 8l9-5 9 5',
    estimatedTime: 'n. 25 s',
  },
  {
    slug: 'email-sequence',
    name: 'Sähköpostisarja',
    shortName: 'Sähköpostisarja',
    description: 'Suunnittele 5–7 viestin tervetulosarja, sisäänajojakso tai muu automaatiopolku tavoitteen ympärille.',
    category: 'sisalto',
    skill: 'email-sequence',
    icon: 'M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z',
    estimatedTime: 'n. 35 s',
  },
  {
    slug: 'social-content',
    name: 'Some-sisältö',
    shortName: 'Some-sisältö',
    description: 'Generoi LinkedIn- ja X-postauksia, joissa on selkeä koukku, tarina ja toimintakehotus.',
    category: 'sisalto',
    skill: 'social-content',
    icon: 'M7 8h10M7 12h6m1 8l4-4h2a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h8l2 2',
    estimatedTime: 'n. 30 s',
  },

  {
    slug: 'ad-creative',
    name: 'Mainostekstit',
    shortName: 'Mainostekstit',
    description: 'Luo otsikoita, kuvauksia ja CTA-vaihtoehtoja Google-, Meta- tai LinkedIn-mainoksiin.',
    category: 'mainonta',
    skill: 'ad-creative',
    icon: 'M11 4l9 4-9 4-9-4 9-4zm0 8v8m0-8l9-4M11 12l-9-4',
    estimatedTime: 'n. 25 s',
  },
  {
    slug: 'paid-ads',
    name: 'Mainoskampanjasuunnitelma',
    shortName: 'Kampanjasuunnitelma',
    description: 'Luo strategia Google- tai Meta-kampanjaan: kohdeyleisö, budjetti, rakenne ja mittarit.',
    category: 'mainonta',
    skill: 'paid-ads',
    icon: 'M3 3v18h18M7 14l4-4 4 4 6-6',
    estimatedTime: 'n. 35 s',
  },

  {
    slug: 'seo-audit',
    name: 'SEO-auditointi',
    shortName: 'SEO-auditointi',
    description: 'Saa priorisoitu lista SEO-ongelmista ja parannusideoista verkkosivustollesi tai laskeutumissivullesi.',
    category: 'seo',
    skill: 'seo-audit',
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    estimatedTime: 'n. 30 s',
  },
  {
    slug: 'content-strategy',
    name: 'Sisältöstrategia',
    shortName: 'Sisältöstrategia',
    description: 'Suunnittele 90 päivän sisältökalenteri: aiheet, kanavat, julkaisutahti ja tavoitteet.',
    category: 'seo',
    skill: 'content-strategy',
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    estimatedTime: 'n. 35 s',
  },

  {
    slug: 'page-cro',
    name: 'Sivun konversio-analyysi',
    shortName: 'Sivuanalyysi',
    description: 'Saa konkreettisia parannusideoita laskeutumis- tai etusivun konversion nostamiseen.',
    category: 'konversio',
    skill: 'page-cro',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    estimatedTime: 'n. 30 s',
  },

  {
    slug: 'customer-research',
    name: 'Asiakaspersoona',
    shortName: 'Asiakaspersoona',
    description: 'Rakenna yksityiskohtainen ostajapersoona: tavoitteet, kivut, vastaväitteet ja sanavalinnat.',
    category: 'strategia',
    skill: 'customer-research',
    icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    estimatedTime: 'n. 30 s',
  },
  {
    slug: 'competitor-profiling',
    name: 'Kilpailija-analyysi',
    shortName: 'Kilpailija-analyysi',
    description: 'Profiloi kilpailija URL:n perusteella: positiointi, hinnoittelu, vahvuudet ja heikkoudet.',
    category: 'strategia',
    skill: 'competitor-profiling',
    icon: 'M9 5H5a2 2 0 00-2 2v10a2 2 0 002 2h4M15 5h4a2 2 0 012 2v10a2 2 0 01-2 2h-4M9 12h6',
    estimatedTime: 'n. 30 s',
  },
  {
    slug: 'pricing-strategy',
    name: 'Hinnoittelustrategia',
    shortName: 'Hinnoittelu',
    description: 'Saa suosituksia paketointiin, hintapisteisiin ja hinnoittelumalliin (subscription, freemium, usage).',
    category: 'strategia',
    skill: 'pricing-strategy',
    icon: 'M12 8c-1.657 0-3 1-3 2.5S10.343 13 12 13s3 1 3 2.5S13.657 18 12 18m0-10V6m0 12v2',
    estimatedTime: 'n. 30 s',
  },
  {
    slug: 'launch-strategy',
    name: 'Lanseerausstrategia',
    shortName: 'Lanseeraus',
    description: 'Suunnittele tuotteen tai ominaisuuden lanseeraus: aikataulu, kanavat ja viestit.',
    category: 'strategia',
    skill: 'launch-strategy',
    icon: 'M5 12l5-5 5 5m-5 9V7m-7 14h14',
    estimatedTime: 'n. 35 s',
  },

  {
    slug: 'marketing-ideas',
    name: 'Markkinointi-ideat',
    shortName: 'Ideat',
    description: 'Saa 10 räätälöityä markkinointi-ideaa juuri sinun tuotteellesi ja yleisöllesi.',
    category: 'kasvu',
    skill: 'marketing-ideas',
    icon: 'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.354a15.998 15.998 0 01-3 0M9 5.25h6m-6 0a3 3 0 016 0',
    estimatedTime: 'n. 25 s',
  },
  {
    slug: 'lead-magnets',
    name: 'Liidimagneetti',
    shortName: 'Liidimagneetti',
    description: 'Suunnittele arvokas ladattava (opas, checklist, malli) sähköpostilistan kasvattamiseen.',
    category: 'kasvu',
    skill: 'lead-magnets',
    icon: 'M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z',
    estimatedTime: 'n. 25 s',
  },
];

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function toolsByCategory(): Record<ToolCategory, Tool[]> {
  const out = {
    sisalto: [] as Tool[],
    mainonta: [] as Tool[],
    seo: [] as Tool[],
    konversio: [] as Tool[],
    strategia: [] as Tool[],
    kasvu: [] as Tool[],
  };
  for (const tool of TOOLS) out[tool.category].push(tool);
  return out;
}
