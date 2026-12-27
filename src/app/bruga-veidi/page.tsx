import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģa veidi — betons, klinkeris, granīts un eko režģis",
  description:
    "Betona, klinkera, granīta un eko bruģa plusi, mīnusi un cenas Latvijā 2026. gadā. Aptuvenas piemaksas bez PVN.",
  path: "/bruga-veidi",
});

const types = [
  {
    title: "Betona bruģis",
    price: "Bāzes cena, pilna bruģēšana no 55–85 €/m²",
    plus: "Plaša formu un krāsu izvēle, piemērots pagalmiem, celiņiem un vieglā auto slodzei, vieglāk remontējams.",
    minus: "Virsmas krāsa ar laiku var izbalēt, lētākas partijas ir mazāk izturīgas pret sāli un intensīvu slodzi.",
  },
  {
    title: "Klinkera / dekoratīvais bruģis",
    price: "+15–25 €/m² pret bāzi",
    plus: "Blīvāka virsma, noturīgāka krāsa un izteiksmīgāks izskats pie mājas fasādes.",
    minus: "Dārgāks materiāls, šaurāka pieejamība, ieklāšanai vajag rūpīgāku pamatu un šuves.",
  },
  {
    title: "Granīta bruģis",
    price: "+35–55 €/m² pret bāzi",
    plus: "Ļoti izturīgs pret salu, sāli un smagu slodzi, kalpo gadu desmitiem.",
    minus: "Augstākā cena, smagāks materiāls, ieklāšana prasa pieredzi un precīzu pamatu.",
  },
  {
    title: "Eko režģis",
    price: "Bāze +5 €/m²",
    plus: "Ūdens var iesūkties gruntī, piemērots stāvvietām un vietām, kur jāsamazina lietus ūdens notece.",
    minus: "Nav tik gluds gājējiem, zāle vai šķembas režģī prasa kopšanu, nav labākā izvēle reprezentatīvam pagalmam.",
  },
];

export default function PavingTypesPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Seguma izvēle</p>
          <h1>Bruģa veidi: plusi, mīnusi un cenas</h1>
          <p className="lead">
            Materiāls maina gan izskatu, gan tāmi. Zemāk ir praktisks salīdzinājums Latvijas pagalmiem un piebrauktuvēm.
            Cenas ir aptuvenas un bez PVN.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          {types.map((item) => (
            <article className="card" key={item.title}>
              <h2>{item.title}</h2>
              <p>
                <strong>{item.price}</strong>
              </p>
              <p>
                <strong>Plusi. </strong>
                {item.plus}
              </p>
              <p>
                <strong>Mīnusi. </strong>
                {item.minus}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap prose">
          <h2>Kā izvēlēties</h2>
          <p>
            Ikdienas pagalmam un piebrauktuvei visbiežāk izvēlas betona bruģi. Ja svarīgs ir krāsas noturīgums un
            fasādes izskats, ir vērts salīdzināt klinkeri. Granīts ir pamatots pie intensīvas slodzes vai tad, ja segumam
            jākalpo ļoti ilgi. Eko režģis noder tur, kur pašvaldība vai grunts prasa ūdens iesūkšanos.
          </p>
          <p>
            Neatkarīgi no materiāla segums kalpos tikai tad, ja pamats ir pareizi sagatavots. To skaidrojam lapā{" "}
            <Link href="/pamata-sagatavosana">pamata sagatavošana</Link>. Cenu savam objektam varat aprēķināt{" "}
            <Link href="/kalkulators">kalkulatorā</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
