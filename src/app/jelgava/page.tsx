import { RegionPage } from "@/components/RegionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Jelgavā — cenas un kalkulators 2026",
  description:
    "Bruģēšanas cenas Jelgavā, Ozolniekos un Jelgavas novadā 2026. gadā. Mālaina grunts, augsts gruntsūdens, drenāža un bezmaksas tāmes pieprasījums.",
  path: "/jelgava",
});

export default function JelgavaPage() {
  return (
    <RegionPage
      path="/jelgava"
      name="Jelgava"
      h1="Bruģēšana Jelgavā un Jelgavas novadā"
      lead="Jelgavā, Ozolniekos un Lielupes apkārtnē reljefs ir līdzens, bet grunts bieži ir mālaina ar augstu gruntsūdeni. Pareizi izbūvēts šķembu pamats un kritumi šeit nosaka, vai bruģis kalpos gadu desmitiem."
      sections={[
        {
          title: "Grunts īpatnības Jelgavā un Ozolniekos",
          body: [
            "Zemgales līdzenumā virsējais slānis nereti ir smags māls vai mālsmilts, kas pēc lietavām un pavasara atkušņa lēni uzsūc ūdeni. Ja bruģi ieklāj uz pārāk plāna šķembu slāņa bez ģeotekstila, jau pēc pirmās ziemas parādās rises un iesēdumi.",
            "Privātmāju iebrauktuvēm Jelgavā un Ozolniekos parasti izvēlas 25–30 cm sablīvētu šķembu pamatni un atdalīšanas ģeotekstilu, lai smilts un māls nesajauktos ar šķembām.",
          ],
        },
        {
          title: "Lietus ūdens novade līdzenā pagalmā",
          body: [
            "Līdzenos Jelgavas pagalmos dabiskā krituma bieži nepietiek, tāpēc bruģēšanas projektā iepriekš jāplāno ūdens novadīšana — līnijas teknes pie vārtiem, savācējakas vai infiltrācijas kasetes.",
            "Kalkulatorā variet atzīmēt lietus ūdens novadi (aptuveni 350–900 € bez PVN) un sarežģītu grunti (+6–12 €/m²), lai uzreiz redzētu reālistisku budžetu.",
          ],
        },
        {
          title: "Biežākie bruģēšanas darbi Jelgavā",
          body: [
            "Visbiežāk tiek bruģēti privātmāju pagalmi, iebrauktuves garāžām, gājēju celiņi un terases, kā arī noliktavu un komercobjektu laukumi. Piegādes attālumi no Rīgas un Zemgales karjeriem ļauj saglabāt konkurētspējīgas materiālu cenas.",
          ],
        },
      ]}
      faq={[
        {
          q: "Cik maksā bruģēšana Jelgavā 2026. gadā?",
          a: "Pilna bruģēšana ar materiāliem un pamatnes sagatavošanu Jelgavā parasti maksā 55–85 €/m² bez PVN. Ja vajadzīga pastiprināta drenāža vai mālainas grunts nomaiņa, tāme var būt nedaudz augstāka.",
        },
        {
          q: "Vai Jelgavas novadā un Ozolniekos bruģētāji izbrauc apskatei bez maksas?",
          a: "Lielākā daļa Jelgavas un Pierīgas meistaru objektu apskati un precīzas tāmes sagatavošanu veic bez maksas pēc sākotnējā pieprasījuma saņemšanas.",
        },
        {
          q: "Kādu bruģa biezumu izvēlēties privātmājas iebrauktuvei Jelgavā?",
          a: "Vieglajam auto parasti pietiek ar 60 mm betona bruģi uz kvalitatīvas 25–30 cm šķembu pamatnes. Ja pagalmā regulāri iebrauks smagais transports vai malkas piegāde, drošāk izvēlēties 80 mm bruģi.",
        },
      ]}
    />
  );
}
