import { RegionPage } from "@/components/RegionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Liepājā un Kurzemē — mitrums, sāls un drenāža",
  description:
    "Bruģēšana Liepājā un Kurzemē: piejūras mitrums, sāls un sala cikli, drenāža. Aprēķiniet aptuveno cenu un pieprasiet tāmes.",
  path: "/liepaja",
});

export default function LiepajaPage() {
  return (
    <RegionPage
      path="/liepaja"
      name="Liepāja"
      h1="Bruģēšana Liepājā un Kurzemē"
      lead="Liepājā un Kurzemē bruģi pārbauda piejūras mitrums, sāls un bieži sala cikli. Segums kalpo, ja pamats ir sauss, ūdens ir novadīts un materiāls iztur atkārtotu sasalšanu."
      sections={[
        {
          title: "Piejūras mitrums un sāls",
          body: [
            "Liepājas gaiss un nokrišņi ir mitrāki nekā iekšzemē. Sāls no jūras un ziemas kaisīšanas bojā vājākas betona virsmas un izskalo šuves. Tāpēc šeit īpaši svarīga ir materiāla kvalitāte un šuvju kopšana pirmajā gadā.",
            "Ja pagalms ziemā tiek kaisīts, to ir vērts pateikt bruģētājam jau tāmes pieprasījumā. Dažiem segumiem sāls ir mazāk piemērots nekā citiem.",
          ],
        },
        {
          title: "Sala cikli un drenāža",
          body: [
            "Kurzemē bieži mijas atkusnis un sals. Ūdens, kas paliek pamatā, sasalst un paceļ bruģi. Tāpēc kritums, notekas un sausa šķembu kārta Liepājā ir tikpat svarīgi kā pats akmens.",
            "Zemās vietās un pie vecām ēkām ūdens bieži uzkrājas pie pamatiem. Lietus ūdens novades izbūve aptuveni maksā 350–900 € bez PVN un bieži ir daļa no pilnas tāmes.",
          ],
        },
        {
          title: "Objekti Liepājā un apkārtnē",
          body: [
            "Tipiski darbi ir privātmāju pagalmi, piebrauktuves un nelieli stāvlaukumi. Ja objekts ir tuvu jūrai vai atklātā vietā, vējš un mitrums pagarina žūšanu pēc lietus, un darbu grafiks jāplāno uzmanīgāk.",
          ],
        },
      ]}
      faq={[
        {
          q: "Cik maksā bruģēšana Liepājā?",
          a: "Aptuvenā pilnas bruģēšanas cena ir 55–85 €/m² bez PVN. Piejūras objektos tāmi var palielināt drenāža, materiāla izvēle un piekļuve.",
        },
        {
          q: "Kāds bruģis labāk iztur Liepājas ziemu?",
          a: "Kvalitatīvs betona bruģis kalpo labi, ja pamats ir sauss. Granīts ir izturīgāks pret salu un sāli, bet ir dārgāks — piemaksa aptuveni 35–55 €/m².",
        },
      ]}
    />
  );
}
