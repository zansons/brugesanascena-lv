import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PriceTable } from "@/components/PriceTable";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšanas cenas 2026 — ceļvedis Latvijai",
  description:
    "Detalizēts bruģēšanas cenu ceļvedis 2026: materiāli pret darbu, apmales, pamata sagatavošana un reāli piemēri 60 m², 100 m² un 180 m² pagalmiem. Cenas bez PVN.",
  path: "/cenas",
});

export default function PricesPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Bruģēšanas cenu ceļvedis 2026",
          description: "Aptuvenas bruģēšanas tirgus cenas Latvijā bez PVN.",
          path: "/cenas",
          area: "Latvija",
        })}
      />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Cenu ceļvedis</p>
          <h1>Bruģēšanas cenas Latvijā 2026. gadā</h1>
          <p className="lead">
            Šeit ir aptuvenas tirgus cenas bez PVN. Tās palīdz saprast aptuveno tāmes apjomu, pirms bruģētājs apskata objektu.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <PriceTable />
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap prose">
          <h2>Materiāli un darbs — kas ir cenā</h2>
          <p>
            Pilna bruģēšana “līdz atslēgai” ietver materiālus, pamata sagatavošanu un ieklāšanu. Šīs aptuvenās izmaksas ir
            55–85 €/m² bez PVN betona bruģim tipiskā pagalmā. Tikai ieklāšanas darbs bez materiāliem maksā 20–35 €/m².
            Ja jums jau ir bruģis un šķembas, tāme būs tuvāka darba cenai, nevis pilnajai paketei.
          </p>
          <p>
            Gājēju celiņiem pamats parasti ir 15–20 cm šķembu. Vieglajam auto un pagalmam cena pieaug par 10–15 %, jo
            vajag 25–30 cm sablīvētu spilvenu. Smagajam transportam piemaksa ir 25–35 %, un pamats ir pastiprināts.
          </p>
          <h2>Apmales, demontāža un ūdens</h2>
          <p>
            Ceļa vai ietves apmales ar materiāliem un betonēšanu maksā 14–24 €/m. Vecā seguma demontāža un izvešana
            pievieno 10–18 €/m². Lietus ūdens notekas vai trapu izbūve objektam aptuveni maksā 350–900 €. Sarežģītā
            vai mitrā gruntī ģeotekstils un papildu smilts pievieno 6–12 €/m².
          </p>
          <h2>Reāli piemēri pagalmiem</h2>
          <p>
            <strong>60 m² pagalms ar apmalēm.</strong> Tirgū bieži minēts orientieris ir aptuveni 3 800–5 200 € bez PVN.
            Kalkulatorā betona bruģis, vieglā auto slodze un aptuveni 30 m apmaļu parasti dod nedaudz plašāku cenu robežu,
            ja nav demontāžas un sarežģītas grunts.
          </p>
          <p>
            <strong>100 m² piebrauktuve.</strong> Ar vieglā auto pamatu un apmalēm kopējā summa bieži ir aptuveni
            6 500–9 500 € bez PVN. Ja jānoņem vecais asfalts, pieskaitiet demontāžu.
          </p>
          <p>
            <strong>180 m² pagalms un stāvvieta.</strong> Lielākā platībā cena par kvadrātmetru var būt tuvāk zemākajām
            cenām, bet kopā tāme bieži ir 11 000–17 000 € bez PVN atkarībā no materiāla un ūdens novades.
          </p>
          <p>
            Aptuvenās izmaksas savam objektam varat aprēķināt{" "}
            <Link href="/kalkulators">bruģēšanas kalkulatorā</Link>. Seguma izvēli skaidrojam lapā{" "}
            <Link href="/bruga-veidi">bruģa veidi</Link>, bet pamata nozīmi — lapā{" "}
            <Link href="/pamata-sagatavosana">pamata sagatavošana</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
