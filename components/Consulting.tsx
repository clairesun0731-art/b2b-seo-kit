import { Offer } from "./Offer";
export { Offer };
import ProjectInquiry from "./ProjectInquiry";
import Image from "next/image";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

const services = "/b2b-seo-services";
const audit = "/b2b-seo-audit-services";
const contact = "/contact";
const email = "hello@b2bseokit.com";
const mail = "mailto:" + email + "?subject=B2B%20SEO%20project&body=" + encodeURIComponent(
  "Hi Claire,\n\nWebsite or page URL: \nTarget buyer and country: \nWhat we sell: \nWhat we want to improve: \nTimeline (optional): "
);
const button = "inline-block rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700";
const link = "font-semibold text-blue-700 hover:underline";
const label = "text-xs font-semibold uppercase tracking-widest text-blue-700";


export function Founder() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-7 px-5 py-14 sm:grid-cols-[150px_1fr]">
      <Image src="/claire-sun.jpg" alt="Claire Sun" width={150} height={180} className="aspect-[5/6] w-28 rounded-2xl object-cover sm:w-full" />
      <div>
        <p className={label}>Independent B2B SEO consultant</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Hi, I’m Claire Sun.</h2>
        <p className="my-4 max-w-2xl leading-7 text-slate-600">I built these tools around questions I’ve worked through with GPS, energy storage and export businesses. When a product page gets visits but few quote requests, I start by checking what buyers need to verify before they shortlist a supplier.</p>
        <div className="flex flex-wrap gap-5"><a href="/b2b-seo-consultant" className={link}>How I work with B2B teams →</a><a href="/about" className={link}>More about me →</a><a href="/case-studies" className={link}>See my work →</a></div>
      </div>
    </section>
  );
}

const pages = {
  services: {
    title: "B2B SEO Services for Manufacturers & Service Firms",
    intro: "I help B2B teams attract buyers to product and service pages, answer purchasing questions and measure which searches lead to inquiries.",
    heading: "Where do you need help?",
    items: [
      ["SEO audit", "You have traffic but few inquiries. I review priority URLs and deliver a ranked list of fixes with examples and checks for your team."],
      ["Search strategy", "You’re entering a new market. I map buyer searches to existing and proposed pages, then outline the first briefs and internal links."],
      ["Monthly SEO support", "You need someone to make the changes. We agree on a set of pages, update copy and links, and review search and lead quality together each month."]
    ],
    example: "A buyer searching for an industrial battery supplier may need operating limits, compatibility and test documents before requesting a quote. I’d put verified specifications beside the product options, link the sizing guide to those options and ask for the application in the quote form.",
    faq: [
      ["Can I start with one product line?", "Yes. Send the category URL and the market you want to reach. I’ll scope the work around that product line."],
      ["How do you measure results?", "I review search clicks by landing page alongside form submissions and sales feedback. We agree on what counts as a qualified inquiry before work starts."]
    ]
  },
  audit: {
    title: "B2B SEO Audit Services",
    intro: "A paid, manual review of your website by Claire Sun. You get a written action plan with affected URLs, evidence, suggested changes and a way to check each fix.",
    heading: "What I review",
    items: [
      ["Search visibility", "I check whether buyers can find your priority pages, including indexability, canonical URLs, competing pages and internal links."],
      ["Commercial content", "I compare the search intent with the page’s offer, technical details, proof and answers to buyer objections."],
      ["Inquiry path", "I follow the route from an article to a product or service page and on to the form, checking for friction and gaps in tracking."]
    ],
    example: "If a guide ranks for a comparison query but sends readers back to the homepage, I’d link each option to the relevant product page. Then I’d check whether readers follow those links and submit more qualified quote requests.",
    faq: [
      ["How is this different from the free generator?", "The generator uses your answers to suggest checks. I inspect specific URLs and document the evidence behind each recommendation."],
      ["Do you need Analytics access?", "I can start with public pages. Read-only Search Console and Analytics data help verify query and lead patterns. We can agree on access after scoping."]
    ]
  },
  contact: {
    title: "Discuss your B2B SEO project",
    intro: "Send me a page you want to improve and the kind of buyer you want to reach. I’ll reply with questions, a suggested scope and a fee if the project is a fit.",
    heading: "What to include",
    items: [
      ["Website", "A link to one product, service or category page is enough to start."],
      ["Buyer", "Tell me who makes the buying decision and which country or region matters most."],
      ["Goal", "Describe the inquiry you want, what’s going wrong today and any launch deadline."]
    ],
    example: "Hi Claire, we supply custom enclosures to equipment manufacturers in Canada. Our installation guides get visits, but few engineers request a quote. Could you review our product category and suggest a scope for a manual audit?",
    faq: [
      ["Is a call required?", "No. We can agree on scope, exchange documents and review progress by email."],
      ["Should I send login details?", "Please keep passwords and customer data out of your email. A public website URL is enough for an initial discussion."]
    ]
  }
};

export function ConsultingPage({ page }: { page: keyof typeof pages }) {
  const p = pages[page];
  const inquiry = page === "contact";
  const manual = page === "audit";
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
        <section className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className={label}>Claire Sun · Independent SEO consultant</p>
            <h1 className="my-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
            <p className="mb-7 text-lg leading-8 text-slate-600">{p.intro}</p>
            <a className={button} href={inquiry ? "#inquiry" : contact}>{inquiry ? "Start your inquiry" : manual ? "Request an audit quote" : "Discuss your project"} →</a>
            <p className="mt-3 text-sm text-slate-600">{inquiry ? <>Or email <a href={mail} className={link}>{email}</a> directly.</> : "Start by email. No introductory call required."}</p>
          </div>
          <aside className="rounded-3xl border border-blue-100 bg-blue-50 p-7">
            <p className={label}>{inquiry ? "Sample inquiry" : "Example recommendation"}</p>
            <p className="mt-4 leading-7 text-slate-700">{p.example}</p>
          </aside>
        </section>
        {inquiry ? <ProjectInquiry /> : (
          <div className="mt-8 flex flex-wrap gap-5 font-semibold text-blue-700">
            <a href="/b2b-seo-consultant">Work with Claire →</a>
            <a href="/seo-for-manufacturers">SEO for manufacturers →</a>
            <a href="/case-studies">Read case studies →</a>
          </div>
        )}
        <section className="py-14">
          <h2 className="mb-6 text-2xl font-bold">{p.heading}</h2>
          <div className="grid gap-4 md:grid-cols-3">{p.items.map(([title, copy], i) =>
            <article className="rounded-2xl border border-slate-200 bg-white p-6" key={title}>
              <span className={label}>0{i+1}</span>
              <h3 className="my-3 text-xl font-semibold">{title}</h3>
              <p className="leading-7 text-slate-600">{copy}</p>
              {page === "services" && !i && <a className={"mt-4 inline-block " + link} href={audit}>Review audit details →</a>}
            </article>)}</div>
        </section>
        <section className="mx-auto max-w-3xl">
          <h2 className="mb-3 text-2xl font-bold">Frequently asked questions</h2>
          {p.faq.map(([q,a]) => <div className="border-b border-slate-200 py-5" key={q}><h3 className="font-semibold">{q}</h3><p className="mt-2 leading-7 text-slate-600">{a}</p></div>)}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a className={link} href={inquiry ? services : "/contact#inquiry"}>{inquiry ? "Compare SEO services" : "Request a proposal"} →</a>
            <a className={link} href={manual ? "/b2b-seo-audit" : "/about"}>{manual ? "Try the free audit first" : "About Claire"} →</a>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:p.faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}} />
      </main>
      <SiteFooter />
    </div>
  );
}
