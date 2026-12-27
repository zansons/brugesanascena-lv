import { pageMetadata } from "@/lib/seo";
import { OPERATOR_NOTICE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privātuma paziņojums",
  description: "Kā BruģēšanasCena.lv apstrādā tāmes pieprasījuma datus.",
  path: "/privatums",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Privātums</p>
          <h1>Privātuma paziņojums</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <p>Operators: {OPERATOR_NOTICE}.</p>
          <p>
            Tāmes pieprasījumā mēs saņemam vārdu, tālruni, reģionu un, ja norādāt, e-pastu, platību, materiālu, slodzes
            veidu, kalkulatora aprēķinu un piezīmes. Šos datus izmantojam tikai pieprasījuma apstrādei un nodošanai
            bruģētājiem, lai sagatavotu tāmes.
          </p>
          <p>
            Dati netiek pārdoti un netiek publicēti. Publiskas lapas nerāda iesniegto pieprasījumu sarakstu. Ja vēlaties
            labot vai dzēst savus datus, nosūtiet jaunu pieprasījumu ar šo lūgumu formas piezīmēs.
          </p>
        </div>
      </section>
    </>
  );
}
