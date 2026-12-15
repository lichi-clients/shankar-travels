import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getPublishedServices, getSiteSettings } from "@/lib/data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    default:
      "Shankar Travels | Cab, Tempo Traveller & Bus Hire in Madhurawada, Vizag",
    template: "%s | Shankar Travels Visakhapatnam",
  },
  description:
    "Private cab, SUV, Force Tempo Traveller, Urbania and AC tourist bus rentals in Madhurawada, Visakhapatnam (Vizag). Book Vizag local sightseeing & Araku Valley tour packages.",
  icons: {
    icon: "/media/brand/icon-192.png",
    apple: "/media/brand/icon-192.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <SiteHeader settings={settings} services={services} />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={settings} services={services} />
        <MobileStickyBar settings={settings} />
        <FloatingWhatsApp settings={settings} />
      </body>
    </html>
  );
}
