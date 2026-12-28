import Link from "next/link";
import { RegionPage } from "@/components/RegionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Pierīgā — Ādaži, Ķekava, Babīte, Salaspils, Sigulda",
  description:
    "Bruģēšana Pierīgā: Ādaži, Ķekava, Babīte, Salaspils un Sigulda. Dažāda grunts, piebrauktuves un aptuvenas cenas bez PVN.",
  path: "/pieriga",
});

export default function PierigaPage() {
  return (
    <RegionPage
      path="/pieriga"
      name="Pierīga"
      h1="Bruģēšana Pierīgā"
      lead="Pierīga nav viens grunts tips. Ādažos un Babītē biežāk jārēķinās ar mitrumu, Ķekavā un Salaspilī — ar piebrauktuvēm un jauniem ciematiem, bet Siguldā — ar reljefu un ūdens noteci pa nogāzi."
      sections={[
        {
          title: "Ādaži, Babīte un mitrākas vietas",
          body: [
            "Ādažu un Babītes apkārtnē gruntsūdens vietām ir augsts, un pavasarī pagalmi ilgi paliek mitri. Šeit, līdzīgi kā Mārupē, jāizvērtē ģeotekstils, biezāks šķembu spilvens un lietus ūdens novade.",
            "Ja gabals atrodas zemāk par ielu, ūdens no piebrauktuves var tecēt atpakaļ uz māju. Kritums jāplāno pirms bruģa ieklāšanas.",
          ],
        },
        {
          title: "Ķekava, Salaspils un jaunie ciemati",
          body: [
            "Ķekavā un Salaspilī daudz objektu ir jaunas privātmājas ar piebrauktuvi un nelielu pagalmu. Uzbērtā grunts mēdz būt nevienmērīga, tāpēc pamata sablīvēšana ir svarīgāka par dekoratīvo rakstu.",
            "Vieglā auto slodzei cena pieaug par 10–15 %, jo vajag 25–30 cm šķembu. Ja piebrauktuvi izmanto smagāks transports, piemaksa ir 25–35 %.",
          ],
        },
        {
          title: "Sigulda un reljefs",
          body: [
            "Siguldā un citviet ar nogāzi galvenais jautājums ir ūdens ceļš. Bez krituma un notekām lietus izskalo šuves un pamatu. Stāvākās vietās apmales un pakāpieni jāparedz tāmē jau sākumā.",
          ],
        },
      ]}
      faq={[
        {
          q: "Vai Pierīgā cenas atšķiras no Rīgas?",
          a: "Bāzes tirgus cenas ir līdzīgas. Atšķirību rada grunts, piekļuve un ūdens novade konkrētajā ciematā, nevis pats novada nosaukums.",
        },
        {
          q: "Kurus Pierīgas novadus aptver šī lapa?",
          a: "Šajā lapā aprakstīti tipiski Pierīgas objekti Ādažos, Ķekavā, Babītē, Salaspilī un Siguldā. Kalkulatorā izvēlieties reģionu Pierīga un pieprasiet tāmes.",
        },
      ]}
      extra={
        <>
          <h2>Atsevišķas lapas Pierīgas un citu novadu pilsētām</h2>
          <ul>
            <li><Link href="/adazi">Bruģēšana Ādažos</Link></li>
            <li><Link href="/kekava">Bruģēšana Ķekavā</Link></li>
            <li><Link href="/salaspils">Bruģēšana Salaspilī</Link></li>
            <li><Link href="/sigulda">Bruģēšana Siguldā</Link></li>
            <li><Link href="/ogre">Bruģēšana Ogrē</Link></li>
            <li><Link href="/valmiera">Bruģēšana Valmierā</Link></li>
            <li><Link href="/cesis">Bruģēšana Cēsīs</Link></li>
          </ul>
        </>
      }
    />
  );
}
