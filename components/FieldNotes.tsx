import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

const notes = {
  consultant: {
    label: "Claire Sun · Independent B2B SEO consultant",
    title: "B2B SEO consulting for small marketing teams",
    intro: "I work directly with founders and marketing leads to decide which pages deserve the next week of SEO work. We start with one buyer, one offer and the inquiry your sales team wants to receive.",
    focus: "What you’ll get",
    detail: "A working document with page URLs, proposed edits, the reason for each change and a check for your team to run after publication. We can review it by email.",
    heading: "How we’ll decide what to fix first",
    rows: [
      ["01 / Sales input", "Define a useful inquiry", "Start with two recent deals. What did the buyer ask before requesting a quote? Which inquiries did sales reject, and why? Share patterns without customer records."],
      ["02 / Search data", "Pick a page", "I match those questions to Search Console queries and the URLs that appear. If a guide outranks a service page, I check whether buyers need an explanation or a provider."],
      ["03 / Delivery", "Assign the next edit", "For each priority URL, I draft an edit and identify who can approve it. After launch we compare clicks, inquiry starts and sales acceptance for the same page."]
    ],
    question: "Can you work with our existing writer or developer?",
    answer: "Yes. I can provide a content brief, annotated copy and acceptance checks for your team, or quote separately for hands-on implementation.",
    next: "Tell me about your site"
  },
  manufacturing: {
    label: "Industrial & export websites",
    title: "SEO for manufacturers who sell through quotes",
    intro: "I help manufacturers connect the terms buyers use for materials, applications and specifications to the right product pages, so engineers can verify fit and purchasing teams can request a useful quote.",
    focus: "Start with one product family",
    detail: "Send a category page, the market you serve and one common sourcing question. I’ll use those to scope a review of your catalog, product information and RFQ process.",
    heading: "Example page plan for a custom enclosure manufacturer",
    rows: [
      ["Category page", "“Custom stainless steel enclosures”", "Group options by material and application. Show fabrication capabilities and link to the relevant models or custom order process. Keep similar sizes together when size is the only difference."],
      ["Engineering guide", "“304 vs 316 for outdoor enclosures”", "Explain how the engineering team evaluates exposure and maintenance. Link each option to the applicable product range and include only test documents that cover that range."],
      ["Product and RFQ page", "“Request a custom enclosure quote”", "Put drawing requirements, available finishes and order constraints beside the quote action. Carry the model into the form and ask for quantity, destination and any required approval."]
    ],
    question: "How do we know whether organic search brings better RFQs?",
    answer: "Record the original landing page with each RFQ. Ask sales to flag product fit, order size and market fit. Compare accepted RFQs per product family alongside total requests so one busy guide cannot mask low buyer quality.",
    next: "Discuss your catalog"
  },
  cases: {
    label: "Selected work · Claire Sun",
    title: "B2B SEO case studies",
    intro: "Two projects from my work with an energy storage supplier and an inspection company. Each shows the business problem, the changes I made and what I’d check before attributing results to SEO.",
    focus: "What these cases document",
    detail: "These project summaries cover implementation. Client names, private analytics and customer inquiries are omitted.",
    heading: "From a buyer question to a website change",
    rows: [
      ["01 / Energy storage · WordPress migration", "Giving product research a next step", "The supplier needed its existing site moved to WordPress and a clearer route from technical research to the product range. I migrated the site, revisited older technical articles and added project examples to support product claims. For an article on battery state of health, the key question was what a buyer could verify about the supplier’s products after reading it."],
      ["02 / Third-party inspection · Service pages", "Helping importers choose an inspection stage", "Short service descriptions made it hard to tell when to book a pre-shipment inspection versus container loading supervision. I expanded both service pages, added a pricing page and connected form, email and WhatsApp actions to analytics. I also separated buyer locations from inspection coverage so importers could check availability."],
      ["Measurement / Both projects", "Separating interest from a sales opportunity", "For the supplier, I’d compare article visits, product visits and quote requests across the migration. For inspections, I’d match requests to service type and location. A WhatsApp click alone cannot tell us whether an importer booked an inspection."]
    ],
    question: "Could a similar review work for my business?",
    answer: "Send the page a buyer would visit and the question your sales team answers most often. I’ll suggest a scope for reviewing that path.",
    next: "Discuss a similar project"
  }
};

export default function FieldNotes({ kind }: { kind: keyof typeof notes }) {
  const p = notes[kind];
  return (
    <div className="bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
        <section className="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{p.label}</p>
            <h1 className="my-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
            <p className="text-lg leading-8 text-slate-600">{p.intro}</p>
          </div>
          <aside className="rounded-3xl border border-blue-100 bg-blue-50 p-7">
            <h2 className="text-xl font-semibold">{p.focus}</h2>
            <p className="my-4 leading-7 text-slate-700">{p.detail}</p>
            <a href="/contact#inquiry" className="inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">{p.next} →</a>
          </aside>
        </section>
        <section className="my-14">
          <h2 className="mb-6 text-2xl font-bold">{p.heading}</h2>
          <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
            {p.rows.map(([label, title, text]) => (
              <article key={label} className="grid gap-4 p-6 md:grid-cols-[1fr_2fr] md:p-8">
                <div>
                  <p className="text-sm font-semibold text-blue-700">{label}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
                </div>
                <p className="leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="max-w-3xl">
          <h2 className="text-2xl font-semibold">{p.question}</h2>
          <p className="my-4 leading-7 text-slate-600">{p.answer}</p>
          <div className="flex flex-wrap gap-5 font-semibold text-blue-700">
            <a href="/b2b-seo-services">Compare services →</a>
            {kind !== "cases" && <a href="/case-studies">Read case studies →</a>}
            {kind !== "manufacturing" && <a href="/seo-for-manufacturers">Explore manufacturing SEO →</a>}
            {kind === "cases" && <a href="/b2b-seo-audit-services">Request a manual page review →</a>}
            {kind === "consultant" && <a href="/b2b-seo-strategy">Try the strategy planner →</a>}
            {kind === "manufacturing" && <a href="/b2b-keyword-research-template">Map your product keywords →</a>}
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context":"https://schema.org", "@type":"FAQPage",
          mainEntity:[{ "@type":"Question", name:p.question, acceptedAnswer:{ "@type":"Answer", text:p.answer } }]
        }) }} />
      </main>
      <SiteFooter />
    </div>
  );
}
