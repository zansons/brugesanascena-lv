import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Ķekavā — cenas, mālaina grunts un drenāža",
  description: "Bruģēšana Ķekavā, Baložos un Katlakalnā: jaukta un mālaina grunts, mitras ieplakas, piebrauktuves un aptuvenas 2026. gada cenas bez PVN.",
  path: "/kekava",
});

const ROWS = [
  { item: "Pilna bruģēšana “līdz atslēgai” (materiāli + pamatne + ieklāšana)", unit: "€/m²", price: "55–85 €" },
  { item: "Tikai bruģēšanas darbs (bez materiāliem)", unit: "€/m²", price: "25–40 €" },
  { item: "Betona bruģa ieklāšana uz gatavas pamatnes", unit: "€/m²", price: "18–28 €" },
  { item: "Ietves apmaļu uzstādīšana ar betonēšanu", unit: "€/m", price: "14–22 €" },
  { item: "Sarežģīta vai mitra grunts (ģeotekstils, papildu smilts)", unit: "€/m²", price: "+6–12 €" },
  { item: "Lietus ūdens novade", unit: "€/obj.", price: "350–900 €" },
];

const FAQ = [
    {
      "q": "Cik maksā bruģēšana Ķekavā?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Ķekavā tāmi bieži palielina mālaina grunts, ģeotekstils un drenāža."
    },
    {
      "q": "Kāpēc mālainā gruntī bruģis iesēžas?",
      "a": "Māls aiztur ūdeni. Ja šķembu pamats sajaucas ar mālu vai ilgstoši stāv ūdenī, tas zaudē nestspēju. To novērš ģeotekstils, pietiekami biezs un sablīvēts šķembu slānis un ūdens novade."
    },
    {
      "q": "Vai Ķekavā piebrauktuvei vajag ceļa apmales?",
      "a": "Tas atkarīgs no slodzes un malas nostiprinājuma. Vieglā auto piebrauktuvei bieži pietiek ar ietves apmalēm, bet lielākai slodzei izvēlas ceļa apmales."
    }
  ];

const RELATED = [
    {
      "href": "/pieriga",
      "label": "Bruģēšana Pierīgā"
    },
    {
      "href": "/salaspils",
      "label": "Bruģēšana Salaspilī"
    },
    {
      "href": "/marupe",
      "label": "Bruģēšana Mārupē"
    },
    {
      "href": "/riga",
      "label": "Bruģēšana Rīgā"
    },
    {
      "href": "/pamata-sagatavosana",
      "label": "Pamata sagatavošana"
    },
    {
      "href": "/apmalu-uzstadisanas-cena",
      "label": "Apmaļu uzstādīšanas cena"
    },
    {
      "href": "/kalkulators",
      "label": "Bruģēšanas kalkulators"
    },
    {
      "href": "/kontakti",
      "label": "Pieprasīt tāmes"
    }
  ];

export default function Page() {
  return (
    <SeoPage
      path="/kekava"
      kicker="Ķekava"
      title="Bruģēšana Ķekavā, Baložos un Katlakalnā"
      lead="Ķekavas novadā grunts bieži ir jaukta — smilts mijas ar mālsmilti un mālu, bet zemākās vietās ir mitras ieplakas. Tāpēc pagalma un piebrauktuves pamatne šeit jāsagatavo īpaši rūpīgi."
      description="Bruģēšana Ķekavā, Baložos un Katlakalnā: jaukta un mālaina grunts, mitras ieplakas, piebrauktuves un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Ķekava"
      area="Ķekava"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Ķekava"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Mālaina grunts un ūdens</h2>
        <p>Ķekavā, Baložos un Katlakalnā daudzviet sastopama mālsmilts vai māls. Māls slikti laiž cauri ūdeni, tāpēc pēc lietus ūdens uzkrājas pamatnē. Sals šo ūdeni paceļ, un bruģis var iesēsties vai izspiesties.</p>
        <p>Daudzi jaunie zemesgabali agrāk bija lauksaimniecības zeme. Virskārta tur var būt ar biezāku melnzemes slāni, kas pirms pamatnes izbūves ir jānoņem.</p>
        <h2>Pamatne un drenāža</h2>
        <p>Mālainā gruntī šķembu slāni atdala no grunts ar ģeotekstilu, lai šķembas neiespiestos mālā. Ja ūdens nekur neaiztek, paredz kritumu prom no mājas un notekas vai drenāžu.</p>
        <p>Sarežģītā vai mitrā gruntī papildu darbi pievieno aptuveni 6–12 €/m², bet lietus ūdens novade objektam — 350–900 € bez PVN.</p>
        <h2>Piebrauktuves jaunajos ciematos</h2>
        <p>Ķekavas novadā daudz objektu ir jaunas privātmājas ar piebrauktuvi. Vieglā auto slodzei cena pieaug par 10–15 %, jo vajag 25–30 cm šķembu. Ja piebrauktuvi izmanto smagāks transports, piemaksa ir 25–35 %.</p>
        <p>Apmales notur bruģi vietā un neļauj tam izplesties uz malām. Ietves apmaļu uzstādīšana maksā aptuveni 14–22 €/m, ceļa apmaļu — 22–34 €/m.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Vai grunts ir mālaina un vai pēc lietus pagalms paliek slapjš.</li>
          <li>Piebrauktuves un pagalma platība.</li>
          <li>Vai paredzēta lietus ūdens novade.</li>
          <li>Apmaļu garums un bruģa veids.</li>
        </ul>
        <h2>Aptuvenās cenas Ķekavā</h2>
        <p>
          Tabulā apkopotas aptuvenās 2026. gada tirgus cenas bez PVN. Precīzu tāmi bruģētājs sagatavo pēc
          objekta apskates. Savu aprēķinu varat iegūt{" "}
          <Link href="/kalkulators">bruģēšanas kalkulatorā</Link>, bet piedāvājumus no bruģētājiem — ar{" "}
          <Link href="/kontakti">tāmes pieprasījumu</Link>.
        </p>
        <PriceRows rows={ROWS} />
    </SeoPage>
  );
}
