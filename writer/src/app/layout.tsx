import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
export const metadata: Metadata = { title: { default: "Writer — Share your stories", template: "%s | Writer" }, description: "A space to write, publish and share your stories." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body><SiteHeader/><main className="max-w-6xl mx-auto px-4 py-8">{children}</main></body></html>;
}
