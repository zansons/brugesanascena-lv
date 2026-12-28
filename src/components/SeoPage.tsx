import Link from "next/link";
import type { ReactNode } from "react";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export type Faq = { q: string; a: string };
export type Row = { item: string; unit: string; price: string };
export type LinkItem = { href: string; label: string };

export function PriceRows({
  rows,
  first = "Pozīcija",
}: {
  rows: Row[];
  first?: string;
}) {
  return (
    <div style={{ overflowX: "auto", marginTop: 16 }}>
      <table className="price-table">
        <thead>
          <tr>
            <th>{first}</th>
            <th>Mērvienība</th>
            <th>Tirgus cena 2026 (bez PVN)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.item}>
              <td>{row.item}</td>
              <td>{row.unit}</td>
              <td>
                <strong>{row.price}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RelatedLinks({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <nav aria-label={title} style={{ marginTop: 28 }}>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SeoPage({
  path,
  kicker,
  title,
  lead,
  description,
  breadcrumb,
  area = "Latvija",
  faq,
  faqTitle = "Biežāk uzdotie jautājumi",
  related,
  relatedTitle = "Skatiet arī",
  children,
}: {
  path: string;
  kicker: string;
  title: string;
  lead: string;
  description: string;
  breadcrumb: string;
  area?: string;
  faq: Faq[];
  faqTitle?: string;
  related: LinkItem[];
  relatedTitle?: string;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: title, description, path, area })} />
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Sākums", path: "/" },
          { name: breadcrumb, path },
        ])}
      />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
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
          {children}
          <RelatedLinks title={relatedTitle} links={related} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap grid-2">
          <div>
            <h2>{faqTitle}</h2>
            <FaqList items={faq} />
          </div>
          <QuoteForm source={path} />
        </div>
      </section>
    </>
  );
}
