import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "The Chronicler Temple", description: "Personal training management workspace" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
