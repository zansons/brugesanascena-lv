import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Siguldā — nogāzes, ūdens notece un cenas",
  description: "Bruģēšana Siguldā un Gaujas senlejas tuvumā: nogāzes, mālaina grunts, ūdens notece, pakāpieni un aptuvenas 2026. gada cenas bez PVN.",
  path: "/sigulda",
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
      "q": "Cik maksā bruģēšana Siguldā?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Siguldā tāmi bieži palielina nogāze, ūdens novade, pakāpieni un pastiprinātas apmales."
    },
    {
      "q": "Kā novērst šuvju izskalošanu nogāzē?",
      "a": "Jāizveido kritums un jāierīko šķērslīnijas teknes, kas pārtver ūdeni, pirms tas uzņem ātrumu. Šuves aizpilda ar piemērotu smilti un pēc vajadzības papildina."
    },
    {
      "q": "Vai slīpā piebrauktuvē vajag ceļa apmales?",
      "a": "Bieži jā, jo nogāzē apmalēm jānotur bruģis un jāuzņem lielāka slodze. Galīgo risinājumu nosaka bruģētājs pēc objekta apskates."
    }
  ];

const RELATED = [
    {
      "href": "/cesis",
      "label": "Bruģēšana Cēsīs"
    },
    {
      "href": "/adazi",
      "label": "Bruģēšana Ādažos"
    },
    {
      "href": "/ogre",
      "label": "Bruģēšana Ogrē"
    },
    {
      "href": "/pieriga",
      "label": "Bruģēšana Pierīgā"
    },
    {
      "href": "/apmalu-uzstadisanas-cena",
      "label": "Apmaļu uzstādīšanas cena"
    },
    {
      "href": "/pamata-sagatavosana",
      "label": "Pamata sagatavošana"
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
      path="/sigulda"
      kicker="Sigulda"
      title="Bruģēšana Siguldā un Gaujas senlejas tuvumā"
      lead="Siguldā daudzi zemesgabali ir pauguraini vai atrodas nogāzē. Bruģēšanā šeit galvenais jautājums ir ūdens ceļš: bez pareiza krituma un notekām lietus izskalo šuves un pamatni."
      description="Bruģēšana Siguldā un Gaujas senlejas tuvumā: nogāzes, mālaina grunts, ūdens notece, pakāpieni un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Sigulda"
      area="Sigulda"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Sigulda"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Nogāzes un mālaina grunts</h2>
        <p>Siguldas apkārtnē sastopama gan mālaina un mālsmilts grunts, gan smilšainākas vietas. Māls slikti laiž cauri ūdeni, tāpēc nogāzē ūdens plūst pa virsmu un var izskalot bruģa šuves.</p>
        <p>Slīpā piebrauktuvē ziemā ir svarīga arī saķere. Tāpēc jāizvēlas piemērots kritums un segums, kas nav pārāk slidens.</p>
        <h2>Ūdens novade un pakāpieni</h2>
        <p>Nogāzē ūdens jānovirza tā, lai tas netecētu uz māju un nesakrātos pie ēkas pamatiem. Tam izmanto šķērslīnijas teknes, trapus un pareizu kritumu.</p>
        <p>Lietus ūdens līnijas teknes vai trapa izbūve aptuveni maksā 45–110 € par gabalu vai metru. Stāvākās vietās apmales un pakāpieni jāparedz tāmē jau sākumā.</p>
        <h2>Apmales nogāzē</h2>
        <p>Nogāzē apmales notur bruģi un neļauj tam slīdēt lejup. Tām jābūt stingri iebetonētām, īpaši piebrauktuvēs, kur bruģi papildus noslogo automašīnas.</p>
        <p>Ietves apmaļu uzstādīšana maksā aptuveni 14–22 €/m, ceļa apmaļu — 22–34 €/m bez PVN.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Zemesgabala slīpums un augstuma starpība.</li>
          <li>Vai ūdens pēc lietus tek uz māju vai garāžu.</li>
          <li>Vai vajag pakāpienus vai teknes.</li>
          <li>Platība un slodze.</li>
        </ul>
        <h2>Aptuvenās cenas Siguldā</h2>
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
