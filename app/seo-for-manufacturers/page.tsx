import FieldNotes from "@/components/FieldNotes";

export const metadata = {
  title: "SEO for Manufacturers | Product Pages & RFQs",
  description: "Connect industrial searches to product specifications, catalog pages and qualified RFQs. See a sample page plan for a custom manufacturer.",
  alternates: { canonical: "/seo-for-manufacturers" },
  openGraph: { title: "SEO for Manufacturers | Product Pages & RFQs", description: "Connect industrial searches to product specifications, catalog pages and qualified RFQs. See a sample page plan for a custom manufacturer.", url: "/seo-for-manufacturers", images: ["/logo.webp"] },
};

export default function Page() {
  return <FieldNotes kind="manufacturing" />;
}
