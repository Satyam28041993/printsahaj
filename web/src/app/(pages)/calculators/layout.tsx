import type { Metadata } from "next";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/");

export default function CalculatorsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
