const services = "/b2b-seo-services";
const audit = "/b2b-seo-audit-services";
const link = "font-semibold text-blue-700 hover:underline";
const label = "text-xs font-semibold uppercase tracking-widest text-blue-700";
export function Offer({ kind = "general" }: { kind?: "general" | "audit" | "leads" }) {
  const manual = kind === "audit";
  return (
    <aside className="mx-auto my-8 flex max-w-5xl flex-wrap items-center justify-between gap-5 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
      <div className="max-w-xl">
        <p className={label}>Work with Claire Sun</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          {manual ? "Want a second opinion on a specific page?" : kind === "leads" ? "Which pages bring in qualified leads?" : "Need help putting your SEO plan into practice?"}
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          {manual ? "This plan uses your answers. In a paid audit, I review your actual pages and show you what to change first, with examples." : kind === "leads" ? "I can help you trace organic visits from a landing page to a quote request and check which leads your sales team accepts." : "I help manufacturers and B2B service teams decide which pages to improve, rewrite them for buyers and track inquiries."}
        </p>
      </div>
      <a className={link} href={manual ? audit : services}>{manual ? "See what a manual audit covers" : "Explore SEO services"} →</a>
    </aside>
  );
}
