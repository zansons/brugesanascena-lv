import Link from "next/link";
import { PriceRows, SeoPage } from "@/components/SeoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģa ieklāšanas darba cena — bez materiāla un ar materiālu",
  description:
    "Bruģa ieklāšanas darba cena 2026. gadā: tikai darbs bez materiāliem, ieklāšana uz gatavas pamatnes un pilna bruģēšana ar materiāliem. Salīdzinājums un cenas bez PVN.",
  path: "/bruga-ieklasanas-darba-cena",
});

const ROWS = [
  { item: "Betona bruģa ieklāšana uz gatavas pamatnes (tikai darbs)", unit: "€/m²", price: "18–28 €" },
  { item: "Bruģēšanas darbs bez materiāliem (rakšana, pamatne, ieklāšana)", unit: "€/m²", price: "25–40 €" },
  { item: "Klinkera vai granīta bruģa ieklāšana (darbs)", unit: "€/m²", price: "26–42 €" },
  { item: "Betona bruģis 60 mm (materiāls ar piegādi)", unit: "€/m²", price: "13–20 €" },
  { item: "Pilna bruģēšana “līdz atslēgai” (darbs + materiāli)", unit: "€/m²", price: "55–85 €" },
  { item: "Grunts izrakšana un izvešana", unit: "€/m²", price: "8–16 €" },
  { item: "Šķembu pamatnes izbūve un blietēšana (20–30 cm)", unit: "€/m²", price: "14–24 €" },
];

const EXAMPLES = [
  { item: "50 m²: ieklāšana uz gatavas pamatnes", unit: "€/obj.", price: "900–1 400 €" },
  { item: "50 m²: darbs bez materiāliem, ar pamatnes izbūvi", unit: "€/obj.", price: "1 250–2 000 €" },
  { item: "100 m²: ieklāšana uz gatavas pamatnes", unit: "€/obj.", price: "1 800–2 800 €" },
  { item: "100 m²: darbs bez materiāliem, ar pamatnes izbūvi", unit: "€/obj.", price: "2 500–4 000 €" },
  { item: "100 m²: pilna bruģēšana ar materiāliem", unit: "€/obj.", price: "5 500–8 500 €" },
];

const FAQ = [
  {
    q: "Cik maksā tikai bruģa ieklāšanas darbs bez materiāliem?",
    a: "2026. gadā Latvijā tikai darbs, kas ietver rakšanu, pamatnes sagatavošanu un betona bruģa ieklāšanu, parasti maksā 25–40 €/m² bez PVN. Ja pamatne jau ir gatava, ieklāšana maksā aptuveni 18–28 €/m².",
  },
  {
    q: "Cik maksā bruģēšana ar materiālu?",
    a: "Pilna bruģēšana ar materiāliem, pamatni un ieklāšanu parasti maksā 55–85 €/m² bez PVN. Cena ir atkarīga no bruģa veida, slodzes, apmalēm un grunts.",
  },
  {
    q: "Vai izdevīgāk ir pirkt materiālus pašam?",
    a: "Dažkārt jā, ja varat iegādāties materiālus lētāk un organizēt piegādi. Taču tad pašam jāuzņemas atbildība par materiālu daudzumu, piegādes laiku un kvalitāti. Salīdziniet kopējās izmaksas, nevis tikai darba cenu.",
  },
  {
    q: "Vai mazam objektam darba cena par m² ir augstāka?",
    a: "Jā. Tehnikas piegāde un meistaru izbraukums veido fiksētas izmaksas, tāpēc nelielos objektos izcenojums uz kvadrātmetru bieži ir par 15–25 % augstāks.",
  },
];

const RELATED = [
  { href: "/brugesanas-darbu-izcenojumi", label: "Bruģēšanas darbu izcenojumi" },
  { href: "/cenas", label: "Bruģēšanas cenas 2026" },
  { href: "/apmalu-uzstadisanas-cena", label: "Apmaļu uzstādīšanas cena" },
  { href: "/veca-bruga-demontaza-un-atjaunosana", label: "Vecā bruģa demontāža un atjaunošana" },
  { href: "/pamata-sagatavosana", label: "Pamata sagatavošana" },
  { href: "/bruga-veidi", label: "Bruģa veidi" },
  { href: "/kalkulators", label: "Bruģēšanas kalkulators" },
  { href: "/kontakti", label: "Pieprasīt tāmes" },
];

