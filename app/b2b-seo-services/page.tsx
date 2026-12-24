import { ConsultingPage } from "@/components/Consulting";

export const metadata = {
  title: "B2B SEO Services for Manufacturers & Service Firms",
  description: "Work with Claire Sun on B2B SEO audits, keyword mapping, commercial page improvements and monthly lead tracking. Start by email.",
  alternates: { canonical: "/b2b-seo-services" },
  openGraph: { title: "B2B SEO Services for Manufacturers & Service Firms", description: "Work with Claire Sun on B2B SEO audits, keyword mapping, commercial page improvements and monthly lead tracking. Start by email.", url: "/b2b-seo-services", images: ["/logo.webp"] },
};

export default function Page() {
  return <ConsultingPage page="services" />;
}
