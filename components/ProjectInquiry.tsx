"use client";

import { useEffect, useRef } from "react";

export default function ProjectInquiry() {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const seen = new Set<string>();
    function receive(e: MessageEvent) {
      if (e.origin !== "https://tally.so" || !frame.current || e.source !== frame.current.contentWindow) return;
      let data;
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch { return; }
      if (data?.event !== "Tally.FormSubmitted" || data.payload?.formId !== "q5Pvag") return;
      const id = data.payload.submissionId || data.payload.responseId || "submitted";
      if (seen.has(id)) return;
      seen.add(id);
      window.gtag?.("event", "generate_lead", { form_name: "seo_project_inquiry" });
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  return (
    <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8" id="inquiry">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-bold">Request a project proposal</h2>
        <p className="my-3 text-sm leading-6 text-slate-600">
          Tally collects your details so I can reply about this project. Please leave out passwords and customer data.{" "}
          <a className="text-blue-700 underline" href="/privacy">Privacy policy</a>
        </p>
        <iframe ref={frame} src="https://tally.so/embed/q5Pvag?hideTitle=1&transparentBackground=1&alignLeft=1"
          className="block w-full border-0" height="550" title="B2B SEO project inquiry" />
        <a href="https://tally.so/r/q5Pvag" className="text-sm text-blue-700 underline">Open the form on Tally</a>
      </div>
    </section>
  );
}
