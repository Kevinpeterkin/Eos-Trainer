import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Eos Trainer", description: "Personal training client management" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
