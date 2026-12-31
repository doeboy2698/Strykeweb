import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StrykeWeb | Websites for Mississauga & Brampton businesses",
    template: "%s | StrykeWeb",
  },
  description:
    "StrykeWeb builds fast, mobile-friendly websites for Mississauga and Brampton small businesses — trades, barbershops, salons, clinics, and local restaurants. Founded by Doubra Jeibor.",
  openGraph: {
    title: "StrykeWeb",
    description:
      "Fast, mobile-friendly websites for Mississauga and Brampton small businesses.",
    locale: "en_CA",
    type: "website",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body className={`${manrope.variable} ${fraunces.variable} antialiased`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
