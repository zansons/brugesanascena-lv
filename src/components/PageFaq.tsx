import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export type PageFaqItem = { q: string; a: string };

/** FAQPage + BreadcrumbList structured data with a visible FAQ block. */
export function PageFaq({
  path,
  breadcrumb,
  faq,
  faqTitle = "Biežāk uzdotie jautājumi",
}: {
  path: string;
  breadcrumb: string;
  faq: PageFaqItem[];
  faqTitle?: string;
}) {
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Sākums", path: "/" },
          { name: breadcrumb, path },
        ])}
      />
      <h2>{faqTitle}</h2>
      <FaqList items={faq} />
    </>
  );
}
