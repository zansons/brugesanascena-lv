import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Vecā bruģa demontāža, izlīdzināšana un atjaunošana — cenas",
  description:
    "Vecā bruģa demontāža un atjaunošana 2026. gadā: demontāža 6–14 €/m², iesēdušos vietu izlīdzināšana, atkārtota ieklāšana un pamatnes pārbūve. Cenas bez PVN.",
  path: "/veca-bruga-demontaza-un-atjaunosana",
});

const ROWS = [
  { item: "Vecā bruģa vai asfalta demontāža", unit: "€/m²", price: "6–14 €" },
  { item: "Vecā bruģa demontāža ar saglabāšanu atkārtotai ieklāšanai", unit: "€/m²", price: "8–14 €" },
  { item: "Iesēdušas vietas izlīdzināšana (bruģa noņemšana un atkārtota ieklāšana)", unit: "€/m²", price: "15–28 €" },
  { item: "Vecā bruģa atkārtota ieklāšana uz sagatavotas pamatnes", unit: "€/m²", price: "18–28 €" },
  { item: "Šķembu pamatnes pārbūve un blietēšana", unit: "€/m²", price: "14–24 €" },
  { item: "Veco apmaļu demontāža", unit: "€/m", price: "3–7 €" },
  { item: "Ietves apmaļu uzstādīšana ar betonēšanu", unit: "€/m", price: "14–22 €" },
  { item: "Būvgružu izvešana", unit: "€/obj.", price: "Atkarīgs no apjoma un attāluma" },
];

const FAQ = [
  {
    q: "Cik maksā vecā bruģa demontāža?",
    a: "Vecā bruģa vai asfalta demontāža 2026. gadā aptuveni maksā 6–14 €/m² bez PVN. Ja bruģi paredzēts izmantot atkārtoti, tas jānoņem uzmanīgāk, tāpēc cena var būt tuvāk augšējai robežai.",
  },
  {
    q: "Vai veco bruģi var ieklāt no jauna?",
    a: "Jā, ja bruģakmeņi nav saplaisājuši vai stipri nodiluši. Veco bruģi notīra, sašķiro un ieklāj no jauna uz izlīdzinātas vai pārbūvētas pamatnes.",
  },
  {
    q: "Kāpēc bruģis iesēžas?",
    a: "Visbiežāk tāpēc, ka pamatne nav pietiekami sablīvēta, šķembas ir sajaukušās ar grunti vai pamatnē uzkrājas ūdens. Ja iesēdumu cēlonis ir pamatnē, jālabo pati pamatne, nevis tikai jāizlīdzina bruģis.",
  },
  {
    q: "Kad pietiek ar izlīdzināšanu un kad jāpārbūvē pamatne?",
    a: "Ja iesēdums ir neliels un lokāls, bieži pietiek noņemt bruģi, izlīdzināt izlīdzinošo kārtu un ieklāt bruģi no jauna. Ja pamatne ir mīksta, mitra vai iesēdusies plašā laukumā, tā jāpārbūvē.",
  },
];

const RELATED = [
  { href: "/bruga-ieklasanas-darba-cena", label: "Bruģa ieklāšanas darba cena" },
  { href: "/apmalu-uzstadisanas-cena", label: "Apmaļu uzstādīšanas cena" },
  { href: "/pamata-sagatavosana", label: "Pamata sagatavošana" },
  { href: "/brugesanas-darbu-izcenojumi", label: "Bruģēšanas darbu izcenojumi" },
  { href: "/cenas", label: "Bruģēšanas cenas 2026" },
  { href: "/valmiera", label: "Bruģēšana Valmierā" },
  { href: "/kalkulators", label: "Bruģēšanas kalkulators" },
  { href: "/kontakti", label: "Pieprasīt tāmes" },
];

