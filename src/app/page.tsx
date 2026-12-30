import Image from "next/image";
import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PriceTable } from "@/components/PriceTable";
import { QuoteForm } from "@/components/QuoteForm";
import { StickyCta } from "@/components/StickyCta";
import { HOME_FAQ } from "@/lib/faq";
import { faqJsonLd, pageMetadata, serviceJsonLd, webAppJsonLd } from "@/lib/seo";
import { REGIONS, SITE_TAGLINE } from "@/lib/site";
import { GUIDE_LINKS, TOWN_LINKS } from "@/lib/links";

export const metadata = pageMetadata({
  title: "Bruģēšanas cenas un kalkulators Latvijā | BruģēšanasCena.lv",
  description:
    "Bruģēšanas cenas 2026: pilna bruģēšana 55–85 €/m² bez PVN. Bezmaksas bruģēšanas kalkulators un tāmes pieprasījums Mārupē, Jūrmalā, Liepājā, Pierīgā un Rīgā.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={webAppJsonLd()} />
      <JsonLd
        data={serviceJsonLd({
          name: "Bruģēšanas cenu kalkulators un tāmes pieprasījums",
          description: SITE_TAGLINE,
          path: "/",
          area: "Latvija",
        })}
      />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Latvija · 2026</p>
            <h1>Aprēķiniet cenu dažu minūšu laikā</h1>
            <p className="lead">
              Cik maksā bruģēšana 2026. gadā? Pilna bruģēšana ar materiāliem un pamata sagatavošanu Latvijā aptuveni maksā
              55–85 €/m² bez PVN. BruģēšanasCena.lv ir neatkarīgs bruģēšanas kalkulators un bezmaksas tāmes pieprasījums. Redziet
              aptuveno cenu uzreiz un saņemiet piedāvājumus no pārbaudītiem bruģētājiem Mārupē, Jūrmalā, Liepājā un
              visā Latvijā.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#kalkulators">
                Atvērt kalkulatoru
              </a>
              <Link className="btn btn-secondary" href="/cenas">
                Skatīt cenu ceļvedi
              </Link>
            </div>
          </div>
          <figure className="hero-photo">
            <Image
              src="/pagalms.jpg"
              alt="Bruģēts pagalms ar betona bruģi, apmalēm un kāpnēm pie modernas mājas"
              width={1600}
              height={900}
              priority
            />
          </figure>
        </div>
      </section>

      <section className="section" id="kalkulators">
        <div className="wrap">
          <Calculator />
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>Bruģēšanas cenas Latvijā 2026. gadā</h2>
          <p className="lead" style={{ marginBottom: 18 }}>
            Pilna bruģēšana ar materiāliem un pamata sagatavošanu aptuveni maksā 55–85 €/m² bez PVN. Tirgū bieži
            minēts piemērs ir 60 m² pagalms ar apmalēm — aptuveni 3 800–5 200 € bez PVN. Kalkulators šīs aptuvenās
            izmaksas precizē pēc slodzes, materiāla un apmaļu garuma.
          </p>
          <PriceTable />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Kā saņemt tāmes</h2>
          <div className="steps" style={{ marginTop: 18 }}>
            <article className="card">
              <h3>1. Aprēķiniet</h3>
              <p>Norādiet platību, slodzi, segumu un reģionu. Kalkulators uzreiz parāda aptuvenās izmaksas un sadalījumu.</p>
            </article>
            <article className="card">
              <h3>2. Nosūtiet pieprasījumu</h3>
              <p>Ar vienu pogu aprēķins nonāk tāmes formā. Kontaktinformāciju prasām tikai pēc tam, kad esat redzējuši cenu.</p>
            </article>
            <article className="card">
              <h3>3. Salīdziniet piedāvājumus</h3>
              <p>Vietējie bruģētāji sagatavo precīzas tāmes. Jūs izvēlaties, ar ko turpināt — bez saistībām.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>Bruģēšana reģionos</h2>
          <p className="lead" style={{ marginBottom: 18 }}>
            Grunts, mitrums un piekļuve objektam atšķiras. Katram reģionam ir sava lapa ar vietējiem nosacījumiem.
          </p>
          <div className="region-grid">
            {REGIONS.map((region) => (
              <Link key={region.href} href={region.href} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                <h3>{region.title}</h3>
                <p className="note">{region.blurb}</p>
              </Link>
            ))}
          </div>
          <h3 style={{ marginTop: 28, marginBottom: 14 }}>Bruģēšana citās pilsētās un novados</h3>
          <div className="region-grid">
            {TOWN_LINKS.map((town) => (
              <Link key={town.href} href={town.href} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                <h3>{town.title}</h3>
                <p className="note">{town.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Cenu salīdzinājumi un ceļveži</h2>
          <div className="grid-3" style={{ marginTop: 18 }}>
            {GUIDE_LINKS.map((guide) => (
              <Link key={guide.href} href={guide.href} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                <h3>{guide.title}</h3>
                <p className="note">{guide.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <h2>Biežākie jautājumi</h2>
            <FaqList items={HOME_FAQ} />
            <p style={{ marginTop: 14 }}>
              <Link href="/buj">Visi jautājumi un atbildes</Link>
            </p>
          </div>
          <QuoteForm source="/" />
        </div>
      </section>

      <StickyCta />
    </>
  );
}
