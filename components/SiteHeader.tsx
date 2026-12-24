"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { calculators, explore, services, tools } from "./navigation";

type SiteHeaderProps = {
  active?: "tools" | "use-cases" | "resources" | "blog" | "about" | "audit" | "strategy";
};

const menus = [
  { name: "Free Tools", groups: [
    { title: "SEO tools", links: tools, more: ["All SEO tools", "/b2b-seo-kit"] },
    { title: "Calculators", links: calculators, more: ["All calculators", "/b2b-lead-generation-calculators"] },
  ] },
  { name: "SEO Services", groups: [{ title: "", links: services, more: null }] },
] as const;

const item = "flex min-h-11 items-center justify-between gap-1.5 font-medium hover:text-blue-700 aria-[current=page]:text-blue-700";
const option = "block rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700 aria-[current=page]:text-blue-700";

export default function SiteHeader(_props: SiteHeaderProps) {
  const path = usePathname();
  // The mobile toggle follows the navigation in DOM order.
  const root = useRef<HTMLElement>(null);
  const firstMenu = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  function close() {
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    if (mobile) firstMenu.current?.focus({ preventScroll: true });
  }, [mobile]);

  useEffect(() => {
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <header ref={root} className="sticky top-0 z-50 border-b border-slate-200 bg-white text-sm text-slate-700"
      onKeyDown={e => {
        if (e.key !== "Escape") return;
        if (open !== null) {
          document.getElementById("menu-trigger-" + open)?.focus();
          setOpen(null);
        } else if (mobile) {
          close();
          toggle.current?.focus();
        }
      }}>
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="/" className="flex shrink-0 items-center gap-2 text-base font-bold tracking-tight text-slate-900">
          <img src="/logo-square.webp" alt="B2B" width={32} height={32} className="rounded-xl" />
          SEO Kit
        </a>
        <nav id="site-nav" aria-label="Main" className={(mobile ? "block" : "hidden") +
          " absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-slate-200 bg-white px-5 py-3 shadow-lg lg:static lg:flex lg:max-h-none lg:items-center lg:gap-7 lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none"}>
          {menus.map(({name, groups}, i) => (
            <div key={name} className="relative">
              <button ref={i === 0 ? firstMenu : undefined} type="button" id={"menu-trigger-" + i} aria-expanded={open === i} aria-controls={"menu-panel-" + i}
                className={item + " w-full cursor-pointer aria-expanded:text-blue-700"}
                onClick={() => setOpen(open === i ? null : i)}>
                {name}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" className={open === i ? "rotate-180" : ""}>
                  <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
              <div id={"menu-panel-" + i} hidden={open !== i}
                className={"rounded-2xl bg-slate-50 p-2 lg:absolute lg:left-0 lg:top-full lg:border lg:border-slate-200 lg:bg-white lg:shadow-xl lg:shadow-slate-900/10 " + (i === 0 ? "lg:w-[460px]" : "lg:w-60")}>
                <div className={i === 0 ? "grid gap-3 sm:grid-cols-2" : ""}>
                  {groups.map(({title, links, more}) => (
                    <div key={title} className="flex flex-col">
                      {title && <p className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>}
                      {links.map(([text, href]) => (
                        <a key={href} href={href} aria-current={path === href ? "page" : undefined} className={option}>{text}</a>
                      ))}
                      {more && <a href={more[1]} className="mt-auto border-t border-slate-200 px-3 py-3 font-semibold text-blue-700 hover:underline">{more[0]} →</a>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {explore.map(([text, href]) => (
            <a key={href} className={item} href={href} aria-current={path === href ? "page" : undefined}>{text}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="/contact" className="whitespace-nowrap rounded-xl bg-blue-600 px-3 py-2.5 font-semibold text-white hover:bg-blue-700 sm:px-5">Get in touch</a>
          <button ref={toggle} type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}
            aria-controls="site-nav" onClick={() => { setMobile(!mobile); setOpen(null); }}
            className="grid size-10 place-items-center rounded-lg hover:bg-slate-100 lg:hidden">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
              <path d={mobile ? "M5 5l14 14M5 19L19 5" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
