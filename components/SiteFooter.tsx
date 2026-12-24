import { calculators, explore, services, tools } from "./navigation";

const columns = [
  ["SEO tools", tools],
  ["Calculators", calculators],
  ["Services", services],
  ["B2B SEO Kit", [...explore, ["Contact", "/contact"]]],
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-5 text-sm text-slate-600 sm:px-6">
      <div className="mx-auto max-w-6xl sm:px-6">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-7 py-9 md:grid-cols-4">
          {columns.map(([name, links]) => (
            <div key={name}>
              <h2 className="mb-2 font-semibold text-slate-900">{name}</h2>
              {links.map(([label, href]) => (
                <a key={href} href={href} className="block w-fit py-1.5 leading-5 hover:text-blue-700 hover:underline">{label}</a>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-5 text-xs">
          <a href="/" className="font-medium hover:text-blue-700">© {new Date().getFullYear()} B2B SEO Kit</a>
          <a href="/privacy" className="hover:text-blue-700">Privacy policy</a>
        </div>
      </div>
    </footer>
  );
}
