import { cookies } from "next/headers";
import { Suspense } from "react";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import DealHeadlineBanner from "@/components/DealHeadlineBanner";
import MarqueeTicker from "@/components/MarqueeTicker";
import ScrollAnimationProvider from "@/components/ScrollAnimationProvider";
import { getSiteSettings, getProducts } from "@/lib/db";
import { translateProducts } from "@/lib/translations";
import { getProductSlug } from "@/lib/productPaths";
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: {
    default: "TheSevenSpice - Premium B2B Global Spice Logistics & Export",
    template: "%s | TheSevenSpice"
  },
  description: "Direct-from-source bulk spices, custom blending, and international wholesale solutions for gourmet retailers, food manufacturers, and distributors.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.thesevenspice.com"),
  verification: {
    google: "f9fm4urE0EURH8vtPZTz6KroBKZ0FWp3UN8sbGwOXSA",
  },
  openGraph: {
    title: "TheSevenSpice - Premium B2B Global Spice Logistics & Export",
    description: "Direct-from-source bulk spices, custom blending, and international wholesale solutions.",
    url: "/",
    siteName: "TheSevenSpice",
    images: [
      {
        url: "/images/logo/seven-spices-og.png",
        width: 1200,
        height: 630,
        alt: "Seven Spices"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=5", sizes: "any" },
      { url: "/favicon.png?v=5", type: "image/png", sizes: "512x512" },
      { url: "/android-chrome-192x192.png?v=5", type: "image/png", sizes: "192x192" },
      { url: "/android-chrome-512x512.png?v=5", type: "image/png", sizes: "512x512" }
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=5", sizes: "180x180", type: "image/png" }
    ],
    shortcut: ["/favicon.ico?v=5"]
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  }
};

export default async function RootLayout({ children }) {
  const cookieStore = cookies();
  const locale = cookieStore.get("locale")?.value || "en";
  const direction = locale === "ur" ? "rtl" : "ltr";

  const [settings, rawProducts] = await Promise.all([
    getSiteSettings(),
    getProducts(false)
  ]);

  const translatedProducts = translateProducts(rawProducts, locale);
  const searchProducts = translatedProducts
    .filter((p) => p.is_visible !== false)
    .map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category || "Spices",
      description: p.description || "",
      price_moq: p.price_moq || "",
      image_url: p.image_url || "/images/turmeric_mortar.png",
      slug: getProductSlug(p)
    }));

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.thesevenspice.com").replace(/\/+$/, "");
  const sameAsLinks = [
    settings?.social_linkedin,
    settings?.social_instagram,
    settings?.social_facebook,
    settings?.social_twitter,
    settings?.social_youtube,
  ].filter(Boolean);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TheSevenSpice",
    url: siteUrl,
    logo: `${siteUrl}/favicon.png`,
    email: settings?.business_email || "sales@thesevenspice.com",
    telephone: settings?.business_phone || "+92 3034838364",
    address: {
      "@type": "PostalAddress",
      streetAddress: settings?.business_address || "305 office 3rd floor civic centre, barket Market Garden town, Lahore",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TheSevenSpice",
    url: siteUrl,
  };

  return (
    <html lang={locale} dir={direction} className="light scroll-smooth">
      <body className="bg-background text-on-surface font-body-md antialiased min-h-screen flex flex-col selection:bg-primary/10 selection:text-primary">
        {/* Organization & WebSite Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Google Analytics 4 (GA4) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-JRJZM49ZG6"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-JRJZM49ZG6', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />

        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TS3G84HK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager Script */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-TS3G84HK');
            `,
          }}
        />

        <ScrollAnimationProvider />
        <DealHeadlineBanner settings={settings} />
        <Navbar locale={locale} initialProducts={searchProducts} />
        <MarqueeTicker settings={settings} />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer locale={locale} settings={settings} />
        <WhatsAppButton
          whatsappNumber={settings?.whatsapp_number}
          whatsappMessage={settings?.whatsapp_message}
          locale={locale}
        />
      </body>
    </html>
  );
}
