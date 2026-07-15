import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kimani Karaba | Fullstack Software Engineer & Cloud Specialist",
  description: "Architecting cloud-native systems that scale. Specialized in SaaS/PaaS, containerization, and advanced API design.",
  authors: [{ name: "Kimani Karaba" }],
  keywords: ["Kimani Karaba", "Fullstack Engineer", "Cloud Engineer", "SaaS Developer", "PaaS", "Docker", "AWS", "Nairobi", "Kenya", "Next.js", "TypeScript"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#0d0d0d] text-gray-100 font-sans antialiased selection:bg-[#00f5d4]/30 selection:text-[#00f5d4]">
        {children}
      </body>
    </html>
  );
}
