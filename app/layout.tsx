import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/allura";
import "./globals.css";

export const metadata: Metadata = {
  title: "SBN Design — Independent Creative Design Studio",
  description: "SBN Design is an independent creative design studio working across brand identity, graphics, and digital experiences.",
  icons: { icon: "/sbn-logo.webp.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
