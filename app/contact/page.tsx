import { ConsultingPage } from "@/components/Consulting";

export const metadata = {
  title: "Contact Claire Sun | B2B SEO Kit",
  description: "Discuss a B2B SEO audit, strategy or ongoing project with Claire Sun by email. Share your website, buyer and target market to request a quote.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Claire Sun | B2B SEO Kit", description: "Discuss a B2B SEO audit, strategy or ongoing project with Claire Sun by email. Share your website, buyer and target market to request a quote.", url: "/contact", images: ["/logo.webp"] },
};

export default function Page() {
  return <ConsultingPage page="contact" />;
}
