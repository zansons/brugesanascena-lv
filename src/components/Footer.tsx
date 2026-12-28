import Link from "next/link";
import { OPERATOR_NOTICE, REGIONS, SITE_NAME, phoneConfig } from "@/lib/site";
import { GUIDE_LINKS, TOWN_LINKS } from "@/lib/links";

export function Footer() {
  const phone = phoneConfig();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>{SITE_NAME}</h2>
          <p>
            Neatkarīgs bruģēšanas cenu kalkulators un bezmaksas tāmes pieprasījums.
            Mēs neesam būvuzņēmums un neveicam bruģēšanas darbus.
          </p>
          <p>{OPERATOR_NOTICE}</p>
          {phone ? (
            <p>
              Tālrunis: <a href={`tel:${phone.tel}`}>{phone.display}</a>
            </p>
          ) : (
            <p>Saziņai izmantojiet tāmes pieprasījuma formu.</p>
          )}
        </div>
        <div>
          <h3>Reģioni</h3>
          <ul className="footer-links">
            {REGIONS.map((region) => (
              <li key={region.href}>
                <Link href={region.href}>{region.name}</Link>
              </li>
            ))}
            {TOWN_LINKS.map((town) => (
              <li key={town.href}>
                <Link href={town.href}>{town.name}</Link>
              </li>
            ))}
          </ul>
          <ul className="footer-links" style={{ marginTop: 16 }}>
            <li>
              <Link href="/cenas">Cenu ceļvedis</Link>
            </li>
            <li>
              <Link href="/brugesanas-darbu-izcenojumi">Darbu izcenojumi</Link>
            </li>
            {GUIDE_LINKS.map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href}>{guide.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/buj">BUJ</Link>
            </li>
            <li>
              <Link href="/kontakti">Kontakti</Link>
            </li>
            <li>
              <Link href="/privatums">Privātums</Link>
            </li>
          </ul>
          <p className="note" style={{ marginTop: 16, color: "#d9d0c4" }}>
            Cenas ir aptuvenas tirgus cenas bez PVN. Precīzu tāmi sagatavo bruģētājs pēc objekta apskates.
          </p>
        </div>
      </div>
    </footer>
  );
}
