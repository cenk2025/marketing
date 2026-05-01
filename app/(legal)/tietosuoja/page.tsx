export const metadata = { title: 'Tietosuojaseloste · VoonIQ' };

export default function PrivacyPage() {
  return (
    <>
      <h1>Tietosuojaseloste</h1>
      <p className="text-text-2">
        Päivitetty: {new Date().toLocaleDateString('fi-FI', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      <h2>1. Rekisterinpitäjä</h2>
      <p>
        VoonIQ (voon.fi) toimii rekisterinpitäjänä. Yhteydenotot tietosuojaa koskien:{' '}
        <a href="mailto:privacy@voon.fi">privacy@voon.fi</a>.
      </p>

      <h2>2. Mitä tietoja keräämme</h2>
      <ul>
        <li><strong>Tilitiedot:</strong> nimi, sähköposti, salasana (hashattuna).</li>
        <li><strong>Yritysprofiili:</strong> tuotteen nimi, kohdeyleisö, ongelmat — vain sinun käyttöösi tekstien räätälöintiin.</li>
        <li><strong>Tuotokset:</strong> AI:n generoima sisältö briefiesi pohjalta.</li>
        <li><strong>Tekninen data:</strong> IP-osoite, selainlokit, evästeet (ks. evästekäytäntö).</li>
      </ul>

      <h2>3. Miksi käsittelemme tietojasi</h2>
      <ul>
        <li>Sovelluksen tuottamiseksi (sopimusperuste, GDPR 6.1.b).</li>
        <li>Tilin turvallisuuden ja väärinkäytösten estämiseksi (oikeutettu etu, GDPR 6.1.f).</li>
        <li>Sovelluksen kehittämiseksi (oikeutettu etu — käytetään aggregoituna).</li>
      </ul>

      <h2>4. Mihin tietoja siirretään</h2>
      <p>
        Käytämme alihankkijoita, jotka ovat sitoutuneet GDPR-mukaiseen käsittelyyn:
      </p>
      <ul>
        <li><strong>Supabase</strong> — tietokanta ja tunnistautuminen, EU-alueella.</li>
        <li><strong>Vercel</strong> — sovelluksen hosting.</li>
        <li><strong>DeepSeek</strong> — AI-tuotosten generointi. Brief-syötteet välitetään generoinnin yhteydessä.</li>
      </ul>

      <h2>5. Säilytysaika</h2>
      <p>
        Tilitiedot ja tuotokset säilytetään niin kauan kuin tilisi on aktiivinen. Tilin
        poistamisen jälkeen kaikki tieto poistetaan 30 päivän kuluessa.
      </p>

      <h2>6. Oikeutesi</h2>
      <ul>
        <li>Saada kopio sinusta säilytetyistä tiedoista.</li>
        <li>Pyytää virheellisen tiedon korjaamista.</li>
        <li>Pyytää tietojesi poistamista (oikeus tulla unohdetuksi).</li>
        <li>Vastustaa käsittelyä tai rajoittaa sitä.</li>
        <li>Tehdä valitus tietosuojaviranomaiselle.</li>
      </ul>

      <h2>7. Yhteystiedot</h2>
      <p>
        Tietosuojaa koskevat pyynnöt: <a href="mailto:privacy@voon.fi">privacy@voon.fi</a>.
      </p>
    </>
  );
}
