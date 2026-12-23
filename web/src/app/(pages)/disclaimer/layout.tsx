import type { Metadata } from "next";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/disclaimer/");

export default function DisclaimerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
