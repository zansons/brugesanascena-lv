import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģa pamata sagatavošana — kāpēc segums iesēžas",
  description:
    "Kāpēc bruģis iesēžas, cik biezai jābūt šķembu kārtai, kad vajag ģeotekstilu un kāpēc lietus ūdens novade nosaka seguma kalpošanu.",
  path: "/pamata-sagatavosana",
});

export default function BasePrepPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Tehniskā lapa</p>
          <h1>Pamata sagatavošana: kāpēc bruģis iesēžas</h1>
          <p className="lead">
            Lielākā daļa sūdzību par bruģi nav par pašu akmeni, bet par pamatu. Ja šķembas ir par plānu, slikti
            sablīvētas vai ūdens paliek zem seguma, virsma pēc ziemas kļūst nelīdzena.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Šķembu kārtu biezums</h2>
          <p>
            Gājēju celiņiem parasti pietiek ar 15–20 cm sablīvētu šķembu. Vieglajam auto un pagalmam vajag 25–30 cm
            šķembu spilvenu, un tāpēc cena pieaug par 10–15 %. Smagajam transportam pamats ir pastiprināts, un kopējā
            bruģēšanas cena pieaug par 25–35 %.
          </p>
          <h2>Ģeotekstils</h2>
          <p>
            Ģeotekstils atdala šķembas no mālainas vai mīkstas grunts. Bez tā šķembas ar laiku iespiežas gruntī, un
            pamats zaudē nestspēju. Mārupē, Pierīgā un citviet ar augstu gruntsūdeni ģeotekstils bieži ir nepieciešams,
            nevis izvēles papildinājums. Sarežģītā gruntī tas kopā ar papildu smilti aptuveni pievieno 6–12 €/m² bez
            PVN.
          </p>
          <h2>Ūdens novade</h2>
          <p>
            Bruģim vajag kritumu, lai lietus ūdens neuzkrātos. Ja ūdens paliek šuvēs un pamatā, sals to paceļ un
            izkustina akmeņus. Notekas vai trapu izbūve objektam aptuveni maksā 350–900 € bez PVN. Jūrmalā un
            Liepājā papildus jārēķinās ar piejūras mitrumu un sala cikliem.
          </p>
          <h2>Sablīvēšana un apmales</h2>
          <p>
            Katru kārtu sablīvē atsevišķi. Apmales notur seguma malu un neļauj bruģim izslīdēt. Apmales ar materiāliem
            un betonēšanu maksā 14–24 €/m. Ja apmaļu nav, pat labs pamats ar laiku zaudē formu.
          </p>
          <p>
            Cenas sadalījumu skatiet <Link href="/cenas">cenu ceļvedī</Link> vai aprēķiniet savu objektu{" "}
            <Link href="/kalkulators">kalkulatorā</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
