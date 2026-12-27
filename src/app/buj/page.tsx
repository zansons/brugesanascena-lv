import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { FULL_FAQ } from "@/lib/faq";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "BUJ — bruģēšanas cenas, kalkulators un tāmes",
  description:
    "Atbildes par bruģēšanas cenām Latvijā, kalkulatoru, pamatu, materiāliem, PVN un bezmaksas tāmes pieprasījumu.",
  path: "/buj",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FULL_FAQ)} />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">BUJ</p>
          <h1>Biežāk uzdotie jautājumi par bruģēšanas cenām</h1>
          <p className="lead">
            Īsas atbildes par 2026. gada cenām, kalkulatoru un tāmes pieprasījumu. Visas summas ir aptuvenas un bez
            PVN.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <FaqList items={FULL_FAQ} />
        </div>
      </section>
    </>
  );
}
