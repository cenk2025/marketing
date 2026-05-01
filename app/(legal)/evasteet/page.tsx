export const metadata = { title: 'Evästekäytäntö · VoonIQ' };

export default function CookiesPage() {
  return (
    <>
      <h1>Evästekäytäntö</h1>
      <p className="text-text-2">
        Päivitetty: {new Date().toLocaleDateString('fi-FI', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      <h2>Mitä evästeet ovat?</h2>
      <p>
        Evästeet ovat pieniä tekstitiedostoja, jotka sivusto tallentaa selaimellesi. Niiden
        avulla sovellus muistaa mm. kirjautumistilasi.
      </p>

      <h2>Mitä evästeitä käytämme?</h2>

      <h3>Välttämättömät evästeet</h3>
      <p>
        Pidetään yllä kirjautumistilasi (Supabase Auth). Näitä ei voi poistaa käytöstä, koska
        sovellus ei toimisi ilman niitä.
      </p>

      <h3>Analytiikkaevästeet (valinnaiset)</h3>
      <p>
        Auttavat ymmärtämään mitä työkaluja käytetään eniten ja missä kohti käyttäjät jättävät
        kesken. Voit kytkeä päälle/pois evästebannerin asetuksista.
      </p>

      <h3>Markkinointievästeet (valinnaiset)</h3>
      <p>
        Mahdollistavat kohdennetun markkinoinnin mittaamisen. Voit kytkeä päälle/pois.
      </p>

      <h2>Miten muutan asetuksia?</h2>
      <p>
        Evästeasetukset tallentuvat selaimesi paikallismuistiin. Tyhjennä paikallismuisti
        nähdäksesi banneri uudelleen.
      </p>

      <h2>Yhteystiedot</h2>
      <p>
        Kysymyksiä evästeistä? Lähetä viesti osoitteeseen{' '}
        <a href="mailto:privacy@voon.fi">privacy@voon.fi</a>.
      </p>
    </>
  );
}
