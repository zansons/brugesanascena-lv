export const SITE_URL = "https://brugesanascena.lv";
export const SITE_NAME = "BruģēšanasCena.lv";
export const SITE_TAGLINE =
  "Bruģēšanas darbu cenu kalkulators un bezmaksas tāmes pieprasījums no pārbaudītiem bruģētājiem Mārupē, Jūrmalā, Jelgavā, Liepājā un visā Latvijā";

export const OPERATOR_NAME = "Žanis Peiners";
export const OPERATOR_NOTICE =
  "Žanis Peiners (neatkarīgs cenu kalkulatora un pieprasījumu portāls)";

export const NAV = [
  { href: "/kalkulators", label: "Kalkulators" },
  { href: "/cenas", label: "Cenas" },
  { href: "/brugesanas-darbu-izcenojumi", label: "Izcenojumi" },
  { href: "/bruga-veidi", label: "Bruģa veidi" },
  { href: "/pamata-sagatavosana", label: "Pamats" },
  { href: "/buj", label: "BUJ" },
  { href: "/kontakti", label: "Tāme" },
] as const;

export const REGIONS = [
  {
    href: "/marupe",
    slug: "marupe",
    name: "Mārupe",
    title: "Bruģēšana Mārupē",
    blurb: "Augsts gruntsūdens, mālaina grunts un lietus ūdens novade Jaunmārupē un Mārupē.",
  },
  {
    href: "/jurmala",
    slug: "jurmala",
    name: "Jūrmala",
    title: "Bruģēšana Jūrmalā",
    blurb: "Smilšaina piejūras grunts, priežu saknes, koku aizsardzība un apbūves prasības.",
  },
  {
    href: "/liepaja",
    slug: "liepaja",
    name: "Liepāja",
    title: "Bruģēšana Liepājā",
    blurb: "Piejūras mitrums, sāls un sala cikli, drenāža Liepājā un Kurzemē.",
  },
  {
    href: "/jelgava",
    slug: "jelgava",
    name: "Jelgava",
    title: "Bruģēšana Jelgavā",
    blurb: "Līdzena, mālaina grunts un augsts gruntsūdens Jelgavā, Ozolniekos un apkārtnē.",
  },
  {
    href: "/pieriga",
    slug: "pieriga",
    name: "Pierīga",
    title: "Bruģēšana Pierīgā",
    blurb: "Ādaži, Ķekava, Babīte, Salaspils un Sigulda — dažāda grunts un piebrauktuves.",
  },
  {
    href: "/riga",
    slug: "riga",
    name: "Rīga",
    title: "Bruģēšana Rīgā",
    blurb: "Pagalmi, stāvlaukumi un komercobjekti ar ierobežotu piekļuvi.",
  },
] as const;

export function phoneConfig(): { display: string; tel: string } | null {
  const display = process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() ?? "";
  const tel = process.env.NEXT_PUBLIC_PHONE_TEL?.trim() ?? "";
  if (!display || !tel) return null;
  if (!/^[+\d][\d\s()-]{5,20}$/.test(tel)) return null;
  return { display, tel };
}

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return `${SITE_URL}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean.endsWith("/") ? clean : `${clean}/`}`;
}
