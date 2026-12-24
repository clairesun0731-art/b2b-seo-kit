import FieldNotes from "@/components/FieldNotes";

export const metadata = {
  title: "B2B SEO Case Studies | Manufacturing & Services",
  description: "See how Claire Sun approached a WordPress migration for an energy storage supplier and service page optimization for an inspection company.",
  alternates: { canonical: "/case-studies" },
  openGraph: { title: "B2B SEO Case Studies | Manufacturing & Services", description: "See how Claire Sun approached a WordPress migration for an energy storage supplier and service page optimization for an inspection company.", url: "/case-studies", images: ["/logo.webp"] },
};

export default function Page() {
  return <FieldNotes kind="cases" />;
}
