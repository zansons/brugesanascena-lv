import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Ogrē — cenas, reljefs un materiālu piegāde",
  description: "Bruģēšana Ogrē, Ogresgalā un Ikšķilē: jaukta grunts, reljefs, šķembu un bruģa piegāde un aptuvenas 2026. gada cenas bez PVN.",
  path: "/ogre",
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
      "q": "Cik maksā bruģēšana Ogrē?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Ogrē tāmi var ietekmēt reljefs, mālaina grunts, objekta lielums un materiālu piegāde."
    },
    {
      "q": "Kā bruģēt slīpu pagalmu Ogrē?",
      "a": "Jāizveido kritums, kas novada ūdeni prom no mājas, un jāparedz notekas vietās, kur ūdens sakrājas. Stāvākās vietās izmanto pakāpienus un stingrākas apmales."
    },
    {
      "q": "Vai Ogrē bruģēšana ir dārgāka nekā Rīgā?",
      "a": "Būtiskas atšķirības parasti nav. Cenu vairāk nosaka platība, grunts, slodze un piekļuve, nevis pilsēta."
    }
  ];

const RELATED = [
    {
      "href": "/salaspils",
      "label": "Bruģēšana Salaspilī"
    },
    {
      "href": "/sigulda",
      "label": "Bruģēšana Siguldā"
    },
    {
      "href": "/kekava",
      "label": "Bruģēšana Ķekavā"
    },
    {
      "href": "/pieriga",
      "label": "Bruģēšana Pierīgā"
    },
    {
      "href": "/veca-bruga-demontaza-un-atjaunosana",
      "label": "Vecā bruģa demontāža un atjaunošana"
    },
    {
      "href": "/brugesanas-darbu-izcenojumi",
      "label": "Bruģēšanas darbu izcenojumi"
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
      path="/ogre"
      kicker="Ogre"
      title="Bruģēšana Ogrē, Ogresgalā un Ikšķilē"
      lead="Ogres novadā pagalmi atrodas gan līdzenās vietās pie Daugavas, gan paugurainākos zemesgabalos. Bruģēšanas tāmi šeit ietekmē grunts, reljefs un materiālu piegādes attālums."
      description="Bruģēšana Ogrē, Ogresgalā un Ikšķilē: jaukta grunts, reljefs, šķembu un bruģa piegāde un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Ogre"
      area="Ogre"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Ogre"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Grunts un reljefs</h2>
        <p>Ogres un Ikšķiles apkārtnē sastopama gan smilšaina, gan mālaināka grunts. Smilšainās vietās ūdens aiztek ātrāk, bet mālainā gruntī jāparedz ģeotekstils un ūdens novade.</p>
        <p>Slīpā zemesgabalā ūdens plūst lejup pa bruģi. Ja kritums nav pareizi izveidots, ūdens var tecēt uz māju vai izskalot šuvju smiltis. Stāvākās vietās vajag notekas un pakāpienus.</p>
        <h2>Materiālu piegāde</h2>
        <p>Ogre atrodas aptuveni 35 km no Rīgas, tāpēc šķembas un bruģi var piegādāt gan no Rīgas un Pierīgas, gan no vietējiem karjeriem. Nelieliem objektiem piegādes izmaksas uz kvadrātmetru ir lielākas.</p>
        <p>Maziem objektiem līdz 50 m² tehnikas piegāde un meistaru izbraukums veido fiksētas izmaksas, tāpēc cena par kvadrātmetru bieži ir par 15–25 % augstāka.</p>
        <h2>Tipiski objekti Ogrē</h2>
        <p>Bieži tie ir privātmāju pagalmi, piebrauktuves un celiņi, kā arī vecāku māju pagalmi, kuros jānomaina nolietots segums. Vecā seguma demontāža aptuveni maksā 6–14 €/m².</p>
        <p>Ja pagalms ir slīps, tāmē jāiekļauj arī pakāpieni, atbalsta apmales vai teknes, ja tie ir nepieciešami.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Vai zemesgabals ir slīps.</li>
          <li>Platība un slodze.</li>
          <li>Vai jādemontē vecais segums.</li>
          <li>Vai piekļuve objektam ir ērta tehnikai un piegādes transportam.</li>
        </ul>
        <h2>Aptuvenās cenas Ogrē</h2>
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
