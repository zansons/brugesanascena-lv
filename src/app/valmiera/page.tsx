import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Valmierā — cenas, grunts un materiālu piegāde",
  description: "Bruģēšana Valmierā un Valmieras novadā: morēnas māls un smilts, šķembu un bruģa piegāde, vecāku pagalmu atjaunošana un aptuvenas 2026. gada cenas bez PVN.",
  path: "/valmiera",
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
      "q": "Cik maksā bruģēšana Valmierā?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Valmierā tāmi var ietekmēt mālaina grunts, materiālu piegāde un vecā seguma demontāža."
    },
    {
      "q": "Vai Valmierā var atrast vietējos bruģētājus?",
      "a": "Jā, Vidzemē strādā vietējas bruģēšanas brigādes. Tāmes pieprasījumā norādiet Valmieru, lai pieprasījumu varētu nodot bruģētājiem, kas strādā šajā reģionā."
    },
    {
      "q": "Vai mālainā gruntī Valmierā vajag ģeotekstilu?",
      "a": "Bieži jā. Ģeotekstils atdala šķembas no māla un palīdz saglabāt pamatnes nestspēju."
    }
  ];

const RELATED = [
    {
      "href": "/cesis",
      "label": "Bruģēšana Cēsīs"
    },
    {
      "href": "/sigulda",
      "label": "Bruģēšana Siguldā"
    },
    {
      "href": "/veca-bruga-demontaza-un-atjaunosana",
      "label": "Vecā bruģa demontāža un atjaunošana"
    },
    {
      "href": "/bruga-ieklasanas-darba-cena",
      "label": "Bruģa ieklāšanas darba cena"
    },
    {
      "href": "/bruga-veidi",
      "label": "Bruģa veidi"
    },
    {
      "href": "/cenas",
      "label": "Bruģēšanas cenas 2026"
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
      path="/valmiera"
      kicker="Valmiera"
      title="Bruģēšana Valmierā un Valmieras novadā"
      lead="Valmierā un tās apkārtnē grunts bieži ir morēnas māls vai mālsmilts, bet Gaujas tuvumā sastopamas arī smilšainākas vietas. Tāmi šeit ietekmē grunts, objekta lielums un materiālu piegāde."
      description="Bruģēšana Valmierā un Valmieras novadā: morēnas māls un smilts, šķembu un bruģa piegāde, vecāku pagalmu atjaunošana un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Valmiera"
      area="Valmiera"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Valmiera"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Morēnas grunts</h2>
        <p>Vidzemē, tostarp Valmieras apkārtnē, plaši izplatīta morēnas grunts — mālsmilts vai smilšmāls ar grants un akmeņu piejaukumu. Mālaina grunts slikti laiž cauri ūdeni, tāpēc pamatnē var uzkrāties mitrums.</p>
        <p>Šādā gruntī šķembu slāni atdala no grunts ar ģeotekstilu un paredz kritumu, lai ūdens aiztecētu no pagalma.</p>
        <h2>Materiālu piegāde Vidzemē</h2>
        <p>Valmiera atrodas aptuveni 110 km no Rīgas, tāpēc šķembas parasti piegādā no vietējiem Vidzemes karjeriem. Bruģi piegādā no ražotāju noliktavām, un transporta izmaksas ir atkarīgas no attāluma un apjoma.</p>
        <p>Maziem objektiem piegāde un meistaru izbraukums veido fiksētas izmaksas, tāpēc cena par kvadrātmetru var būt augstāka nekā lielam pagalmam.</p>
        <h2>Vecāku pagalmu atjaunošana</h2>
        <p>Valmierā un tās apkārtnē bieži jāatjauno vecāku privātmāju pagalmi, kuros bruģis ir iesēdies vai apmales ir izkustējušās. Vecā bruģa demontāža aptuveni maksā 6–14 €/m².</p>
        <p>Ja bruģakmeņi ir veseli, tos var ieklāt no jauna uz izlīdzinātas vai pārbūvētas pamatnes.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Vai grunts ir mālaina un vai pagalms pēc lietus paliek slapjš.</li>
          <li>Platība un slodze.</li>
          <li>Vai jādemontē vai jāatjauno vecais segums.</li>
          <li>Vēlamais bruģa veids.</li>
        </ul>
        <h2>Aptuvenās cenas Valmierā</h2>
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
