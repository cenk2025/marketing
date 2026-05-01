export const metadata = { title: 'Käyttöehdot · VoonIQ' };

export default function TermsPage() {
  return (
    <>
      <h1>Käyttöehdot</h1>
      <p className="text-text-2">
        Päivitetty: {new Date().toLocaleDateString('fi-FI', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      <h2>1. Palvelu</h2>
      <p>
        VoonIQ Markkinointistudio on tekoälyä hyödyntävä SaaS-palvelu, joka auttaa
        markkinointimateriaalin luomisessa.
      </p>

      <h2>2. Tilin luominen</h2>
      <p>
        Tilin luomalla sitoudut antamaan oikeat ja ajan tasalla olevat tiedot. Olet vastuussa
        salasanasi turvallisesta säilyttämisestä.
      </p>

      <h2>3. Tuotokset ja immateriaalioikeudet</h2>
      <p>
        Generoimasi tuotokset kuuluvat sinulle ja voit käyttää niitä kaupallisesti. Suosittelemme
        kuitenkin oikolukemaan ja varmistamaan kaikki väitteet ennen julkaisua.
      </p>
      <p>
        Et saa käyttää palvelua harhaanjohtavan, laittoman tai loukkaavan sisällön luomiseen.
      </p>

      <h2>4. Maksut ja peruutus</h2>
      <p>
        Maksulliset tilauspaketit veloitetaan kuukausittain etukäteen. Voit peruuttaa tilauksesi
        koska tahansa, jolloin se päättyy nykyisen laskutusjakson lopussa.
      </p>

      <h2>5. Vastuunrajoitus</h2>
      <p>
        Palvelu tarjotaan "sellaisenaan". Emme takaa, että AI:n tuotokset ovat virheettömiä.
        Vastuumme rajoittuu maksamiisi tilausmaksuihin viimeisen 12 kuukauden ajalta.
      </p>

      <h2>6. Sovellettava laki</h2>
      <p>
        Näihin ehtoihin sovelletaan Suomen lakia. Riidat ratkaistaan ensisijaisesti
        neuvottelemalla, ja viime kädessä Helsingin käräjäoikeudessa.
      </p>

      <h2>7. Yhteystiedot</h2>
      <p>
        VoonIQ (voon.fi) — <a href="mailto:hello@voon.fi">hello@voon.fi</a>
      </p>
    </>
  );
}