export default function Page() {
  return (
    <SeoPage
      path="/bruga-ieklasanas-darba-cena"
      kicker="Darba cena 2026"
      title="Bruģa ieklāšanas darba cena bez materiāla un ar materiālu"
      lead="Bruģētāju piedāvājumos darba cena var būt norādīta dažādi: tikai ieklāšana, darbs ar pamatnes izbūvi vai pilna bruģēšana ar materiāliem. Zemāk skaidrojam atšķirības un aptuvenās cenas."
      description="Bruģa ieklāšanas darba cena bez materiāla un ar materiālu Latvijā."
      breadcrumb="Bruģa ieklāšanas darba cena"
      faq={FAQ}
      related={RELATED}
    >
      <h2>Trīs veidi, kā norāda bruģēšanas cenu</h2>
      <ul>
        <li>
          <strong>Ieklāšana uz gatavas pamatnes.</strong> Pamatne jau ir izbūvēta un sablīvēta, un
          bruģētājs tikai ieklāj bruģi, izlīdzina to un aizpilda šuves.
        </li>
        <li>
          <strong>Darbs bez materiāliem.</strong> Bruģētājs izrok grunti, izbūvē pamatni un ieklāj
          bruģi, bet materiālus — šķembas, smiltis un bruģi — pērk pasūtītājs.
        </li>
        <li>
          <strong>Pilna bruģēšana ar materiāliem.</strong> Cenā ietilpst gan darbs, gan materiāli un
          to piegāde.
        </li>
      </ul>

      <h2>Aptuvenās cenas 2026. gadā</h2>
      <PriceRows rows={ROWS} />

      <h2>Piemēri dažādām platībām</h2>
      <p>
        Piemēri aprēķināti, reizinot platību ar cenu par kvadrātmetru. Tie neietver apmales, lietus
        ūdens novadi un vecā seguma demontāžu.
      </p>
      <PriceRows rows={EXAMPLES} first="Piemērs" />

      <h2>Kas ietilpst ieklāšanas darbā</h2>
      <ul>
        <li>Izlīdzinošās smilts vai sīkšķembu kārtas izveide uz pamatnes.</li>
        <li>Bruģa ieklāšana pēc izvēlētā raksta.</li>
        <li>Bruģa piegriešana pie malām un apmalēm.</li>
        <li>Bruģa noblietēšana ar vibroplātni.</li>
        <li>Šuvju aizpildīšana ar smiltīm.</li>
      </ul>
      <p>
        Ja pamatne vēl nav gatava, darbā ietilpst arī grunts rakšana, ģeotekstila ieklāšana un šķembu
        pamatnes izbūve. Vairāk par to lasiet lapā{" "}
        <Link href="/pamata-sagatavosana">pamata sagatavošana</Link>.
      </p>

      <h2>Kas maina darba cenu</h2>
      <ul>
        <li>
          <strong>Bruģa veids:</strong> klinkera vai granīta bruģa ieklāšana ir darbietilpīgāka nekā
          betona bruģa ieklāšana.
        </li>
        <li>
          <strong>Raksts un piegriešana:</strong> sarežģīts raksts un daudz liektu malu palielina
          darba laiku.
        </li>
        <li>
          <strong>Platība:</strong> maziem objektiem cena par kvadrātmetru parasti ir augstāka.
        </li>
        <li>
          <strong>Piekļuve:</strong> ja tehnika nevar piebraukt, materiāli jāpieved ar rokām.
        </li>
        <li>
          <strong>Slodze:</strong> piebrauktuvei vajag biezāku un stingrāku pamatni.
        </li>
      </ul>

      <h2>Kā salīdzināt bruģētāju piedāvājumus</h2>
      <p>
        Pārbaudiet, vai piedāvājumā norādīts, vai cenā ietilpst pamatnes izbūve, materiāli, apmales un
        šuvju aizpildīšana. Divi piedāvājumi ar atšķirīgu darba apjomu nav tieši salīdzināmi. Detalizētu
        pozīciju sarakstu atradīsiet lapā{" "}
        <Link href="/brugesanas-darbu-izcenojumi">bruģēšanas darbu izcenojumi</Link>.
      </p>
      <p>
        Savu pagalmu varat aprēķināt <Link href="/kalkulators">bruģēšanas kalkulatorā</Link> un pēc tam
        nosūtīt <Link href="/kontakti">tāmes pieprasījumu</Link>, lai salīdzinātu bruģētāju
        piedāvājumus.
      </p>
    </SeoPage>
  );
}
