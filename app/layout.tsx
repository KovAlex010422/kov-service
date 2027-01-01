import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Snowfall from "@/src/components/Snowfall";
import ThemeToggle from "@/src/components/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.kov-service.vn.ua";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  alternates: {
    canonical: "/",
  },

  title: {
    default:
      "KOV Service | Електрика, сантехніка, опалення, автополив та ландшафтні роботи у Гайсині",
    template: "%s | KOV Service",
  },

  description:
    "Електрика, сантехніка, опалення, автополив та ландшафтні роботи у м. Гайсин та Вінницькій області.",

  keywords: [
    "електрик Гайсин",
    "сантехнік Гайсин",
    "опалення Гайсин",
    "автополив Гайсин",
    "кондиціонери Гайсин",
    "вентиляція Гайсин",
    "догляд за садом Гайсин",
    "обрізка дерев Гайсин",
    "підстригання газону Гайсин",
    "вичесування газону Гайсин",
    "підживлення газону Гайсин",
    "підстригання живоплоту Гайсин",
    "ландшафтні роботи Гайсин",
    "ландшафтний дизайн Гайсин",
    "інженерні мережі Гайсин",
    "майстер на годину Гайсин",
    "майстер на дім Гайсин",
    "KOV Service",
    "КОВ Сервіс",
    "електрик Ладижин",
    "сантехнік Ладижин",
    "опалення Ладижин",
    "автополив Ладижин",
    "кондиціонери Ладижин",
    "вентиляція Ладижин",
    "догляд за садом Ладижин",
    "обрізка дерев Ладижин",
    "підстригання газону Ладижин",
    "вичесування газону Ладижин",
    "підживлення газону Ладижин",
    "підстригання живоплоту Ладижин",
    "ландшафтні роботи Ладижин",
    "ландшафтний дизайн Ладижин",
    "інженерні мережі Ладижин",
    "майстер на годину Ладижин",
    "майстер на дім Ладижин",

    "електрик Умань",
    "сантехнік Умань",
    "опалення Умань",
    "автополив Умань",
    "кондиціонери Умань",
    "вентиляція Умань",
    "догляд за садом Умань",
    "обрізка дерев Умань",
    "підстригання газону Умань",
    "вичесування газону Умань",
    "підживлення газону Умань",
    "підстригання живоплоту Умань",
    "ландшафтні роботи Умань",
    "ландшафтний дизайн Умань",
    "інженерні мережі Умань",
    "майстер на годину Умань",
    "майстер на дім Умань",

    "електрик Немирів",
    "сантехнік Немирів",
    "опалення Немирів",
    "автополив Немирів",
    "кондиціонери Немирів",
    "вентиляція Немирів",
    "догляд за садом Немирів",
    "обрізка дерев Немирів",
    "підстригання газону Немирів",
    "вичесування газону Немирів",
    "підживлення газону Немирів",
    "підстригання живоплоту Немирів",
    "ландшафтні роботи Немирів",
    "ландшафтний дизайн Немирів",
    "інженерні мережі Немирів",
    "майстер на годину Немирів",
    "майстер на дім Немирів",

    "електрик Вінниця",
    "сантехнік Вінниця",
    "опалення Вінниця",
    "автополив Вінниця",
    "кондиціонери Вінниця",
    "вентиляція Вінниця",
    "догляд за садом Вінниця",
    "обрізка дерев Вінниця",
    "підстригання газону Вінниця",
    "вичесування газону Вінниця",
    "підживлення газону Вінниця",
    "підстригання живоплоту Вінниця",
    "ландшафтні роботи Вінниця",
    "ландшафтний дизайн Вінниця",
    "інженерні мережі Вінниця",
    "майстер на годину Вінниця",
    "майстер на дім Вінниця",
  ],

  openGraph: {
    title: "KOV Service | Дім • Сад • Сервіс у Гайсині",
    description:
      "Електрика, сантехніка, опалення, автополив та ландшафтні роботи у м. Гайсин та Вінницькій області.",
    url: SITE_URL,
    siteName: "KOV Service",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KOV Service — Електрика, сантехніка, опалення та ландшафтні роботи",
      },
    ],
    type: "website",
    locale: "uk_UA",
  },

  twitter: {
    card: "summary_large_image",
    title: "KOV Service | Дім • Сад • Сервіс у Гайсині",
    description:
      "Електрика, сантехніка, опалення, автополив та ландшафтні роботи у м. Гайсин та Вінницькій області.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KOV Service",
    image: `${SITE_URL}/og-image.jpg`,
    "@id": `${SITE_URL}/#business`,
    url: SITE_URL,
    telephone: "+380937456123",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Гайсин",
      addressRegion: "Вінницька область",
      addressCountry: "UA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 48.8105,
      longitude: 29.3878,
    },
    openingHoursSpecification: {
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
      opens: "08:00",
      closes: "20:00",
    },
    areaServed: [
      { "@type": "AdministrativeArea", "name": "Гайсин" },
      { "@type": "AdministrativeArea", "name": "Ладижин" },
      { "@type": "AdministrativeArea", "name": "Вінницька область" },
    ],
  };

  return (
    <html
      lang="uk"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <Snowfall count={40} />
        <div className="fixed right-4 top-4 z-[60]">
          <ThemeToggle />
        </div>
        {children}
      </body>
    </html>
  );
}