import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marccaiphe.com"),
  title: "Marc Caiphe — Senior Full-Stack Engineer",
  description:
    "Portfolio of Marc Caiphe, a Senior Full-Stack Engineer based in Durban, South Africa with 9+ years of experience building scalable, high-performance applications and leading backend teams.",
  openGraph: {
    title: "Marc Caiphe — Senior Full-Stack Engineer",
    description:
      "9+ years building scalable, high-performance applications and leading backend teams. Based in Durban, available remote.",
    images: ["/marc-portrait.png"],
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
