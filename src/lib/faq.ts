export type FaqItem = { q: string; a: string };

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Cik maksā bruģēšana Latvijā 2026. gadā?",
    a: "Pilna bruģēšana ar materiāliem un pamata sagatavošanu aptuveni maksā 55–85 €/m² bez PVN. Piemēram, 60 m² pagalms ar apmalēm parasti iekļaujas aptuveni 3 800–5 200 € bez PVN. Precīzu cenu nosaka slodze, seguma veids, grunts un papildu darbi.",
  },
  {
    q: "Vai BruģēšanasCena.lv ir bruģēšanas uzņēmums?",
    a: "Nē. BruģēšanasCena.lv ir neatkarīgs cenu kalkulators un bezmaksas tāmes pieprasījuma portāls. Mēs savienojam īpašniekus ar pārbaudītiem vietējiem bruģētājiem, bet paši neveicam būvdarbus.",
  },
  {
    q: "Vai kalkulatora rezultāts ir galīgā tāme?",
    a: "Nē. Kalkulators rāda aptuvenās tirgus izmaksas bez PVN, pamatojoties uz 2026. gada publiskajām cenām. Precīzu tāmi sagatavo bruģētājs pēc objekta apskates.",
  },
  {
    q: "Cik maksā tikai bruģa ieklāšana bez materiāliem?",
    a: "Tikai bruģa ieklāšanas darbs bez materiāliem Latvijā aptuveni maksā 20–35 €/m² bez PVN. Materiāli, pamata sagatavošana un apmales šajā cenā nav iekļauti.",
  },
  {
    q: "Kāpēc bruģis iesēžas pēc pirmās ziemas?",
    a: "Visbiežāk iemesls ir nepietiekams šķembu pamats, slikta sablīvēšana, trūkstošs ģeotekstils vai nenovadīts lietus ūdens. Mārupē un citviet ar augstu gruntsūdeni tas notiek īpaši bieži, ja pamats ir par plānu.",
  },
  {
    q: "Vai tāmes pieprasījums ir bezmaksas?",
    a: "Jā. Kalkulators un tāmes pieprasījums ir bez maksas. Jums nav jāuzņemas saistības slēgt līgumu — bruģētāji atsūta piedāvājumus, un jūs izvēlaties, ar ko turpināt.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Cik maksā ceļa un ietves apmales?",
    a: "Ceļa vai ietves apmales ar materiāliem un betonēšanu aptuveni maksā 14–24 € par metru bez PVN. Cena ir atkarīga no apmales veida, pamata un objekta pieejamības.",
  },
  {
    q: "Kāda ir atšķirība starp betona, klinkera un granīta bruģi?",
    a: "Betona bruģis ir bāzes risinājums pagalmiem un celiņiem. Klinkera un dekoratīvais bruģis parasti ir par 15–25 €/m² dārgāks. Granīta bruģis ir izturīgākais un dārgākais — piemaksa aptuveni 35–55 €/m². Eko režģis ir bāzes cena plus aptuveni 5 €/m².",
  },
  {
    q: "Cik biezam jābūt šķembu pamatam?",
    a: "Gājēju celiņiem parasti pietiek ar 15–20 cm sablīvētu šķembu. Vieglajam auto un pagalmam vajag 25–30 cm spilvenu. Smagajam transportam pamats ir pastiprināts, un kopējā cena pieaug par 25–35 %.",
  },
  {
    q: "Vai Mārupē un Jūrmalā bruģēšana ir dārgāka?",
    a: "Bāzes tirgus cenas ir līdzīgas visā Latvijā, taču vietējie apstākļi var pacelt tāmi. Mārupē bieži vajag drenāžu un ģeotekstilu mālainā gruntī. Jūrmalā jārēķinās ar smilti, priežu saknēm un koku aizsardzību. Šos darbus kalkulatorā var atzīmēt kā papildu pozīcijas.",
  },
  {
    q: "Cik ilgi ilgst bruģēšanas darbi?",
    a: "Tipisks 60–100 m² pagalms ar pamata sagatavošanu parasti aizņem no dažām dienām līdz aptuveni divām nedēļām. Termiņu ietekmē laikapstākļi, grunts, demontāža un lietus ūdens novades izbūve.",
  },
  {
    q: "Vai cenās ir iekļauts PVN?",
    a: "Nē. Visas cenas šajā vietnē ir aptuvenas tirgus cenas bez PVN. Ja bruģētājs ir PVN maksātājs, piedāvājumā PVN tiks norādīts atsevišķi.",
  },
  {
    q: "Kā tiek apstrādāta mana kontaktinformācija?",
    a: "Vārds, tālrunis un, ja norādāt, e-pasts tiek izmantoti tikai tāmes pieprasījuma nodošanai. Dati netiek pārdoti un netiek publicēti. Operators ir Žanis Peiners, neatkarīgs cenu kalkulatora un pieprasījumu portāls.",
  },
];
