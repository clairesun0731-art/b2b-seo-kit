import FieldNotes from "@/components/FieldNotes";

export const metadata = {
  title: "Independent B2B SEO Consultant | Claire Sun",
  description: "Work directly with Claire Sun to prioritize commercial pages, review buyer intent and plan SEO changes with your marketing team by email.",
  alternates: { canonical: "/b2b-seo-consultant" },
  openGraph: { title: "Independent B2B SEO Consultant | Claire Sun", description: "Work directly with Claire Sun to prioritize commercial pages, review buyer intent and plan SEO changes with your marketing team by email.", url: "/b2b-seo-consultant", images: ["/logo.webp"] },
};

export default function Page() {
  return <FieldNotes kind="consultant" />;
}
