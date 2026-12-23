import type { Metadata } from "next";

/**
 * Old address. `redirect()` cannot run on `output: "export"`, so this page
 * is a static fallback. Hostinger also 301s /verification/ in public/.htaccess.
 */
export const metadata: Metadata = {
  title: { absolute: "PrintVerify | PrintSahaj" },
  description: "PrintVerify now lives at /tools/artwork-verification/.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://printsahaj.com/tools/artwork-verification/" },
};

export default function VerificationRedirectPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <meta httpEquiv="refresh" content="0;url=/tools/artwork-verification/" />
      <h1 className="font-display text-display-lg font-bold text-primary">PrintVerify has moved</h1>
      <p className="mt-5 text-body-lg text-muted">
        This tool now lives at{" "}
        <a href="/tools/artwork-verification/" className="text-teal-700 hover:underline dark:text-teal-400">
          /tools/artwork-verification/
        </a>
        .
      </p>
    </div>
  );
}
