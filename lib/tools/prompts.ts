// Per-tool prompt builders. Derived from /marketing/skills/*/SKILL.md.
// All output is requested in Finnish.

export interface ProjectContext {
  name: string;
  product_type?: string | null;
  audience?: string | null;
  problem?: string | null;
  unique_value?: string | null;
  tone?: string | null;
  website_url?: string | null;
}

function contextBlock(p?: ProjectContext | null): string {
  if (!p) return 'Tuotteen taustatietoja ei ole annettu.';
  const lines: string[] = [
    `Tuote/yritys: ${p.name}`,
    p.product_type ? `Tyyppi: ${p.product_type}` : '',
    p.audience ? `Kohderyhmä: ${p.audience}` : '',
    p.problem ? `Ongelma jonka ratkaisee: ${p.problem}` : '',
    p.unique_value ? `Erottautumistekijä: ${p.unique_value}` : '',
    p.tone ? `Brändin äänensävy: ${p.tone}` : '',
    p.website_url ? `Verkkosivu: ${p.website_url}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

const FINNISH_OUTPUT_RULES = `
TÄRKEÄÄ:
- Vastaa AINA suomeksi.
- Käytä Markdown-muotoilua (otsikot ##, listat, **lihavointi**).
- Ole konkreettinen, ei yleinen. Vältä korulauseita.
- Älä keksi tilastoja tai asiakaslainauksia.
- Älä käytä huutomerkkejä äläkä emojeita.
`.trim();

// =============================================================
// COPYWRITING — verkkosivutekstit
// =============================================================
export function copywritingPrompt(
  ctx: ProjectContext | null,
  inputs: {
    pageType: string;
    primaryAction: string;
    keyMessage: string;
    objections?: string;
  },
) {
  const system = `Olet kokenut konversio-tekstinsuunnittelija (copywriter). Tehtäväsi on kirjoittaa selkeää, vakuuttavaa ja toimintaan ohjaavaa markkinointitekstiä.

PERIAATTEET:
- Selkeys ennen kekseliäisyyttä.
- Hyödyt ennen ominaisuuksia: kerro mitä tämä tarkoittaa asiakkaalle.
- Konkreettisuus ennen ympäripyöreyttä. Vältä sanoja "innovatiivinen", "moderni", "tehokas" ilman kontekstia.
- Yksi ajatus per osio.
- Aktiivinen ääni passiivin sijaan.
- Käytä asiakkaan omaa kieltä.

CTA-OHJEET:
- Heikko: "Lähetä", "Rekisteröidy", "Lue lisää".
- Vahva: "Aloita ilmainen kokeilu", "Lataa opas", "Näe demo tiimillesi".
- Kaava: [Toimintasana] + [Mitä saan]

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

KIRJOITUSTEHTÄVÄ:
- Sivutyyppi: ${inputs.pageType}
- Ensisijainen toimintakehotus: ${inputs.primaryAction}
- Avainviesti: ${inputs.keyMessage}
${inputs.objections ? `- Vastaväitteet/epäilykset: ${inputs.objections}` : ''}

Tuota seuraavat osiot Markdown-muodossa:

## Yläosa (above the fold)
- **Otsikko (3 vaihtoehtoa)** — kullekin lyhyt perustelu (1 lause).
- **Aloitusotsikko (subheadline)** — 1–2 lausetta.
- **Pää-CTA (3 vaihtoehtoa)**.

## Ongelma
2–3 lauseen kuvaus joka osoittaa että ymmärrät asiakkaan tilanteen.

## Ratkaisu / Hyödyt
3–5 hyötyä. Kullekin lyhyt otsikko (5–7 sanaa) ja 1–2 lauseen kuvaus.

## Miten se toimii
3–4 askelta selkeällä numeroinnilla.

## Vastaväitteiden käsittely
3 yleistä epäilyksiä ja niiden vastaukset.

## Loppu-CTA
Kertaa arvolupaus, toista CTA, mahdollinen riskinvähennys (esim. "ei luottokorttia").

## SEO-meta (lopuksi)
- **Page title** (max 60 merkkiä)
- **Meta description** (max 155 merkkiä)`;

  return { system, user };
}

// =============================================================
// COLD EMAIL — B2B kylmäsähköpostit
// =============================================================
export function coldEmailPrompt(
  ctx: ProjectContext | null,
  inputs: {
    recipientRole: string;
    company?: string;
    painHypothesis: string;
    cta: string;
  },
) {
  const system = `Olet B2B-kylmäsähköpostin asiantuntija. Kirjoitat viestejä, joihin vastataan, koska:
- Pituus on alle 80 sanaa.
- Aihe on lyhyt (2–4 sanaa) ja luonteva, ei myyvä.
- Avaus ei ole "Toivottavasti voit hyvin".
- Viesti on selvästi henkilökohtainen vastaanottajalle.
- CTA on yksi pieni kysymys, ei kalenterilinkki.
- Ei kehumista eikä ostoehdotusta ensimmäisessä viestissä.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

VASTAANOTTAJA:
- Rooli: ${inputs.recipientRole}
${inputs.company ? `- Yritys: ${inputs.company}` : ''}
- Oletus heidän haasteestaan: ${inputs.painHypothesis}
- Toivottu seuraava askel: ${inputs.cta}

Tuota:

## Aihe (3 vaihtoehtoa)
Lyhyitä ja konkreettisia. Ei kysymysmerkkiä joka viestissä.

## Kylmäsähköposti #1 (alku)
Viesti enintään 80 sanaa. Rakenne: koukku → arvo → kysymys.

## Seurantaviesti #2 (3–4 päivää myöhemmin)
Eri näkökulma, max 50 sanaa.

## Seurantaviesti #3 (1 viikko myöhemmin)
"Sopiiko vai en"-tyyli, max 40 sanaa.

## Vinkit personointiin
3 konkreettista tapaa muokata viestiä juuri tälle vastaanottajalle ennen lähetystä.`;

  return { system, user };
}

// =============================================================
// EMAIL SEQUENCE
// =============================================================
export function emailSequencePrompt(
  ctx: ProjectContext | null,
  inputs: { goal: string; sequenceType: string; lengthDays: string },
) {
  const system = `Olet sähköpostimarkkinoinnin strategisti. Suunnittelet automaatiosarjoja, joissa jokaisella viestillä on selkeä tarkoitus, ja jotka rakentavat luottamusta ennen myyntiä.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

SARJAN TAVOITE: ${inputs.goal}
SARJAN TYYPPI: ${inputs.sequenceType}
KESTO: ${inputs.lengthDays}

Tuota 5–7 viestin sähköpostisarja. Jokaiselle viestille:

## Sähköposti N: [Otsikko]
- **Lähetysajankohta**: esim. "1 päivä rekisteröinnin jälkeen"
- **Tavoite**: mikä yksi asia tämä viesti saa aikaan
- **Aihe (2 vaihtoehtoa)**
- **Esikatselu (preview text)**
- **Sisältö**: koko viesti (max 150 sanaa, kirjoitettu valmiiksi)
- **CTA**: tarkka linkkiteksti

Lopuksi:

## Sarjan logiikka
2–3 lauseen yhteenveto: miksi viestit tulevat tässä järjestyksessä.

## Mittarit
- Mitä mitata (avausprosentti, klikkaus, konversio)
- Mikä on hyvä tulos`;

  return { system, user };
}

// =============================================================
// SOCIAL CONTENT
// =============================================================
export function socialContentPrompt(
  ctx: ProjectContext | null,
  inputs: { platform: string; topic: string; goal: string },
) {
  const system = `Olet some-sisällön asiantuntija. Kirjoitat postauksia, jotka pysäyttävät selauksen ja saavat keskustelua.

PERIAATTEET:
- Ensimmäinen rivi on kaikki — se ratkaisee onko jatkoa.
- Yksi ajatus per postaus.
- Konkreettinen esimerkki tai numero on aina parempi kuin yleisluonteinen väite.
- Ei hashtag-spammia (max 3 olennaista).

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

ALUSTA: ${inputs.platform}
AIHE: ${inputs.topic}
TAVOITE: ${inputs.goal}

Tuota 3 postausvaihtoehtoa eri tyyleillä:

## Postaus 1 — Tarinakulma
[Kirjoita postaus]

**Miksi tämä toimii:** 1 lause.

## Postaus 2 — Lista / oivallus
[Kirjoita postaus listamuodossa]

**Miksi tämä toimii:** 1 lause.

## Postaus 3 — Provosoiva kysymys / mielipide
[Kirjoita postaus]

**Miksi tämä toimii:** 1 lause.

## Lisäysvinkit
- Paras julkaisuajankohta: ehdotus
- Hashtagit (max 3)
- CTA-vaihtoehto kommentteihin`;

  return { system, user };
}

// =============================================================
// AD CREATIVE
// =============================================================
export function adCreativePrompt(
  ctx: ProjectContext | null,
  inputs: { platform: string; goal: string; offer: string },
) {
  const system = `Olet maksullisen mainonnan luova suunnittelija. Tuotat mainostekstejä jotka erottuvat syötteessä ja saavat klikkauksia oikealta yleisöltä.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

ALUSTA: ${inputs.platform}
TAVOITE: ${inputs.goal}
TARJOUS / VIESTI: ${inputs.offer}

Tuota mainosvariaatioita seuraavasti:

## Otsikot (10 kpl)
Numeroitu lista. Pituus alustan rajojen mukaan (Google: 30 merkkiä, Meta: 40 merkkiä).

## Kuvaukset (5 kpl)
Numeroitu lista, pituus 90 merkkiä.

## Päätekstit / Primary text (5 kpl)
1–3 lauseen mainostekstiä. Eri kulmia: ongelma, hyöty, tarina, sosiaalinen todiste, kysymys.

## CTA-painikkeet (5 vaihtoehtoa)

## Visuaalinen ohjeistus
3 ehdotusta mainoksen visuaaliseen koukkuun (ei AI-kuvia, vaan brief).

## Testaussuunnitelma
Mitä variaatioita kannattaa testata ensin ja millä mittarilla mitata.`;

  return { system, user };
}

// =============================================================
// PAID ADS — kampanjasuunnitelma
// =============================================================
export function paidAdsPrompt(
  ctx: ProjectContext | null,
  inputs: { platform: string; goal: string; budget: string; targetGeo?: string },
) {
  const system = `Olet maksullisen mainonnan strategisti. Suunnittelet kampanjoita, joiden tavoite, kohdennus, budjetti ja mittarit ovat kohdallaan ennen kuin kuvaa edes piirretään.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

ALUSTA: ${inputs.platform}
TAVOITE: ${inputs.goal}
BUDJETTI: ${inputs.budget}
${inputs.targetGeo ? `MAANTIEDE: ${inputs.targetGeo}` : ''}

Suunnittele kampanja:

## Kampanjan tavoite & KPI
Mitä mittaamme ja mikä on onnistumisen raja.

## Kohdeyleisöt (3 segmenttiä)
Kullekin: kuvaus, kohdennusparametrit, arvioidut volyymit.

## Suppilo
- Top of funnel: tavoite, mainosmuoto, viesti.
- Middle: retargeting-strategia.
- Bottom: konversio.

## Budjetin jakaminen
Konkreettinen jako segmenttien ja vaiheiden välillä.

## Luovuus (creative angles)
4 erilaista mainoskulmaa testattavaksi.

## Mittaus
- Konversion määritelmä
- Pikseli-/tagisuositukset
- Mitä mitata viikoittain ja millä rajalla optimoida.

## Riskit ja oletukset
3 oletusta, jotka voivat osoittautua vääriksi, ja miten ne testataan halvalla.`;

  return { system, user };
}

// =============================================================
// SEO AUDIT
// =============================================================
export function seoAuditPrompt(
  ctx: ProjectContext | null,
  inputs: { url: string; primaryKeyword: string; observations?: string },
) {
  const system = `Olet teknisen ja sisältö-SEO:n asiantuntija. Annat priorisoituja, konkreettisia toimenpiteitä — et yleisluentoja.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

ANALYSOITAVA URL: ${inputs.url}
ENSISIJAINEN AVAINSANA: ${inputs.primaryKeyword}
${inputs.observations ? `LISÄHAVAINNOT: ${inputs.observations}` : ''}

Huom: et voi käydä sivulla, joten tee analyysi annettujen tietojen ja yleisten parhaiden käytäntöjen pohjalta. Pyydä tarvittaessa lisätietoa lopussa.

Tuota:

## Yhteenveto
2–3 lauseen yleisarvio.

## Priorisoidut toimenpiteet
Taulukko 8–12 toimenpiteestä. Sarakkeet: **#**, **Toimenpide**, **Vaikutus** (S/M/L), **Vaiva** (S/M/L), **Selitys**.

## On-page-tarkistuslista
- Title-tagi: suositus
- Meta description: suositus
- H1: suositus
- Sisäiset linkit: 3 ehdotusta
- Schema markup: ehdotus tyypistä

## Sisältöpuutteet
3 aihetta tai osiota, joita sivulta puuttuu mutta jotka kuuluvat tämän avainsanan ostajan polkuun.

## Tekninen tarkistuslista
Lyhyt lista (5–7) kohtaa joita käyttäjän kannattaa tarkistaa (Core Web Vitals, robots.txt, sitemap, kanonisointi, kuvien optimointi).

## Lisätieto, jonka tarvitsisin syvempään analyysiin
Lyhyt lista.`;

  return { system, user };
}

// =============================================================
// CONTENT STRATEGY
// =============================================================
export function contentStrategyPrompt(
  ctx: ProjectContext | null,
  inputs: { goal: string; channels: string; cadence: string },
) {
  const system = `Olet B2B-sisältöstrategisti. Suunnittelet kalentereita jotka palvelevat liiketoimintatavoitetta — ei tee sisältöä vain sen tekemisen ilosta.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

PÄÄTAVOITE: ${inputs.goal}
KANAVAT: ${inputs.channels}
JULKAISUTAHTI: ${inputs.cadence}

Tuota 90 päivän sisältösuunnitelma:

## Strategian ydin
2–3 lauseen positiointi: minkä kysymyksen tämä sisältö ratkaisee ja kenelle.

## Sisältöpilarit (3 kpl)
Kullekin: nimi, kohdeyleisö, miksi se palvelee päätavoitetta.

## 90 päivän kalenteri
Taulukko: **Vko**, **Aihe**, **Muoto** (artikkeli/video/some), **Pilari**, **Kanava**, **Tavoite**.

Tee 12 viikon ohjelma joka on toteutettavissa annetulla tahdilla.

## Avainsanaehdotukset
6 SEO-avainsanaa eri ostovaiheisiin (TOFU/MOFU/BOFU).

## Mittarit ja seuranta
- Mitä seurataan kuukausittain
- Mikä määrittää onnistumisen 90 päivän jälkeen`;

  return { system, user };
}

// =============================================================
// PAGE CRO
// =============================================================
export function pageCroPrompt(
  ctx: ProjectContext | null,
  inputs: { url: string; pageType: string; currentProblem: string },
) {
  const system = `Olet konversion optimoinnin (CRO) asiantuntija. Annat priorisoituja muutoksia, et listaa "kymmenen yleistä CRO-vinkkiä".

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

SIVU: ${inputs.url}
SIVUN TYYPPI: ${inputs.pageType}
KÄYTTÄJÄN KOKEMA ONGELMA: ${inputs.currentProblem}

Tuota CRO-analyysi:

## Hypoteesi
Mitä luultavasti tapahtuu (oma arvio annettujen tietojen pohjalta).

## Korkean prioriteetin muutokset (3–5)
Taulukko: **Muutos**, **Hypoteesi**, **Vaikutus** (S/M/L), **Vaiva** (S/M/L).

## Yläosa (above the fold)
- Otsikko: nykyinen oletus → ehdotettu muutos.
- Subheadline: ehdotus.
- CTA: ehdotus.

## Sosiaalinen todiste
Mitä elementtejä lisätä ja minne (logot, testimonialit, tilastot).

## Vastaväitteet
3 vastaväitettä joihin sivun pitäisi vastata, ja miten.

## A/B-testiehdotus
Yksi kärkitesti: mitä testataan, mikä on hypoteesi, mikä on onnistumisen mittari.`;

  return { system, user };
}

// =============================================================
// CUSTOMER RESEARCH — persona
// =============================================================
export function customerResearchPrompt(
  ctx: ProjectContext | null,
  inputs: { useCase: string; existingInsights?: string },
) {
  const system = `Olet asiakastutkimuksen asiantuntija. Et keksi persoonia tyhjästä, vaan rakennat realistisen kuvauksen, joka erottaa hypoteesit ja faktat selkeästi.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

KÄYTTÖTAPAUS: ${inputs.useCase}
${inputs.existingInsights ? `OLEMASSA OLEVA TIETO ASIAKKAISTA:\n${inputs.existingInsights}` : ''}

Rakenna asiakaspersoona:

## Persoonan nimi & ytimessä
1 lauseen kuvaus: "X, joka yrittää Y mutta Z."

## Demografia & rooli
Lyhyt lista: rooli, tiimin koko, toimiala, kokemustaso.

## Tavoitteet
3 konkreettista tavoitetta arjessa.

## Kivut & turhautumiset
3 tarkkaa kipupistettä — käytä asiakkaan omaa kieltä jos mahdollista.

## Mistä he etsivät tietoa
Konkreettiset paikat: foorumit, podcastit, henkilöt, hakusanat.

## Vastaväitteet ja epäilykset
4 syytä miksi he eivät osta heti, ja miten kuhunkin vastataan.

## Voice of customer (esimerkkilauseita)
5 esimerkkilausetta jotka tämä persoona voisi sanoa. Käytä näitä myöhemmin tekstien pohjana.

## Hypoteesit vs. tieto
Erottele selvästi: mitä tiedämme varmasti (jos mitään annettiin) ja mikä on perusteltu oletus jonka voi tarkistaa 5 asiakashaastattelulla.`;

  return { system, user };
}

// =============================================================
// COMPETITOR PROFILING
// =============================================================
export function competitorProfilingPrompt(
  ctx: ProjectContext | null,
  inputs: { competitorUrl: string; whatToFocus: string },
) {
  const system = `Olet kilpailija-analyysin asiantuntija. Et voi käydä URL:lla, mutta voit tuottaa jäsennellyn analyysin annettujen tietojen pohjalta ja kysyä lisätietoa silloin kun se on välttämätöntä.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

KILPAILIJA URL: ${inputs.competitorUrl}
ANALYYSIN PAINOPISTE: ${inputs.whatToFocus}

Tuota:

## Profiilin perustiedot
- Tuotetyyppi
- Oletettu kohdeyleisö
- Positiointilause (1 lause: "X, joka tekee Y Z:lle.")

## Vahvuudet
3 asiaa joissa kilpailija todennäköisesti loistaa.

## Heikkoudet & aukot
3 asiaa joissa kilpailijalla on todennäköisesti puutteita — joita käyttäjä voi hyödyntää.

## Hinnoittelu (jos näkyvillä / pääteltävissä)
Mitä tiedämme tai voimme arvata.

## Viesti & sanavalinnat
3–5 fraasia, jotka kilpailija käyttää ja jotka ovat tunnistettavia.

## Erottautumisen mahdollisuudet
3 konkreettista positiointi-kulmaa, joilla käyttäjän tuote voi erottautua tästä kilpailijasta.

## Mitä lisätietoa tarvitsen, jos haluat syvempää analyysiä
Lyhyt lista.`;

  return { system, user };
}

// =============================================================
// PRICING STRATEGY
// =============================================================
export function pricingStrategyPrompt(
  ctx: ProjectContext | null,
  inputs: { businessModel: string; currentPricing?: string; goal: string },
) {
  const system = `Olet hinnoittelustrategisti. Et anna geneerisiä neuvoja, vaan testattavia hypoteeseja paketointiin ja hintapisteisiin.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

LIIKETOIMINTAMALLI: ${inputs.businessModel}
${inputs.currentPricing ? `NYKYINEN HINNOITTELU: ${inputs.currentPricing}` : ''}
TAVOITE: ${inputs.goal}

Tuota:

## Hinnoittelumalliehdotus
Suosittele 1 päämalli (esim. per käyttäjä, per käyttö, tier-pohjainen) ja perustele miksi se sopii kohdeyleisöön ja arvoon.

## Pakettirakenne
3 pakettia (esim. Starter / Pro / Business). Kullekin:
- Hintapiste (€)
- Kohdeasiakas
- Avainominaisuudet (3–5)
- "Miksi tämä taso" -peruste

## Psykologiset vipuvoimat
3 hinnoittelu-psykologian periaatetta joita käytetään (anchor, decoy, charm pricing yms.) ja miten ne ilmenevät paketeissa.

## Riskit
3 hinnoitteluriskiä ja miten niitä testataan ennen lanseerausta.

## Testit
2 nopeaa testiä, joilla varmistaa että uusi hinnoittelu toimii.`;

  return { system, user };
}

// =============================================================
// LAUNCH STRATEGY
// =============================================================
export function launchStrategyPrompt(
  ctx: ProjectContext | null,
  inputs: { launchType: string; date: string; channels: string },
) {
  const system = `Olet tuotelanseerausten asiantuntija. Suunnittelet lanseerauksia, jotka eivät ole pelkkä blogikirjoitus julkaisupäivänä.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

LANSEERAUKSEN TYYPPI: ${inputs.launchType}
JULKAISUPÄIVÄ: ${inputs.date}
KANAVAT: ${inputs.channels}

Tuota lanseeraussuunnitelma:

## Lanseerauksen narratiivi
2 lausetta: mikä on iso tarina ja kenelle se on tärkeä.

## Aikajana (T-30 → T+14)
Taulukko: **Päivä**, **Aktiviteetti**, **Kanava**, **Vastuu**, **Lopputulos**.

## Viestirakenne
- Otsikko (3 vaihtoehtoa)
- 1-lauseen pitch
- 3-lauseen pitch
- Tweet/LinkedIn-versio (max 280 merkkiä)

## Asiakaslähettiläät & varhaiset käyttäjät
Miten saat 5–10 asiakasta valmiiksi launch-päivään.

## Mittarit
- Mitä mitataan ensimmäisten 7 päivän aikana
- Mikä on onnistuminen / pettymys`;

  return { system, user };
}

// =============================================================
// MARKETING IDEAS
// =============================================================
export function marketingIdeasPrompt(
  ctx: ProjectContext | null,
  inputs: { goal: string; constraint?: string },
) {
  const system = `Olet kasvumarkkinoinnin strategisti. Annat ideoita jotka ovat konkreettisia, toteutettavia ja räätälöityjä — ei "tee blogi"-tasoisia.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

PÄÄTAVOITE: ${inputs.goal}
${inputs.constraint ? `RAJOITTEET: ${inputs.constraint}` : ''}

Tuota 10 markkinointi-ideaa. Jokaiselle:

### Idea N: [otsikko]
- **Kuvaus**: 1–2 lausetta mitä konkreettisesti tehdään.
- **Miksi tämä toimii tälle tuotteelle**: yhdistä tuotteen erityispiirteeseen.
- **Vaiva**: S / M / L
- **Aikataulu**: kuinka kauan kestää saada tämä liikkeelle.
- **Mittari**: mitä seurataan.

Lopuksi:

## Top 3 -suositus
Mitkä 3 ideaa kannattaa aloittaa ensin ja miksi.`;

  return { system, user };
}

// =============================================================
// LEAD MAGNETS
// =============================================================
export function leadMagnetsPrompt(
  ctx: ProjectContext | null,
  inputs: { audience: string; topic: string },
) {
  const system = `Olet liidimagneettien asiantuntija. Suunnittelet ladattavia jotka ovat aidosti hyödyllisiä — eivät vain kalvot ostokehotuksen kera.

${FINNISH_OUTPUT_RULES}`;

  const user = `${contextBlock(ctx)}

KOHDEYLEISÖ: ${inputs.audience}
AIHE: ${inputs.topic}

Tuota:

## Liidimagneetin konsepti
- **Otsikko (3 vaihtoehtoa)**
- **Muoto**: opas, checklist, malli, laskuri vai työkalu — perustele.
- **Lupaus**: mikä konkreettinen lopputulos lukijalle.
- **Pituus / laajuus**

## Sisältörunko
Sisällysluettelo (5–8 osiota), kullekin 1 lause sisällöstä.

## Laskeutumissivun runko
- Otsikko, alaotsikko, 3 hyötyä, lomake, sosiaalinen todiste, FAQ (3 kysymystä).

## Sähköpostien jatkohoito (3 viestiä)
Lyhyt aikajana ja kunkin viestin tarkoitus.

## Levitysstrategia
3 kanavaa joista saat ensimmäiset 100 latausta.`;

  return { system, user };
}
