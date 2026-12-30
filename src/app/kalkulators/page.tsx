import { PageFaq } from "@/components/PageFaq";
import { HOME_FAQ } from "@/lib/faq";
import { Calculator } from "@/components/Calculator";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, webAppJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bruģēšanas kalkulators — aprēķiniet cenu bez PVN",
  description:
    "Bruģēšanas kalkulators Latvijai. Ievadiet platību, slodzi, materiālu, apmales un reģionu un uzreiz redziet aptuveno cenu bez PVN.",
  path: "/kalkulators",
});

export default function CalculatorPage() {
  return (
    <>
      <JsonLd data={webAppJsonLd()} />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Kalkulators</p>
          <h1>Bruģēšanas kalkulators</h1>
          <p className="lead">
            Bruģēšanas kalkulators bez maksas aprēķina aptuveno bruģēšanas cenu Latvijā: pilna bruģēšana ar materiāliem un
            pamata sagatavošanu aptuveni maksā 55–85 €/m² bez PVN. Aprēķins izmanto 2026. gada aptuvenās tirgus cenas bez PVN. Vispirms redzat aptuvenās izmaksas un sadalījumu,
            un tikai pēc tam varat pieprasīt precīzas tāmes.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Calculator />
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap prose">
          <PageFaq path="/kalkulators" breadcrumb="Kalkulators" faq={HOME_FAQ} faqTitle="Jautājumi par kalkulatoru un cenām" />
        </div>
      </section>
    </>
  );
}
