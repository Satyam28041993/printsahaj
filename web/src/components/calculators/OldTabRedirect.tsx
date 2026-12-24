"use client";

import { useEffect } from "react";
import { calculatorPages } from "@content/calculators";

/**
 * Hostinger 301s /calculators/?tab=… in public/.htaccess. This covers what a
 * server never sees (/calculators/#gsm-weight) and hosts without .htaccess.
 */
export default function OldTabRedirect() {
  useEffect(() => {
    const old = new URLSearchParams(window.location.search).get("tab") ?? window.location.hash.slice(1);
    const page = calculatorPages.find((item) => item.oldTab === old);
    if (page) window.location.replace(page.path);
  }, []);
  return null;
}
