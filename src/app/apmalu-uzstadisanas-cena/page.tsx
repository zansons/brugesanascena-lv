import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģa apmaļu uzstādīšanas cena un veidi",
  description:
    "Bruģa apmaļu uzstādīšanas cena 2026. gadā: ietves apmales 14–22 €/m, ceļa apmales 22–34 €/m, plastmasas un slēptās apmales. Veidi, izmēri un cenas bez PVN.",
  path: "/apmalu-uzstadisanas-cena",
});

const ROWS = [
  { item: "Ietves apmaļu uzstādīšana ar betonēšanu", unit: "€/m", price: "14–22 €" },
  { item: "Ceļa apmaļu uzstādīšana ar betonēšanu", unit: "€/m", price: "22–34 €" },
  { item: "Plastmasas vai slēpto apmaļu uzstādīšana", unit: "€/m", price: "6–12 €" },
  { item: "Veco apmaļu demontāža", unit: "€/m", price: "3–7 €" },
  { item: "Apmaļu uzstādīšana līkumos un stūros", unit: "€/m", price: "Augšējā cenu robeža" },
];

const TYPES = [
  {
    t: "Ietves apmales",
    size: "Parasti 1000 × 200 × 80 mm",
    use: "Gājēju celiņi, pagalmi, vieglā auto piebrauktuves",
  },
  {
    t: "Ceļa apmales",
    size: "Parasti 1000 × 300 × 150 mm",
    use: "Piebrauktuves ar lielāku slodzi, stāvlaukumi, ielas",
  },
  {
    t: "Plastmasas apmales",
    size: "Dažādi augstumi",
    use: "Dārza celiņi, zāliena malas, ūdenscaurlaidīgi segumi",
  },
  {
    t: "Slēptās apmales",
    size: "Iebūvētas zem seguma malas",
    use: "Vietas, kur apmalei nav jābūt redzamai",
  },
];

const FAQ = [
  {
    q: "Cik maksā bruģa apmaļu uzstādīšana?",
    a: "2026. gadā ietves apmaļu uzstādīšana ar betonēšanu aptuveni maksā 14–22 €/m, bet ceļa apmaļu uzstādīšana — 22–34 €/m bez PVN. Cenā parasti ietilpst materiāls, betona pēda un darbs, taču tas jāpārbauda konkrētajā tāmē.",
  },
  {
    q: "Kāpēc bruģim vajag apmales?",
    a: "Apmales notur bruģi vietā un neļauj tam izplesties uz malām. Bez apmalēm malējie bruģakmeņi ar laiku izkustas, un segums zaudē formu.",
  },
  {
    q: "Kad izvēlēties ceļa apmales?",
    a: "Ceļa apmales izvēlas vietās ar lielāku slodzi, piemēram, piebrauktuvēs, kuras izmanto smagāks transports, stāvlaukumos un nogāzēs. Vieglā auto piebrauktuvei un gājēju celiņiem bieži pietiek ar ietves apmalēm.",
  },
  {
    q: "Vai apmales jāiebetonē?",
    a: "Betona apmales parasti uzstāda uz betona pēdas un nostiprina no sāniem ar betonu. Plastmasas apmales nostiprina ar stiprinājumiem gruntī.",
  },
];

const RELATED = [
  { href: "/bruga-ieklasanas-darba-cena", label: "Bruģa ieklāšanas darba cena" },
  { href: "/brugesanas-darbu-izcenojumi", label: "Bruģēšanas darbu izcenojumi" },
  { href: "/veca-bruga-demontaza-un-atjaunosana", label: "Vecā bruģa demontāža un atjaunošana" },
  { href: "/pamata-sagatavosana", label: "Pamata sagatavošana" },
  { href: "/cenas", label: "Bruģēšanas cenas 2026" },
  { href: "/sigulda", label: "Bruģēšana Siguldā" },
  { href: "/kalkulators", label: "Bruģēšanas kalkulators" },
  { href: "/kontakti", label: "Pieprasīt tāmes" },
];

