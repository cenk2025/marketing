import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { TOOLS, CATEGORY_LABELS, toolsByCategory } from '@/lib/tools/registry';

export default function HomePage() {
  const grouped = toolsByCategory();
  const categories = Object.keys(grouped) as Array<keyof typeof grouped>;

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ToolShowcase grouped={grouped} categories={categories} />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-app pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-3xl">
          <div className="badge badge-cyan mb-6 animate-fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-glow" />
            Tekoälypohjainen markkinointistudio
          </div>
          <h1 className="text-balance text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
            Konvertoivaa markkinointia <span className="accent">muutamassa minuutissa.</span>
          </h1>
          <p className="text-lg sm:text-xl text-text-2 mb-8 max-w-2xl leading-relaxed">
            {TOOLS.length} ammattitason markkinointityökalua yhdellä työpöydällä. Kirjoita
            verkkosivutekstit, sähköpostit, mainokset ja strategiat — kaikki suomeksi, kaikki
            tallennettuna omaan kojelautaasi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/rekisteroidy" className="btn btn-primary btn-lg px-7 py-3.5 text-base">
              Aloita ilmaiseksi
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </Link>
            <Link href="#tyokalut" className="btn btn-secondary px-7 py-3.5 text-base">
              Katso työkalut
            </Link>
          </div>
          <p className="mt-5 text-sm text-text-3">
            Ei luottokorttia · 14 päivää ilmaiseksi · Peruutus milloin vain
          </p>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const items = [
    { num: TOOLS.length, label: 'Markkinointityökalua' },
    { num: 6, label: 'Aihealuetta' },
    { num: '< 30 s', label: 'Vastaus per työkalu' },
    { num: '100 %', label: 'Suomeksi' },
  ];
  return (
    <section className="border-y border-border bg-ink-1/40">
      <div className="container-app py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((it) => (
            <div key={it.label} className="text-center">
              <div className="text-3xl font-display font-extrabold accent mb-1">{it.num}</div>
              <div className="text-xs uppercase tracking-wider text-text-2">{it.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolShowcase({
  grouped,
  categories,
}: {
  grouped: ReturnType<typeof toolsByCategory>;
  categories: Array<keyof ReturnType<typeof toolsByCategory>>;
}) {
  return (
    <section id="tyokalut" className="py-24">
      <div className="container-app">
        <div className="max-w-2xl mb-14">
          <span className="badge badge-violet mb-4">Työkalut</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Yksi työpöytä, <span className="accent">koko markkinointityösi</span>
          </h2>
          <p className="text-text-2 text-lg">
            Jokainen työkalu perustuu kymmeniin kasvustrategien ja konversio-asiantuntijoiden
            laatimiin parhaisiin käytäntöihin. Kirjoitat lyhyen briefin, saat ammattitason
            tuotoksen, jonka voit ottaa suoraan käyttöön.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-3 mb-4">
                {CATEGORY_LABELS[cat]}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {grouped[cat].map((tool) => (
                  <div
                    key={tool.slug}
                    className="glass-card glass-card-hover p-5 group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-cyan-soft border border-cyan-border flex items-center justify-center text-cyan">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d={tool.icon} />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-display font-bold text-base mb-1 group-hover:text-cyan transition-colors">
                          {tool.name}
                        </h4>
                        <p className="text-sm text-text-2 leading-relaxed">{tool.description}</p>
                        <div className="mt-3 inline-flex items-center gap-1 text-xs text-text-3">
                          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 3" />
                          </svg>
                          {tool.estimatedTime}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: 1,
      title: 'Kerro tuotteestasi kerran',
      desc: 'Täytä lyhyt yritysprofiili: kohdeyleisö, ongelma, erottautumistekijä. Kaikki työkalut hyödyntävät tätä taustaa automaattisesti.',
    },
    {
      n: 2,
      title: 'Valitse työkalu ja kirjoita brief',
      desc: 'Esimerkiksi: laskeutumissivun teksti, kylmäsähköposti tai 90 päivän sisältökalenteri. Briefi vie 1–2 minuuttia.',
    },
    {
      n: 3,
      title: 'Saat valmiin tuotoksen',
      desc: 'Markdown-muotoinen vastaus, jonka voit kopioida suoraan käyttöön. Kaikki tuotokset tallentuvat kojelaudallesi.',
    },
  ];
  return (
    <section className="py-24 bg-ink-1/30 border-y border-border">
      <div className="container-app">
        <div className="max-w-2xl mb-14 mx-auto text-center">
          <span className="badge badge-cyan mb-4">Miten se toimii</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Kolme askelta <span className="accent">julkaisuvalmiiseen sisältöön</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="glass-card p-6">
              <div className="text-5xl font-display font-extrabold accent mb-3">0{s.n}</div>
              <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-text-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: 'Käynnistäjä',
      price: '0 €',
      period: '/ kk',
      desc: 'Kokeile kaikkia työkaluja 14 päivää.',
      features: [
        'Kaikki ' + TOOLS.length + ' työkalua',
        '20 generointia / kk',
        '1 yritysprofiili',
        'Tallennushistoria',
      ],
      cta: 'Aloita ilmaiseksi',
      href: '/rekisteroidy',
      highlighted: false,
    },
    {
      name: 'Kasvuvaiheen yritys',
      price: '49 €',
      period: '/ kk',
      desc: 'Pienille tiimeille jotka tekevät markkinointia itse.',
      features: [
        'Kaikki ' + TOOLS.length + ' työkalua',
        '300 generointia / kk',
        '5 yritysprofiilia',
        'Sähköpostituki',
        'Vientimuodot (Markdown, PDF)',
      ],
      cta: 'Valitse Growth',
      href: '/rekisteroidy?plan=growth',
      highlighted: true,
    },
    {
      name: 'Toimisto',
      price: '199 €',
      period: '/ kk',
      desc: 'Markkinointitoimistoille ja konsulteille.',
      features: [
        'Kaikki ' + TOOLS.length + ' työkalua',
        'Rajoittamattomat generoinnit',
        'Rajoittamattomat profiilit',
        'Tiimin jaetut työtilat',
        'Prioriteettituki',
      ],
      cta: 'Ota yhteyttä',
      href: 'mailto:hello@voon.fi?subject=VoonIQ%20Agency',
      highlighted: false,
    },
  ];

  return (
    <section id="hinnoittelu" className="py-24">
      <div className="container-app">
        <div className="max-w-2xl mb-14 mx-auto text-center">
          <span className="badge badge-violet mb-4">Hinnoittelu</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Selkeä hinnoittelu, <span className="accent">ei piiloyllätyksiä</span>
          </h2>
          <p className="text-text-2 text-lg">
            Aloita ilmaiseksi. Päivitä, kun olet valmis. Peruuta milloin vain.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`glass-card p-7 relative ${
                p.highlighted ? 'border-cyan-border shadow-glow-cyan ring-1 ring-cyan/30' : ''
              }`}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge badge-cyan">
                  Suosituin
                </span>
              )}
              <h3 className="font-display font-bold text-xl mb-1">{p.name}</h3>
              <p className="text-sm text-text-2 mb-4">{p.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-display font-extrabold">{p.price}</span>
                <span className="text-text-2">{p.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <svg className="h-4 w-4 mt-0.5 text-cyan flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className={`btn ${p.highlighted ? 'btn-primary' : 'btn-secondary'} w-full`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: 'Mitä eroa on tällä ja ChatGPT:llä?',
      a: 'Jokainen työkalu on ohjelmoitu kymmenien markkinoinnin asiantuntijoiden parhaista käytännöistä. Et kirjoita itse promptia — täytät lyhyen briefin ja saat valmiin, jäsennellyn tuotoksen. Lisäksi kaikki tallentuu kojelaudallesi, jotta voit palata aiempiin tuotoksiin.',
    },
    {
      q: 'Toimiiko tämä englanniksi?',
      a: 'Sovelluksen käyttöliittymä ja oletustuotokset ovat suomeksi. Voit pyytää työkalua tuottamaan englanninkielistä sisältöä ydinviestissä — se onnistuu. Tällä hetkellä keskitymme kuitenkin suomalaisiin yrityksiin.',
    },
    {
      q: 'Mihin tieto tallentuu?',
      a: 'Käytämme Supabasea (EU-pilvi). Kaikki yritysprofiilit ja tuotokset tallennetaan EU-alueelle ja vain sinä näet omat tietosi. Voit poistaa tilisi ja kaiken datan koska tahansa.',
    },
    {
      q: 'Voinko käyttää tuotoksia kaupallisesti?',
      a: 'Kyllä. Generoit oman yrityksesi sisältöä, ja kaikki oikeudet jäävät sinulle. Suosittelemme kuitenkin oikolukemaan ja tarkistamaan väitteet ennen julkaisua.',
    },
    {
      q: 'Onko ilmainen kokeilu rajallinen?',
      a: 'Käynnistäjä-paketti on aina ilmainen ja sallii 20 generointia kuukaudessa. Voit testata kaikkia työkaluja ennen kuin päätät päivittämisestä.',
    },
  ];
  return (
    <section id="usein-kysytyt" className="py-24 bg-ink-1/30 border-y border-border">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <span className="badge badge-cyan mb-4">Usein kysytyt</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Vastauksia <span className="accent">aluksi mietityttäviin</span>
          </h2>
        </div>
        <div className="space-y-3">
          {items.map((it) => (
            <details
              key={it.q}
              className="glass-card p-5 group cursor-pointer"
            >
              <summary className="flex items-center justify-between gap-4 list-none">
                <span className="font-semibold text-base">{it.q}</span>
                <span className="h-7 w-7 rounded-lg bg-ink-3 border border-border flex items-center justify-center transition-transform group-open:rotate-45 flex-shrink-0">
                  <svg className="h-3 w-3 text-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="text-text-2 mt-3 leading-relaxed">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-24">
      <div className="container-narrow">
        <div className="glass-card p-10 sm:p-14 text-center bg-gradient-to-br from-cyan-soft to-violet-soft border-cyan-border">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Aloita seuraava <span className="accent">markkinointiprojektisi</span> tänään
          </h2>
          <p className="text-text-2 text-lg mb-8 max-w-xl mx-auto">
            14 päivän ilmainen kokeilu. Ei luottokorttia.
          </p>
          <Link href="/rekisteroidy" className="btn btn-primary px-8 py-3.5 text-base">
            Luo ilmainen tili
          </Link>
        </div>
      </div>
    </section>
  );
}
