import { RegionPage } from "@/components/RegionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšana Mārupē un Jaunmārupē — cenas un tāmes",
  description:
    "Bruģēšana Mārupē un Jaunmārupē: augsts gruntsūdens, mālaina grunts un lietus ūdens novade. Aprēķiniet aptuveno cenu un pieprasiet tāmes.",
  path: "/marupe",
});

export default function MarupePage() {
  return (
    <RegionPage
      path="/marupe"
      name="Mārupe"
      h1="Bruģēšana Mārupē un Jaunmārupē"
      lead="Mārupē un Jaunmārupē bruģa kalpošanu visbiežāk nosaka grunts, nevis akmens krāsa. Augsts gruntsūdens un mālaina augsne prasa biezāku pamatu, ģeotekstilu un sakārtotu lietus ūdens novadi."
      sections={[
        {
          title: "Mālaina grunts un augsts gruntsūdens",
          body: [
            "Lielā daļā Mārupes un Jaunmārupes grunts ir mālaina un pavasarī ilgi paliek mitra. Māls slikti laiž cauri ūdeni, tāpēc bez drenāžas šķembu pamats stāv ūdenī. Sals šo ūdeni paceļ, un bruģis iesēžas vai izspiežas.",
            "Jaunajos ciematos grunts bieži ir uzbērta un nevienmērīgi sablīvēta. Pirms bruģēšanas ir vērts pārbaudīt, vai pamatne nav mīksta un vai lietus ūdens no jumta netek tieši uz nākamo pagalmu.",
          ],
        },
        {
          title: "Kāpēc lietus ūdens novade šeit ir izšķiroša",
          body: [
            "Mārupē pagalmam vajag kritumu prom no mājas un, ja ūdens nekur neaiztek, notekas vai trapus. Kalkulatorā šo darbu var atzīmēt kā papildu pozīciju: aptuveni 350–900 € bez PVN objektam.",
            "Sarežģītā vai mitrā gruntī ģeotekstils un papildu smilts pievieno 6–12 €/m². Tas ir lētāk nekā pēc divām ziemām pārlikt iesēdušos bruģi.",
          ],
        },
        {
          title: "Tipiski objekti Mārupē",
          body: [
            "Visbiežāk tie ir privātmāju pagalmi, piebrauktuves un gājēju celiņi. Vieglā auto slodzei pamats parasti ir 25–30 cm šķembu. Ja piebrauktuvi izmanto arī piegādes transports, kalkulatorā labāk atzīmēt smagā transporta slodzi.",
          ],
        },
      ]}
      faq={[
        {
          q: "Cik maksā bruģēšana Mārupē?",
          a: "Bāzes tirgus cena ir tāda pati kā citur Latvijā: pilna bruģēšana aptuveni 55–85 €/m² bez PVN. Mārupē tāmi bieži palielina drenāža, ģeotekstils un mitras grunts sagatavošana.",
        },
        {
          q: "Vai Mārupē vienmēr vajag drenāžu?",
          a: "Ne vienmēr, bet augsta gruntsūdens un māla dēļ ūdens novade jāizvērtē gandrīz katrā objektā. Ja pēc lietus pagalms ilgi paliek slapjš, drenāža parasti ir nepieciešama.",
        },
      ]}
    />
  );
}
