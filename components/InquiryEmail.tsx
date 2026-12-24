"use client";

import { useSyncExternalStore } from "react";

const email = "hello@b2bseokit.com";
const mail = "mailto:" + email + "?subject=B2B%20SEO%20project&body=" + encodeURIComponent(
  "Hi Claire,\n\nWebsite or page URL: \nTarget buyer and country: \nWhat we sell: \nWhat we want to improve: \nTimeline (optional): "
);

// Keep Cloudflare's email rewriting out of the server-rendered link graph.
const subscribe = () => () => {};
export default function InquiryEmail() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  return ready ? (
    <a href={mail} className="font-semibold text-blue-700 hover:underline">{email}</a>
  ) : (
    <span>hello<span>@</span>b2bseokit.com</span>
  );
}