export default function Page() {
  return (
    <SeoPage
      path="/veca-bruga-demontaza-un-atjaunosana"
      kicker="Atjaunošana 2026"
      title="Vecā bruģa demontāža, izlīdzināšana un atjaunošana: cenas"
      lead="Iesēdies, izkustējies vai nolietots bruģis ne vienmēr jāmaina pret jaunu. Zemāk skaidrojam, kad pietiek ar izlīdzināšanu, kad jāpārbūvē pamatne un cik šie darbi aptuveni maksā."
      description="Vecā bruģa demontāžas, izlīdzināšanas un atjaunošanas cenas Latvijā."
      breadcrumb="Vecā bruģa demontāža un atjaunošana"
      faq={FAQ}
      related={RELATED}
    >
      <h2>Kad bruģis jāatjauno</h2>
      <ul>
        <li>Bruģī ir iesēdumi, risas vai peļķes pēc lietus.</li>
        <li>Malējie bruģakmeņi ir izkustējušies, un apmales ir sasvērušās.</li>
        <li>Šuves ir izskalotas, un starp bruģakmeņiem aug zāle.</li>
        <li>Bruģakmeņi ir saplaisājuši vai stipri nodiluši.</li>
        <li>Pēc komunikāciju remonta bruģis ir atjaunots nevienmērīgi.</li>
      </ul>

      <h2>Aptuvenās cenas 2026. gadā</h2>
      <PriceRows rows={ROWS} />
      <p>
        Cenas ir aptuvenas tirgus cenas bez PVN. Tās ir atkarīgas no bojājumu apjoma, pamatnes
        stāvokļa un piekļuves objektam. Kalkulatorā vecā seguma demontāžu var atzīmēt kā papildu
        darbu: <Link href="/kalkulators">bruģēšanas kalkulators</Link>.
      </p>

      <h2>Trīs atjaunošanas varianti</h2>
      <h3>1. Lokāla izlīdzināšana</h3>
      <p>
        Ja iesēdums ir neliels, noņem bruģi bojātajā vietā, izlīdzina izlīdzinošo kārtu un ieklāj
        bruģi no jauna. Tas ir lētākais variants, bet tas nepalīdz, ja problēma ir dziļāk pamatnē.
      </p>
      <h3>2. Atkārtota ieklāšana ar pamatnes labošanu</h3>
      <p>
        Veco bruģi noņem un saglabā, bojātās pamatnes vietas izlabo un sablīvē, pēc tam bruģi ieklāj
        no jauna. Šis variants ir piemērots, ja bruģakmeņi ir veseli, bet pamatne vietām ir vāja.
      </p>
      <h3>3. Pilna pārbūve</h3>
      <p>
        Ja pamatne ir mīksta, mitra vai iesēdusies plašā laukumā, to pārbūvē pilnībā: izrok veco
        pamatni, ieklāj ģeotekstilu, izbūvē jaunu šķembu slāni un ieklāj bruģi. Vairāk par pamatnes
        slāņiem lasiet lapā <Link href="/pamata-sagatavosana">pamata sagatavošana</Link>.
      </p>

      <h2>Darbu secība</h2>
      <ol>
        <li>Novērtē bojājumus un noskaidro iesēdumu cēloni.</li>
        <li>Noņem veco bruģi un, ja nepieciešams, vecās apmales.</li>
        <li>Sašķiro veselos bruģakmeņus, ja tos paredzēts izmantot atkārtoti.</li>
        <li>Izlabo vai pārbūvē pamatni un to sablīvē.</li>
        <li>Uzstāda vai nostiprina apmales.</li>
        <li>Ieklāj bruģi, noblietē to un aizpilda šuves.</li>
        <li>Pārbauda kritumu, lai ūdens aiztecētu prom no ēkas.</li>
      </ol>

      <h2>Kā samazināt atjaunošanas izmaksas</h2>
      <ul>
        <li>Saglabājiet veselos bruģakmeņus atkārtotai ieklāšanai.</li>
        <li>Novērsiet iesēdumu cēloni, piemēram, ūdens uzkrāšanos pamatnē.</li>
        <li>Ja jāmaina arī apmales, dariet to vienlaikus ar bruģa atjaunošanu.</li>
        <li>Salīdziniet vairāku bruģētāju tāmes pa pozīcijām.</li>
      </ul>
      <p>
        Vairāk par apmalēm lasiet lapā <Link href="/apmalu-uzstadisanas-cena">apmaļu uzstādīšanas cena</Link>.
        Lai saņemtu piedāvājumus, nosūtiet <Link href="/kontakti">tāmes pieprasījumu</Link> un
        norādiet, vai veco bruģi paredzēts izmantot atkārtoti.
      </p>
    </SeoPage>
  );
}
