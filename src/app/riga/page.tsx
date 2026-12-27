import { RegionPage } from "@/components/RegionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Rīgā — pagalmi, stāvlaukumi un komercobjekti",
  description:
    "Bruģēšana Rīgā: pagalmi, stāvlaukumi un komercobjekti. Ierobežota piekļuve, slodze un aptuvenas cenas bez PVN. Aprēķiniet aptuveno cenu un pieprasiet tāmes.",
  path: "/riga",
});

export default function RigaPage() {
  return (
    <RegionPage
      path="/riga"
      name="Rīga"
      h1="Bruģēšana Rīgā"
      lead="Rīgā bruģēšana visbiežāk nozīmē pagalmus, stāvlaukumus un komercobjektus ar ierobežotu piekļuvi. Cenu ietekmē slodze, vecā seguma demontāža un tas, vai tehnika var piebraukt pie darba vietas."
      sections={[
        {
          title: "Pagalmi un iekškvartāli",
          body: [
            "Daudzos Rīgas pagalmos piekļuve ir šaura, un materiālus nevar pievest ar lielu kravas auto. Tas pagarina darbu un var pacelt tāmi, pat ja platība ir neliela.",
            "Vecajos pagalmos zem asfalta vai betona bieži ir nezināms pamats. Pirms jaunā bruģa jāparedz demontāža un izvešana: aptuveni +10–18 €/m² bez PVN.",
          ],
        },
        {
          title: "Stāvlaukumi un slodze",
          body: [
            "Vieglā auto stāvlaukumam pamats ir 25–30 cm šķembu, un cena pieaug par 10–15 %. Ja laukumu izmanto piegādes vai smagais transports, vajag pastiprinātu pamatu un piemaksu 25–35 %.",
            "Stāvlaukumā ūdens nedrīkst krāties pie ieejām. Notekas un trapus ir vērts iekļaut jau pirmajā tāmē.",
          ],
        },
        {
          title: "Komercobjekti",
          body: [
            "Veikalu, biroju un noliktavu teritorijās svarīga ir slodze, ūdens novade un darbu veikšana tā, lai objekts paliktu pieejams. Šādiem objektiem kalkulators dod tikai aptuvenās izmaksas — precīzai tāmei vajadzīga objekta apskate.",
          ],
        },
      ]}
      faq={[
        {
          q: "Cik maksā pagalma bruģēšana Rīgā?",
          a: "Pilna bruģēšana aptuveni maksā 55–85 €/m² bez PVN. Rīgā tāmi bieži ietekmē demontāža, šaura piekļuve un stāvlaukuma slodze.",
        },
        {
          q: "Vai var bruģēt nelielu Rīgas pagalmu?",
          a: "Jā. Kalkulatorā platību var norādīt no 20 m². Nelielā platībā cena par kvadrātmetru var būt tuvāk augstākajām cenām, jo sagatavošanas darbi paliek līdzīgi.",
        },
      ]}
    />
  );
}