export default function Page() {
  return (
    <SeoPage
      path="/apmalu-uzstadisanas-cena"
      kicker="Apmales 2026"
      title="Bruģa apmaļu uzstādīšanas cena un veidi"
      lead="Apmales notur bruģi vietā un nosaka seguma malu izskatu. Zemāk apkopotas aptuvenas apmaļu uzstādīšanas cenas, biežāk izmantotie apmaļu veidi un tas, kas jāpārbauda tāmē."
      description="Bruģa apmaļu uzstādīšanas cena un veidi Latvijā."
      breadcrumb="Apmaļu uzstādīšanas cena"
      faq={FAQ}
      related={RELATED}
    >
      <h2>Aptuvenās cenas 2026. gadā</h2>
      <PriceRows rows={ROWS} />
      <p>
        Cenas ir aptuvenas tirgus cenas bez PVN. Tās ir atkarīgas no apmaļu veida, garuma, līkumu
        skaita un tā, vai jādemontē vecās apmales. Kopējās bruģēšanas izmaksas kopā ar apmalēm varat
        aprēķināt <Link href="/kalkulators">bruģēšanas kalkulatorā</Link>.
      </p>

      <h2>Apmaļu veidi</h2>
      <div style={{ overflowX: "auto", marginTop: 16 }}>
        <table className="price-table">
          <thead>
            <tr>
              <th>Apmaļu veids</th>
              <th>Izmērs</th>
              <th>Kur izmanto</th>
            </tr>
          </thead>
          <tbody>
            {TYPES.map((row) => (
              <tr key={row.t}>
                <td>{row.t}</td>
                <td>{row.size}</td>
                <td>{row.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        Izmēri ir orientējoši un dažādiem ražotājiem var atšķirties.
      </p>

      <h2>Kā uzstāda betona apmales</h2>
      <ol>
        <li>Nosprauž apmaļu līniju un izrok tranšeju.</li>
        <li>Tranšejas pamatni sablīvē un izveido betona pēdu.</li>
        <li>Apmales uzstāda vajadzīgajā augstumā un līnijā.</li>
        <li>Apmales no sāniem nostiprina ar betonu.</li>
        <li>Pēc betona sacietēšanas izbūvē pamatni un ieklāj bruģi.</li>
      </ol>

      <h2>Cik apmaļu vajag</h2>
      <p>
        Apmaļu garums ir vienāds ar to malu kopējo garumu, kurās bruģis robežojas ar zālienu, dobēm
        vai citu segumu. Ja bruģis piekļaujas ēkas sienai vai žogam, šajā malā apmales bieži nav
        vajadzīgas. Piemēram, taisnstūra piebrauktuvei 4 × 10 m, kurai apmales vajag abās garajās
        malās, nepieciešami aptuveni 20 m apmaļu.
      </p>

      <h2>Ko pārbaudīt tāmē</h2>
      <ul>
        <li>Vai cenā ietilpst apmaļu materiāls un piegāde.</li>
        <li>Vai paredzēta betona pēda un sānu nostiprinājums.</li>
        <li>Kāds apmaļu veids un izmērs ir norādīts.</li>
        <li>Vai iekļauta veco apmaļu demontāža un izvešana.</li>
        <li>Vai līkumi un stūri ir iekļauti cenā.</li>
      </ul>
      <p>
        Ja vecās apmales ir izkustējušās, tās bieži maina kopā ar bruģa atjaunošanu. Vairāk par to
        lasiet lapā{" "}
        <Link href="/veca-bruga-demontaza-un-atjaunosana">vecā bruģa demontāža un atjaunošana</Link>.
        Piedāvājumus no bruģētājiem varat saņemt, nosūtot{" "}
        <Link href="/kontakti">tāmes pieprasījumu</Link>.
      </p>
    </SeoPage>
  );
}
