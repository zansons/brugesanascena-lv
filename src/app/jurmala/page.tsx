import { RegionPage } from "@/components/RegionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Jūrmalā — smilšaina grunts un koku aizsardzība",
  description:
    "Bruģēšana Jūrmalā: smilšaina piejūras grunts, priežu saknes, koku aizsardzība un apbūves prasības. Aprēķiniet aptuveno cenu un pieprasiet tāmes.",
  path: "/jurmala",
});

export default function JurmalaPage() {
  return (
    <RegionPage
      path="/jurmala"
      name="Jūrmala"
      h1="Bruģēšana Jūrmalā"
      lead="Jūrmalā bruģēšanu nosaka smilšaina piejūras grunts, priežu saknes un stingrākas prasības kokiem un apbūvei. Segums šeit jāplāno kopā ar ūdens iesūkšanos un koku sakņu aizsardzību."
      sections={[
        {
          title: "Smilšaina piejūras grunts",
          body: [
            "Jūrmalas smilts labi laiž cauri ūdeni, bet slikti tur formu, ja pamats nav norobežots un sablīvēts. Šķembu kārta var iesēsties, ja smilts zem tās nav nostiprināta un apmales nav iebetonētas.",
            "Piejūras mitrums un sāls paātrina virsmas nolietošanos. Tāpēc materiāla kvalitāte un šuvju aizpildījums Jūrmalā ir svarīgāki nekā sausākā iekšzemē.",
          ],
        },
        {
          title: "Priežu saknes un koku aizsardzība",
          body: [
            "Daudzos Jūrmalas gabalos pagalms atrodas starp priedēm. Saknes nedrīkst pārcirst bez izvērtējuma, un smaga tehnika nedrīkst sablietēt augsni koka aizsardzības zonā. Dažkārt bruģa vietā labāk der eko režģis vai šaurāks celiņš.",
            "Ja saknes paceļ segumu, problēma nav atrisināma ar biezāku šķembu kārtu vien. Tāme jāgatavo pēc objekta apskates, nevis tikai pēc kvadrātmetriem.",
          ],
        },
        {
          title: "Apbūves prasības",
          body: [
            "Jūrmalā jāņem vērā vietējie apbūves noteikumi, ūdens caurlaidīgo virsmu īpatsvars un koku saglabāšana. Pirms darbu sākšanas ir vērts noskaidrot, vai pagalmam vajadzīga saskaņošana. Kalkulators rāda cenu, bet neatceļ šīs prasības.",
          ],
        },
      ]}
      faq={[
        {
          q: "Vai Jūrmalā var likt parasto betona bruģi?",
          a: "Jā, ja pamats ir sablīvēts un ūdens var aizplūst vai iesūkties. Vietās ar kokiem un prasību pēc caurlaidīgas virsmas bieži piemērotāks ir eko režģis.",
        },
        {
          q: "Kāpēc Jūrmalā tāme var būt augstāka?",
          a: "Bāzes cena ir līdzīga, bet sakņu aizsardzība, šaura piekļuve, smilts nostiprināšana un caurlaidīgs segums var palielināt darbu apjomu.",
        },
      ]}
    />
  );
}
