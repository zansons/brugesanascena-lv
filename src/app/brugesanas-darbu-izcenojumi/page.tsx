import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšanas darbu izcenojumi 2026 — cenas pa pozīcijām",
  description:
    "Detalizēti bruģēšanas darbu izcenojumi Latvijā 2026. gadā bez PVN: grunts rakšana, šķembu pamatne, bruģa ieklāšana €/m², apmaļu uzstādīšana €/m un drenāža.",
  path: "/brugesanas-darbu-izcenojumi",
});

const UNIT_RATES = [
  { name: "Grunts izrakšana (kūdra, melnzeme) un izvešana", unit: "€/m²", price: "8–16 €" },
  { name: "Ģeotekstila ieklāšana", unit: "€/m²", price: "2–4 €" },
  { name: "Šķembu pamatnes izbūve un blietēšana (20–30 cm)", unit: "€/m²", price: "14–24 €" },
  { name: "Betona bruģa ieklāšana (tikai darbs)", unit: "€/m²", price: "18–28 €" },
  { name: "Betona bruģis 60 mm (materiāls ar piegādi)", unit: "€/m²", price: "13–20 €" },
  { name: "Klinkera vai granīta bruģa ieklāšana (darbs)", unit: "€/m²", price: "26–42 €" },
  { name: "Ietves apmaļu uzstādīšana ar betonēšanu", unit: "€/m", price: "14–22 €" },
  { name: "Ceļa apmaļu uzstādīšana ar betonēšanu", unit: "€/m", price: "22–34 €" },
  { name: "Lietus ūdens līnijas teknes vai trapa izbūve", unit: "€/gab. vai €/m", price: "45–110 €" },
  { name: "Vecā bruģa vai asfalta demontāža", unit: "€/m²", price: "6–14 €" },
  { name: "Pilna bruģēšana “līdz atslēgai” (darbs + materiāli)", unit: "€/m²", price: "55–85 €" },
];

const FAQ = [
  {
    q: "Kāpēc bruģēšanas darbu izcenojumi dažādām brigādēm atšķiras?",
    a: "Galvenā atšķirība parasti ir pamatnes dziļumā, šķembu frakcijā un tajā, vai cenā iekļauta grunts izvešana, apmaļu betonēšana un šuvju aizpildīšana ar kvarca smilti. Vienmēr salīdziniet tāmes pa pozīcijām, nevis tikai gala skaitli.",
  },
  {
    q: "Cik maksā tikai bruģa ieklāšanas darbs bez materiāliem?",
    a: "2026. gadā Latvijā tikai darbs (rakšana, pamatnes sagatavošana un betona bruģa ieklāšana) parasti maksā 25–40 €/m² bez PVN. Ja pamatne jau ir gatava un vajadzīga tikai ieklāšana, tie ir 18–28 €/m².",
  },
  {
    q: "Vai mazai platībai (zem 50 m²) cena par m² ir augstāka?",
    a: "Jā. Tehnikas piegāde, konteineri un meistaru izbraukums veido fiksētas izmaksas, tāpēc nelielos objektos (20–45 m²) izcenojums uz kvadrātmetru bieži ir par 15–25 % augstāks nekā 120+ m² pagalmā.",
  },
];

export default function IzcenojumiPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Bruģēšanas darbu izcenojumi 2026",
          description: "Bruģēšanas darbu un materiālu izcenojumi Latvijā 2026. gadā bez PVN.",
          path: "/brugesanas-darbu-izcenojumi",
          area: "Latvija",
        })}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Sākums", path: "/" },
          { name: "Cenas", path: "/cenas" },
          { name: "Bruģēšanas darbu izcenojumi", path: "/brugesanas-darbu-izcenojumi" },
        ])}
      />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Izcenojumi 2026</p>
          <h1>Bruģēšanas darbu izcenojumi Latvijā 2026. gadā</h1>
          <p className="lead">
            Skaidra cenu tabula pa darba un materiālu pozīcijām bez PVN, lai varat objektīvi pārbaudīt
            bruģētāju piedāvātās tāmes pirms darbu sākšanas.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/kalkulators">
              Aprēķināt savu pagalmu
            </Link>
            <Link className="btn btn-secondary" href="/cenas">
              Pilnais cenu ceļvedis
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose">
          <h2>Bruģēšanas darbu un materiālu vienību cenas (bez PVN)</h2>
          <div style={{ overflowX: "auto", marginTop: 16 }}>
            <table className="price-table">
              <thead>
                <tr>
                  <th>Pozīcija</th>
                  <th>Mērvienība</th>
                  <th>Tirgus cena 2026</th>
                </tr>
              </thead>
              <tbody>
                {UNIT_RATES.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{row.unit}</td>
                    <td><strong>{row.price}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Ko pārbaudīt bruģētāja tāmē</h2>
          <p>
            Pirms parakstāt vienošanos, pārliecinieties, ka tāmē skaidri norādīts: šķembu slāņa biezums
            pēc sablīvēšanas (nevis tikai uzbērtā biezums), ģeotekstila blīvums, grunts izvešanas
            izmaksas, apmaļu betona pēda un šuvju aizpildīšana.
          </p>
          <p>
            Vairāk par pareizu pamatnes slāņu izvēli lasiet sadaļā{" "}
            <Link href="/pamata-sagatavosana">pamata sagatavošana</Link> un par materiālu atšķirībām —{" "}
            <Link href="/bruga-veidi">bruģa veidi</Link>.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap grid-2">
          <div>
            <h2>Biežākie jautājumi par izcenojumiem</h2>
            <FaqList items={FAQ} />
          </div>
          <QuoteForm source="/brugesanas-darbu-izcenojumi" />
        </div>
      </section>
    </>
  );
}
