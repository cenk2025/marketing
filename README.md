# VoonIQ Markkinointistudio

Tekoälypohjainen markkinointityökalujen suite suomalaisille yrityksille. 15 markkinointityökalua yhdellä työpöydällä — verkkosivutekstit, sähköpostit, mainokset, SEO-auditit ja kasvustrategiat. Kaikki suomeksi, kaikki tallennettuna käyttäjäkohtaiseen kojelautaan.

> Sovellus kuuluu **VoonIQ:lle** ([voon.fi](https://voon.fi)).

## Tech stack

| Kerros | Teknologia |
|---|---|
| Frontend | Next.js 15 App Router, React 19, TypeScript |
| Tyylit | Tailwind CSS 3 (custom design system) |
| Tietokanta + Auth | Supabase (PostgreSQL + Row Level Security) |
| Tekoäly | DeepSeek API (server-side) |
| Hosting | Vercel |
| Versionhallinta | GitHub |

## Ominaisuudet

- 🇫🇮 **Täysin suomeksi** — käyttöliittymä, prompts ja tuotokset.
- 🛠️ **15 työkalua** kuudessa kategoriassa: sisältö & teksti, mainonta, SEO, konversio, strategia, kasvu.
- 👤 **Käyttäjätilit** Supabase Auth + sähköposti/salasana.
- 📊 **Kojelauta** — kaikki tuotokset tallennetaan ja löytyvät yhdestä paikasta.
- 🏢 **Yritysprofiili** — täytä kerran, kaikki työkalut hyödyntävät kontekstia.
- 🍪 **Evästesuostumus** GDPR-mukaisesti, audit-jälki Supabasessa.
- 🔒 **Row Level Security** — käyttäjät näkevät vain omat tietonsa.

## 1. Paikallinen käynnistys

```bash
# Asenna riippuvuudet
npm install

# Kopioi env-tiedosto ja täytä avaimet
cp .env.example .env.local
# muokkaa .env.local

# Käynnistä dev-palvelin
npm run dev
```

Sovellus avautuu osoitteessa <http://localhost:3000>.

## 2. Supabase-projekti

1. Luo uusi projekti: <https://supabase.com/dashboard>.
2. Avaa **SQL Editor** ja aja [`supabase-schema.sql`](./supabase-schema.sql) — luo taulut, RLS-politiikat ja triggerin profiilien automaattiluontiin.
3. Kopioi projektiavaimet (Settings → API):
   - `NEXT_PUBLIC_SUPABASE_URL` = projektin URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `anon` `public` -avain
4. Säädä **Auth → URL Configuration**:
   - Site URL: `http://localhost:3000` (kehitykseen) tai Vercel-URL (tuotantoon)
   - Redirect URLs: lisää `http://localhost:3000/auth/callback` ja tuotanto-URL `/auth/callback`
5. Halutessasi pois käytöstä **email confirmation** kehityksen aikana (Auth → Providers → Email → "Confirm email").

## 3. DeepSeek API

1. Hanki API-avain: <https://platform.deepseek.com/>.
2. Lisää `.env.local`:iin: `DEEPSEEK_API_KEY=sk-...`
3. Avain on vain palvelinpuolella — sitä ei koskaan lähetetä selaimeen.

## 4. Vercel-julkaisu

### Vaihtoehto A — yhteen-klikkaa-lähetä Vercelistä

1. Push tämä repo GitHubiin.
2. Avaa <https://vercel.com/new> ja valitse repo.
3. Vercel tunnistaa Next.js-projektin automaattisesti.
4. Lisää ympäristömuuttujat **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `DEEPSEEK_API_KEY`
   - `NEXT_PUBLIC_APP_URL` = lopullinen tuotanto-URL
5. Klikkaa **Deploy**.

### Vaihtoehto B — Vercel CLI

```bash
npm i -g vercel
vercel        # ensimmäinen kerta linkkaa projektin
vercel env add DEEPSEEK_API_KEY production
vercel --prod # julkaisee tuotantoon
```

Muista lisätä Vercel-domain Supabasen **Auth → URL Configuration → Redirect URLs** -listaan: `https://your-domain.vercel.app/auth/callback`.

## 5. Reittien yhteenveto

| Reitti | Tarkoitus |
|---|---|
| `/` | Markkinointietusivu (hero, työkalut, hinnoittelu, FAQ) |
| `/kirjaudu`, `/rekisteroidy` | Sisäänkirjautuminen ja rekisteröityminen |
| `/auth/callback` | Supabase OAuth-callback |
| `/kojelauta` | Kojelauta (yleiskatsaus, tilastot, viimeisimmät tuotokset) |
| `/kojelauta/yritys` | Yritysprofiilin muokkaus |
| `/kojelauta/tyokalut` | Kaikkien työkalujen indeksi |
| `/kojelauta/tyokalut/[slug]` | Yksittäinen työkalu |
| `/kojelauta/historia` | Kaikkien tuotosten lista (suodatettava työkalulla) |
| `/kojelauta/historia/[id]` | Yksittäisen tuotoksen näyttö |
| `/tietosuoja`, `/evasteet`, `/kayttoehdot` | Lakitiedot |

## 6. Työkalujen lähde

Kaikki työkalujen logiikka on johdettu [`/marketing/skills/`](../marketing/skills/) -kansiossa olevista 40 markkinointiskillistä (Corey Hainesin marketingskills-repo). Pohja-skillit löytyvät `lib/tools/prompts.ts`-tiedostosta — jokainen tuottaa system-promptin, joka noudattaa skillin parhaita käytäntöjä ja palauttaa suomenkielistä tuotosta.

Lisää työkalu seuraavasti:
1. Lisää uusi entry [`lib/tools/registry.ts`](./lib/tools/registry.ts):iin (slug, nimi, kategoria, ikoni).
2. Lisää form schema [`lib/tools/schemas.ts`](./lib/tools/schemas.ts):iin.
3. Lisää prompt builder [`lib/tools/prompts.ts`](./lib/tools/prompts.ts):iin.
4. Liitä se [`lib/tools/run.ts`](./lib/tools/run.ts):n switch-lauseeseen.

Sivu `/kojelauta/tyokalut/[slug]` luodaan automaattisesti.

## 7. Tietokantakaavio

```
auth.users (Supabase managed)
   └──> profiles (1:1, auto-created)
   └──> projects (1:N, yritysprofiilit)
         └──> tool_runs (N:M kautta projects)
   └──> tool_runs (N:1)
   └──> cookie_consents (N:1, valinnainen)
```

Row Level Security on päällä jokaisessa taulussa — käyttäjä näkee ja muokkaa vain omia rivejään.

## 8. Komennot

```bash
npm run dev        # Dev-palvelin (turbopack)
npm run build      # Tuotantobuild
npm run start      # Aja tuotantobuild paikallisesti
npm run lint       # ESLint
npm run typecheck  # TypeScript-tyyppitarkistus
```

## 9. Suunnitteluperiaatteet

- **Dark-first** — syvä yöllinen tausta, syaani- ja violetti-aksentit.
- **Glassmorfismi** — `backdrop-blur` + puoliläpinäkyvät pinnat.
- **Sisältö ennen koristelua** — jokainen ulkoasu palvelee selkeää lukemista.
- **Suomi-ensin** — kaikki copy ammattikäännetty, ei konekäännösfraaseja.
- **Mobiililaitteet** — sisältö pinottu pystyssä alle 768 px.
- **Tavoitettavuus** — semanttinen HTML, fokustyylit, näppäimistönavigaatio.

## 10. Lisenssi

Sovellus kuuluu VoonIQ:lle (voon.fi). Sisältää avoimen lähdekoodin [marketingskills](https://github.com/coreyhaines31/marketingskills)-skillit (MIT-lisenssi).
