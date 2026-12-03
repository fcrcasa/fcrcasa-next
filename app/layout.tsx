import type { Metadata } from "next";
import {
  Libre_Caslon_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import CookieBanner from "@/components/CookieBanner";
import MotionProvider from "@/components/MotionProvider";
import { JsonLd, buildLocalBusinessSchema } from "@/components/JsonLd";
import { GoogleTagManager } from "@next/third-parties/google";

const libreCaslon = Libre_Caslon_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-libre-caslon",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fcrcasa.it"),
  alternates: {
    canonical: "/",
  },
  title: "FCR Casa | Impresa Edile Bergamo — Costruzioni e Ristrutturazioni",
  description:
    "FCR Casa, impresa edile a Brignano Gera d'Adda (Bergamo) dal 2015. Ristrutturazioni chiavi in mano, nuove costruzioni e opere esterne in tutta la provincia. Sopralluogo gratuito.",
  authors: [{ name: "Lorenzo Fontana — FCR Casa" }],
  openGraph: {
    title: "FCR Casa | Impresa Edile Bergamo — Costruzioni e Ristrutturazioni",
    description:
      "Impresa edile a Bergamo e provincia dal 2015. Nuove costruzioni, ristrutturazioni chiavi in mano e opere esterne con unico interlocutore.",
    url: "https://fcrcasa.it",
    siteName: "FCR Casa",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "/images/hero-Yyv9pgbkxJuewnQb.jpg",
        width: 1200,
        height: 630,
        alt: "FCR Casa — Impresa Edile a Bergamo, Costruzioni e Ristrutturazioni",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FCR Casa | Impresa Edile Bergamo — Costruzioni e Ristrutturazioni",
    description:
      "Impresa edile a Bergamo e provincia dal 2015. Nuove costruzioni, ristrutturazioni chiavi in mano e opere esterne.",
    images: ["/images/hero-Yyv9pgbkxJuewnQb.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        {/* CONSENT MODE DEFAULT — sincrono prima di GTM */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        <JsonLd data={buildLocalBusinessSchema()} />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${libreCaslon.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased font-sans bg-stone-100 text-stone-900`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KLMM99LD"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <MotionProvider>
          <Header />
          <div id="main-content">{children}</div>
          <Footer />
          <MobileActionBar />
          <CookieBanner />
        </MotionProvider>

        <GoogleTagManager gtmId="GTM-KLMM99LD" />
      </body>
    </html>
  );
}
