import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Cēsīs — pauguri, vecpilsēta un cenas",
  description: "Bruģēšana Cēsīs un Cēsu novadā: paugurains reljefs, mālaina grunts, šauri pagalmi vecpilsētā un aptuvenas 2026. gada cenas bez PVN.",
  path: "/cesis",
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
      "q": "Cik maksā bruģēšana Cēsīs?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Cēsīs tāmi var palielināt slīps zemesgabals, mālaina grunts, ierobežota piekļuve un vecā seguma demontāža."
    },
    {
      "q": "Vai šaurā pagalmā Cēsīs var izmantot bruģēšanas tehniku?",
      "a": "Ne vienmēr. Ja tehnika nevar iebraukt, blietēšanai izmanto mazāku tehniku, bet materiālus pieved ar ķerru. Tas var palielināt darba izmaksas."
    },
    {
      "q": "Vai vecpilsētā drīkst mainīt pagalma segumu?",
      "a": "Tas atkarīgs no konkrētā objekta un pašvaldības prasībām. Pirms darbu sākšanas noskaidrojiet nosacījumus Cēsu novada pašvaldībā."
    }
  ];

const RELATED = [
    {
      "href": "/valmiera",
      "label": "Bruģēšana Valmierā"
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
      "href": "/apmalu-uzstadisanas-cena",
      "label": "Apmaļu uzstādīšanas cena"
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
      path="/cesis"
      kicker="Cēsis"
      title="Bruģēšana Cēsīs un Cēsu novadā"
      lead="Cēsis atrodas paugurainā Vidzemes apvidū, un vecpilsētā pagalmi bieži ir šauri. Bruģēšanā šeit jārēķinās ar reljefu, mālainu grunti un ierobežotu piekļuvi tehnikai."
      description="Bruģēšana Cēsīs un Cēsu novadā: paugurains reljefs, mālaina grunts, šauri pagalmi vecpilsētā un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Cēsis"
      area="Cēsis"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Cēsis"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Paugurains reljefs un mālaina grunts</h2>
        <p>Cēsu apkārtnē sastopama morēnas grunts — mālsmilts un smilšmāls, vietām ar grants un akmeņu piejaukumu. Slīpos zemesgabalos lietus ūdens plūst lejup, tāpēc kritums un notekas ir īpaši svarīgi.</p>
        <p>Mālainā gruntī šķembu pamatni atdala ar ģeotekstilu. Sarežģītā vai mitrā gruntī papildu darbi pievieno aptuveni 6–12 €/m².</p>
        <h2>Šauri pagalmi un piekļuve</h2>
        <p>Cēsu vecākajās ielās pagalmi var būt šauri, un tehnika ne vienmēr var piebraukt pie darba vietas. Tad daļu darbu veic ar mazāku tehniku vai ar rokām, kas palielina darba laiku.</p>
        <p>Vecpilsētā un tās aizsardzības zonā var būt prasības seguma veidam un izskatam, tāpēc pirms darbu sākšanas ir vērts noskaidrot pašvaldības nosacījumus.</p>
        <h2>Vecā seguma atjaunošana</h2>
        <p>Vecākos pagalmos bieži ir nolietots betona vai bruģa segums. Tā demontāža aptuveni maksā 6–14 €/m². Ja vecais bruģis ir vesels, to var ieklāt no jauna.</p>
        <p>Pirms atjaunošanas jāpārbauda, vai pamatne nav iesēdusies un vai apmales vēl ir stingras.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Vai zemesgabals ir slīps.</li>
          <li>Vai tehnika var piebraukt pie pagalma.</li>
          <li>Vai objekts atrodas vecpilsētā.</li>
          <li>Vai jādemontē vecais segums.</li>
        </ul>
        <h2>Aptuvenās cenas Cēsīs</h2>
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
