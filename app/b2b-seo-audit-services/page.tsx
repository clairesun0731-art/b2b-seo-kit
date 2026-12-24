import { ConsultingPage } from "@/components/Consulting";

export const metadata = {
  title: "B2B SEO Audit Services | Manual Website Review",
  description: "Get a manual review of technical SEO, product content and inquiry paths. Receive a prioritized plan with page examples and verification steps.",
  alternates: { canonical: "/b2b-seo-audit-services" },
  openGraph: { title: "B2B SEO Audit Services | Manual Website Review", description: "Get a manual review of technical SEO, product content and inquiry paths. Receive a prioritized plan with page examples and verification steps.", url: "/b2b-seo-audit-services", images: ["/logo.webp"] },
};

export default function Page() {
  return <ConsultingPage page="audit" />;
}
