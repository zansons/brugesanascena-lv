import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Salaspilī — cenas, grunts un piebrauktuves",
  description: "Bruģēšana Salaspilī un Saulkalnē: smilts un grants grunts, uzbērta zeme jaunajos ciematos, piebrauktuves un aptuvenas 2026. gada cenas bez PVN.",
  path: "/salaspils",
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
      "q": "Cik maksā bruģēšana Salaspilī?",
      "a": "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana ar materiāliem aptuveni 55–85 €/m² bez PVN. Salaspilī tāmi var ietekmēt uzbērtas grunts sablīvēšana, mitrums un vecā seguma demontāža."
    },
    {
      "q": "Kāpēc bruģis iesēžas virs komunikāciju tranšejām?",
      "a": "Tranšejas pēc komunikāciju ierīkošanas bieži aizber, kārtīgi nesablīvējot. Ar laiku grunts sēžas, un bruģis virs tās iegrimst. Tāpēc uzbērums jāsablīvē pa kārtām."
    },
    {
      "q": "Vai veco bruģi Salaspilī var ieklāt no jauna?",
      "a": "Jā, ja bruģakmeņi nav saplaisājuši. Veco bruģi noņem, izlīdzina vai pārbūvē pamatni un ieklāj no jauna. Tas var būt lētāk nekā pirkt jaunu materiālu."
    }
  ];

const RELATED = [
    {
      "href": "/pieriga",
      "label": "Bruģēšana Pierīgā"
    },
    {
      "href": "/ogre",
      "label": "Bruģēšana Ogrē"
    },
    {
      "href": "/kekava",
      "label": "Bruģēšana Ķekavā"
    },
    {
      "href": "/riga",
      "label": "Bruģēšana Rīgā"
    },
    {
      "href": "/veca-bruga-demontaza-un-atjaunosana",
      "label": "Vecā bruģa demontāža un atjaunošana"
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
      path="/salaspils"
      kicker="Salaspils"
      title="Bruģēšana Salaspilī un Saulkalnē"
      lead="Salaspilī grunts var mainīties no smilts līdz grants un blīvākiem slāņiem, bet jaunajos ciematos tā bieži ir uzbērta. Bruģēšanas kvalitāti šeit visvairāk ietekmē pamatnes sablīvēšana."
      description="Bruģēšana Salaspilī un Saulkalnē: smilts un grants grunts, uzbērta zeme jaunajos ciematos, piebrauktuves un aptuvenas 2026. gada cenas bez PVN."
      breadcrumb="Salaspils"
      area="Salaspils"
      faq={FAQ}
      faqTitle="Biežākie jautājumi — Salaspils"
      related={RELATED}
      relatedTitle="Noderīgas saites"
    >
        <h2>Smilts, grants un uzbērta grunts</h2>
        <p>Salaspilī un tās apkārtnē sastopamas smilšainas un grantainas nogulas, kas parasti labi laiž cauri ūdeni. Vietām sekli atrodas blīvāki slāņi, kas rakšanu var padarīt grūtāku.</p>
        <p>Jaunajos ciematos grunts bieži ir uzbērta pēc mājas būvniecības un komunikāciju ierīkošanas. Ja uzbērums nav sablīvēts pa kārtām, pēc pirmās ziemas bruģis var iesēsties virs tranšejām.</p>
        <h2>Daugavas tuvums un mitrums</h2>
        <p>Tuvāk Daugavai un zemākās vietās gruntsūdens var būt augstāks. Tur jāparedz kritums un, ja ūdens neaiztek, lietus ūdens novade.</p>
        <p>Lietus ūdens no jumta notekcaurulēm nedrīkst tecēt tieši uz bruģi. To novada ar teknēm vai caurulēm, lai neizskalotu šuvju smiltis.</p>
        <h2>Piebrauktuves un pagalmi</h2>
        <p>Salaspilī bieži bruģē privātmāju piebrauktuves un pagalmus. Vieglā auto slodzei cena pieaug par 10–15 %, bet smagā transporta slodzei — par 25–35 %.</p>
        <p>Ja objektā jau ir vecs segums, tā demontāža aptuveni maksā 6–14 €/m². Veco bruģi bieži var izmantot atkārtoti, ja tas nav bojāts.</p>
        <h2>Ko norādīt tāmes pieprasījumā</h2>
        <ul>
          <li>Vai grunts ir uzbērta pēc būvdarbiem.</li>
          <li>Vai ir redzamas iesēduma vietas virs komunikāciju tranšejām.</li>
          <li>Platība un slodze: gājēji, vieglais auto vai smagais transports.</li>
          <li>Vai jādemontē vecais segums.</li>
        </ul>
        <h2>Aptuvenās cenas Salaspilī</h2>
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
