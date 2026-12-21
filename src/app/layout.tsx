import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tn29hub.vercel.app"),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  title: "TN29 Computers & Multi-Studio Hub | Technology • Creativity • Memories",
  description:
    "Delivering security engineering, tattoo artistry, and museum-grade archival memories in Marandahalli, Tamil Nadu.",
  openGraph: {
    type: "website",
    siteName: "TN29 Computers & Multi-Studio Hub",
    title: "TN29 Computers & Multi-Studio Hub | Technology • Creativity • Memories",
    description:
      "Delivering security engineering, tattoo artistry, and museum-grade archival memories in Marandahalli, Tamil Nadu.",
    url: "/",
    images: [
      {
        url: "https://images.openai.com/static-rsc-4/SMbhe8UEu7DCzm24UhAODMcazLSMy1_VZiSGJUq91b3Zd0qcl8LxOpKIEkcRVxpXwJQtuZ5g_TwVouC1K32C8H375BpFpJPFXGGqI2JcJmfqYFaA4yAdl7KHcGGooO-HrdyTUpW22m-wqtmjCkbM4cRItG8Ypvf2MmOSLxgTIvw?purpose=inline",
        width: 1200,
        height: 630,
        alt: "TN29 Computers & Multi-Studio Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TN29 Computers & Multi-Studio Hub",
    description:
      "Delivering security engineering, tattoo artistry, and museum-grade archival memories in Marandahalli, Tamil Nadu.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} scroll-smooth`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="font-body-default text-ink bg-background antialiased selection:bg-brand-orange selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "TN29 Computers & Multi-Studio Hub",
              description:
                "CCTV security surveillance engineering, Impressive Tattoo Studioz by Vijay, and Happy Frame archival photography & framing in Marandahalli, Tamil Nadu.",
              url: "https://tn29hub.com",
              telephone: "+916374904387",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Vellichandai Road, 4-Road Junction",
                addressLocality: "Marandahalli",
                addressRegion: "TN",
                postalCode: "636806",
                addressCountry: "IN",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "09:00",
                  closes: "20:30",
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
