// Per-tool form schemas — used by the dynamic tool page to render inputs.

export type FieldType = 'text' | 'textarea' | 'select' | 'url';

export interface ToolField {
  name: string;
  label: string;
  placeholder?: string;
  helper?: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  rows?: number;
}

export interface ToolSchema {
  intro: string;
  fields: ToolField[];
  examples?: string[]; // optional Finnish example prompts shown above the form
}

export const TOOL_SCHEMAS: Record<string, ToolSchema> = {
  copywriting: {
    intro:
      'Saat täydellisen verkkosivun tekstirungon: otsikkovaihtoehdot, ratkaisu-osiot, vastaväitteet ja CTA:t. Yhdistää copywriting-skillin parhaat käytännöt sinun tuotteesi tietoihin.',
    fields: [
      {
        name: 'pageType',
        label: 'Sivutyyppi',
        type: 'select',
        required: true,
        options: ['Etusivu', 'Laskeutumissivu', 'Tuotesivu', 'Hinnoittelusivu', 'Tietoja-sivu'],
      },
      {
        name: 'primaryAction',
        label: 'Ensisijainen toiminto',
        type: 'text',
        placeholder: 'esim. Aloita ilmainen kokeilu',
        required: true,
      },
      {
        name: 'keyMessage',
        label: 'Ydinviesti',
        type: 'textarea',
        rows: 3,
        placeholder: 'Mitä tärkeintä haluat sanoa kävijälle?',
        required: true,
      },
      {
        name: 'objections',
        label: 'Vastaväitteet (valinnainen)',
        type: 'textarea',
        rows: 2,
        placeholder: 'Mitä epäilyksiä asiakkailla yleensä on?',
      },
    ],
  },

  'cold-email': {
    intro: 'Tuottaa B2B-kylmäsähköpostin ja 2 seurantaviestiä, jotka ovat lyhyitä ja saavat vastauksia.',
    fields: [
      { name: 'recipientRole', label: 'Vastaanottajan rooli', type: 'text', placeholder: 'esim. Markkinointijohtaja', required: true },
      { name: 'company', label: 'Yritys (valinnainen)', type: 'text', placeholder: 'esim. Acme Oy' },
      {
        name: 'painHypothesis',
        label: 'Oletus heidän haasteestaan',
        type: 'textarea',
        rows: 3,
        placeholder: 'Mitä luulet heidän kamppailevan kanssa?',
        required: true,
      },
      {
        name: 'cta',
        label: 'Mitä toivot heidän tekevän',
        type: 'text',
        placeholder: 'esim. 15 min puhelu',
        required: true,
      },
    ],
  },

  'email-sequence': {
    intro: 'Suunnittelee 5–7 sähköpostin sarjan, jossa jokaisella viestillä on selkeä rooli.',
    fields: [
      {
        name: 'sequenceType',
        label: 'Sarjan tyyppi',
        type: 'select',
        required: true,
        options: ['Tervetulosarja', 'Ostokehoitussarja', 'Sisäänajojakso', 'Re-engagement', 'Hylätty ostoskori'],
      },
      { name: 'goal', label: 'Sarjan tavoite', type: 'textarea', rows: 2, placeholder: 'Mitä haluat saavuttaa?', required: true },
      {
        name: 'lengthDays',
        label: 'Kesto',
        type: 'select',
        required: true,
        options: ['7 päivää', '14 päivää', '30 päivää', '60 päivää'],
      },
    ],
  },

  'social-content': {
    intro: 'Generoi 3 erityyppistä postausvaihtoehtoa LinkedIniin, X:ään tai Instagramiin.',
    fields: [
      {
        name: 'platform',
        label: 'Alusta',
        type: 'select',
        required: true,
        options: ['LinkedIn', 'X (Twitter)', 'Instagram', 'Facebook'],
      },
      { name: 'topic', label: 'Aihe / kulma', type: 'textarea', rows: 2, placeholder: 'Mistä haluat puhua?', required: true },
      { name: 'goal', label: 'Tavoite', type: 'text', placeholder: 'esim. Saada keskustelua aiheesta', required: true },
    ],
  },

  'ad-creative': {
    intro: 'Luo 10 otsikkoa, 5 kuvausta ja 5 päätekstiä mainoksiisi sekä CTA-vaihtoehtoja.',
    fields: [
      {
        name: 'platform',
        label: 'Mainosalusta',
        type: 'select',
        required: true,
        options: ['Google Ads', 'Meta (Facebook/Instagram)', 'LinkedIn Ads', 'TikTok Ads'],
      },
      { name: 'goal', label: 'Mainoksen tavoite', type: 'text', placeholder: 'esim. Saada laskeutumissivulle klikkauksia', required: true },
      { name: 'offer', label: 'Tarjous / pääviesti', type: 'textarea', rows: 3, placeholder: 'Mitä tarjoat?', required: true },
    ],
  },

  'paid-ads': {
    intro: 'Saat strategisen suunnitelman: kohdeyleisöt, suppilo, budjetti ja mittarit.',
    fields: [
      {
        name: 'platform',
        label: 'Alusta',
        type: 'select',
        required: true,
        options: ['Google Ads', 'Meta', 'LinkedIn', 'TikTok'],
      },
      { name: 'goal', label: 'Tavoite', type: 'text', required: true, placeholder: 'esim. Demovaraukset' },
      { name: 'budget', label: 'Kuukausibudjetti', type: 'text', required: true, placeholder: 'esim. 2 000 €/kk' },
      { name: 'targetGeo', label: 'Maantiede (valinnainen)', type: 'text', placeholder: 'esim. Suomi, Pohjoismaat' },
    ],
  },

  'seo-audit': {
    intro: 'Saat priorisoidun toimenpidelistan, on-page-tarkistuslistan ja sisältöpuutteet.',
    fields: [
      { name: 'url', label: 'Analysoitava URL', type: 'url', required: true, placeholder: 'https://...' },
      { name: 'primaryKeyword', label: 'Ensisijainen avainsana', type: 'text', required: true, placeholder: 'esim. kirjanpito-ohjelma yrittäjälle' },
      {
        name: 'observations',
        label: 'Lisähavainnot (valinnainen)',
        type: 'textarea',
        rows: 3,
        placeholder: 'Tiedätkö jo jotain ongelmista? Liikenteen lähde? Listaa.',
      },
    ],
  },

  'content-strategy': {
    intro: '90 päivän sisältökalenteri ja sisältöpilarit, jotka palvelevat liiketoimintatavoitettasi.',
    fields: [
      { name: 'goal', label: 'Päätavoite', type: 'text', required: true, placeholder: 'esim. 50 demovarausta / kk' },
      {
        name: 'channels',
        label: 'Kanavat',
        type: 'text',
        required: true,
        placeholder: 'esim. Blogi, LinkedIn, uutiskirje',
      },
      {
        name: 'cadence',
        label: 'Julkaisutahti',
        type: 'select',
        required: true,
        options: ['1 kerta viikossa', '2 kertaa viikossa', '3 kertaa viikossa', 'Päivittäin'],
      },
    ],
  },

  'page-cro': {
    intro: 'Konversio-analyysi sivullesi: priorisoidut muutokset ja A/B-testiehdotus.',
    fields: [
      { name: 'url', label: 'Sivu-URL', type: 'url', required: true, placeholder: 'https://...' },
      {
        name: 'pageType',
        label: 'Sivun tyyppi',
        type: 'select',
        required: true,
        options: ['Etusivu', 'Laskeutumissivu', 'Hinnoittelusivu', 'Rekisteröitymissivu', 'Tuotesivu'],
      },
      {
        name: 'currentProblem',
        label: 'Nykyinen ongelma / havainto',
        type: 'textarea',
        rows: 3,
        required: true,
        placeholder: 'Mikä on nykyinen ongelma? Esim. konversioprosentti 0,4 %.',
      },
    ],
  },

  'customer-research': {
    intro: 'Rakentaa realistisen ostajapersoonan, voice of customer -lauseet ja vastaväitteet.',
    fields: [
      { name: 'useCase', label: 'Käyttötapaus / segmentti', type: 'textarea', rows: 2, required: true, placeholder: 'Kenelle haluat persoonan?' },
      {
        name: 'existingInsights',
        label: 'Olemassa oleva tieto (valinnainen)',
        type: 'textarea',
        rows: 4,
        placeholder: 'Asiakashaastatteluja, support-tikettejä, nykyisten asiakkaiden kuvauksia.',
      },
    ],
  },

  'competitor-profiling': {
    intro: 'Analysoi kilpailija ja löytää erottautumisen mahdollisuuksia.',
    fields: [
      { name: 'competitorUrl', label: 'Kilpailijan URL', type: 'url', required: true, placeholder: 'https://...' },
      {
        name: 'whatToFocus',
        label: 'Mihin keskitymme?',
        type: 'textarea',
        rows: 3,
        required: true,
        placeholder: 'esim. Hinnoittelu, kohdeyleisön puhuttelu, tuoteominaisuudet',
      },
    ],
  },

  'pricing-strategy': {
    intro: 'Suosittelee hinnoittelumallin, paketit ja hintapisteet — sekä testit niiden validointiin.',
    fields: [
      {
        name: 'businessModel',
        label: 'Liiketoimintamalli',
        type: 'select',
        required: true,
        options: ['SaaS-tilauspalvelu', 'Verkkokauppa', 'Markkinapaikka', 'Konsultointi / palvelu', 'Kertamaksu / lisenssi'],
      },
      {
        name: 'currentPricing',
        label: 'Nykyinen hinnoittelu (valinnainen)',
        type: 'textarea',
        rows: 3,
        placeholder: 'Lyhyt kuvaus nykyisistä paketeista ja hinnoista.',
      },
      { name: 'goal', label: 'Tavoite', type: 'text', required: true, placeholder: 'esim. Nostaa ARPU 15 %' },
    ],
  },

  'launch-strategy': {
    intro: 'Lanseeraussuunnitelma aikajanalla, viestirakenteella ja mittareilla.',
    fields: [
      {
        name: 'launchType',
        label: 'Lanseerauksen tyyppi',
        type: 'select',
        required: true,
        options: ['Uusi tuote', 'Uusi ominaisuus', 'Brändin uudistus', 'Hintapäivitys', 'Maantieteellinen laajennus'],
      },
      { name: 'date', label: 'Tavoiteltu julkaisupäivä', type: 'text', required: true, placeholder: 'esim. 15.6.2026' },
      {
        name: 'channels',
        label: 'Käytettävissä olevat kanavat',
        type: 'text',
        required: true,
        placeholder: 'esim. Sähköposti, LinkedIn, Product Hunt, asiakkaat',
      },
    ],
  },

  'marketing-ideas': {
    intro: '10 räätälöityä, konkreettista markkinointi-ideaa juuri sinun tuotteellesi.',
    fields: [
      { name: 'goal', label: 'Päätavoite', type: 'text', required: true, placeholder: 'esim. Tuplata ilmaiskäyttäjien määrä' },
      {
        name: 'constraint',
        label: 'Rajoitteet (valinnainen)',
        type: 'textarea',
        rows: 2,
        placeholder: 'Esim. ei budjettia mainontaan, tiimi 2 hlöä',
      },
    ],
  },

  'lead-magnets': {
    intro: 'Suunnittelee aidosti hyödyllisen ladattavan ja jatkohoidon sähköpostit.',
    fields: [
      { name: 'audience', label: 'Kohdeyleisö', type: 'text', required: true, placeholder: 'esim. Pk-yritysten toimitusjohtajat' },
      { name: 'topic', label: 'Aihe', type: 'text', required: true, placeholder: 'esim. Markkinoinnin mittaaminen' },
    ],
  },
};
