import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/seo";
import { OPERATOR_NOTICE, phoneConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Kontakti un bezmaksas tāmes pieprasījums",
  description:
    "Pieprasiet bezmaksas bruģēšanas tāmes. BruģēšanasCena.lv ir neatkarīgs kalkulators un pieprasījumu portāls, nevis būvuzņēmums.",
  path: "/kontakti",
});

export default function ContactPage() {
  const phone = phoneConfig();

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Kontakti</p>
          <h1>Tāmes pieprasījums</h1>
          <p className="lead">
            Nosūtiet objekta datus, un pieprasījums tiks nodots pārbaudītiem bruģētājiem. Pakalpojums ir bez maksas un
            bez saistībām.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div className="prose">
            <h2>Kā ar mums sazināties</h2>
            <p>
              BruģēšanasCena.lv nav bruģēšanas uzņēmums. Mēs esam neatkarīgs cenu kalkulators un pieprasījumu portāls.
              Operators: {OPERATOR_NOTICE}.
            </p>
            {phone ? (
              <p>
                Tālrunis: <a href={`tel:${phone.tel}`}>{phone.display}</a>
              </p>
            ) : (
              <p>Pašlaik saziņa notiek caur tāmes pieprasījuma formu. Tālruņa numurs tiks publicēts, kad būs pieejams.</p>
            )}
            <p>
              Ja esat izmantojuši kalkulatoru, aprēķina kopsavilkums formā parādīsies automātiski. Precīzu cenu
              bruģētājs nosaka pēc objekta apskates.
            </p>
          </div>
          <QuoteForm source="/kontakti" />
        </div>
      </section>
    </>
  );
}
