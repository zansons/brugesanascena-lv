import Link from "next/link";
import type { ReactNode } from "react";
import { Calculator } from "@/components/Calculator";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import type { FaqItem } from "@/lib/faq";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export function RegionPage({
  path,
  name,
  h1,
  lead,
  sections,
  faq,
  extra,
}: {
  path: string;
  name: string;
  h1: string;
  lead: string;
  sections: { title: string; body: string[] }[];
  faq: FaqItem[];
  extra?: ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: h1,
          description: lead,
          path,
          area: name,
        })}
      />
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Sākums", path: "/" }, { name, path }])} />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">{name}</p>
          <h1>{h1}</h1>
          <p className="lead">{lead}</p>
          <div className="actions">
            <Link className="btn btn-primary" href="/kalkulators">
              Aprēķiniet aptuveno cenu
            </Link>
            <Link className="btn btn-secondary" href="/kontakti">
              Pieprasīt tāmes
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          {sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
          <p>
            Aptuvenās cenas visā Latvijā ir līdzīgas: pilna bruģēšana ar materiāliem parasti ir 55–85 €/m² bez PVN.
            Vietējie grunts un ūdens apstākļi var pacelt tāmi, tāpēc kalkulatorā atzīmējiet sarežģītu grunti vai lietus
            ūdens novadi, ja tie attiecas uz jūsu objektu.
          </p>
          {extra}
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <Calculator compact />
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <h2>Biežākie jautājumi — {name}</h2>
            <FaqList items={faq} />
          </div>
          <QuoteForm source={path} />
        </div>
      </section>
    </>
  );
}
