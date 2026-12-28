import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Ādažos — cenas, grunts un ūdens novade",
  description: "Bruģēšana Ādažos, Kadagā un Carnikavā: smilšaina grunts, augsts gruntsūdens zemākās vietās, piebrauktuves un aptuvenas 2026. gada cenas bez PVN.",
  path: "/adazi",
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
      "q": "Cik maksā bruģēšana Ādažos?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Ādažos tāmi var palielināt mitra grunts, ģeotekstils un lietus ūdens novade."
    },
    {
      "q": "Vai smilšainā gruntī Ādažos vajag ģeotekstilu?",
      "a": "Sausā, blīvā smiltī ģeotekstils ne vienmēr ir nepieciešams. Ja grunts ir irdena, uzbērta vai mitra, ģeotekstils palīdz atdalīt šķembas no grunts un samazina iesēšanās risku."
    },
    {
      "q": "Cik biezai jābūt pamatnei piebrauktuvei?",
      "a": "Vieglā auto slodzei parasti paredz 25–30 cm šķembu pēc sablīvēšanas. Ja piebrauktuvi izmanto smagāks transports, pamatnei jābūt biezākai un stingrākai."
    }
  ];

const RELATED = [
    {
      "href": "/pieriga",
      "label": "Bruģēšana Pierīgā"
    },
    {
      "href": "/sigulda",
      "label": "Bruģēšana Siguldā"
    },
    {
      "href": "/riga",
      "label": "Bruģēšana Rīgā"
    },
    {
      "href": "/marupe",
      "label": "Bruģēšana Mārupē"
    },
    {
      "href": "/pamata-sagatavosana",
      "label": "Pamata sagatavošana"
    },
    {
      "href": "/bruga-ieklasanas-darba-cena",
      "label": "Bruģa ieklāšanas darba cena"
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
      path="/adazi"
      kicker="Ādaži"
      title="Bruģēšana Ādažos, Kadagā un Carnikavā"
      lead="Ādažu novadā grunts bieži ir smilšaina, taču zemākās vietās gruntsūdens var būt augsts. Bruģa kalpošanu šeit nosaka pareizi sagatavota pamatne un ūdens novade no pagalma."
      description="Bruģēšana Ādažos, Kadagā un Carnikavā: smilšaina grunts, augsts gruntsūdens zemākās vietās, piebrauktuves un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Ādaži"
      area="Ādaži"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Ādaži"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Smilšaina grunts — priekšrocība ar nosacījumiem</h2>
        <p>Ādažos, Kadagā un Carnikavas pusē bieži sastopama smilšaina grunts. Sausa smilts labi laiž cauri ūdeni, tāpēc sala laikā bruģis tajā cilājas mazāk nekā mālainā gruntī.</p>
        <p>Tomēr irdena vai uzbērta smilts var būt nevienmērīgi sablīvēta. Ja pamatne nav kārtīgi noblietēta, piebrauktuvē zem auto riteņiem bruģis ar laiku iesēžas un veidojas risas.</p>
        <h2>Augsts gruntsūdens zemākās vietās</h2>
        <p>Tuvāk Gaujai, ezeriem un mitrām ieplakām gruntsūdens var būt tuvu virsmai. Tur šķembu pamats var ilgstoši atrasties mitrumā, tāpēc jāizvērtē ģeotekstils un lietus ūdens novade.</p>
        <p>Sarežģītā vai mitrā gruntī ģeotekstils un papildu smilts pievieno aptuveni 6–12 €/m². Lietus ūdens novade objektam parasti maksā 350–900 € bez PVN.</p>
        <h2>Tipiski objekti Ādažu novadā</h2>
        <p>Visbiežāk tie ir privātmāju pagalmi, piebrauktuves un gājēju celiņi jaunajos ciematos. Vieglā auto slodzei pamats parasti ir 25–30 cm šķembu, un cena pieaug par 10–15 %.</p>
        <p>Ja zemesgabals atrodas priežu mežā, pirms bruģēšanas jāizvērtē koku saknes un jāsaglabā ūdens piekļuve kokiem, piemēram, izmantojot ūdenscaurlaidīgu segumu.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Vai pagalms pēc lietus ilgi paliek slapjš.</li>
          <li>Platība un tas, vai tā ir piebrauktuve, pagalms vai celiņš.</li>
          <li>Vai vecais segums ir jādemontē.</li>
          <li>Vēlamais bruģa veids un apmaļu garums.</li>
        </ul>
        <h2>Aptuvenās cenas Ādažos</h2>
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
