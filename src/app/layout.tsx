import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Workspace Designer | monis.rent",
  description:
    "Design your perfect remote work setup. Choose desks, chairs, and accessories for rent in Bali — delivered to your villa or coworking space.",
  keywords: ["office rental", "Bali coworking", "digital nomad", "desk rental", "monis.rent"],
  openGraph: {
    title: "Workspace Designer | monis.rent",
    description: "Build your dream remote workspace — delivered in Bali.",
    type: "website",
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
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} min-h-screen lg:h-full antialiased`}
    >
      <body className="min-h-screen lg:h-full lg:overflow-hidden bg-brand-900 text-text-primary font-sans">
        {children}
      </body>
    </html>
  );
}
