import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Luminary — Illuminate Your Creativity",
    template: "%s | Luminary",
  },
  description:
    "Platform AI all-in-one untuk kreator — asisten konten, alat storytelling, dan papan ideasi interaktif.",
  keywords: ["AI", "kreator", "konten", "storytelling", "ideasi", "Gemini"],
  openGraph: {
    title: "Luminary — Illuminate Your Creativity",
    description: "Platform AI all-in-one untuk kreator",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.variable} ${plusJakarta.variable} font-sans`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "500",
            },
            success: {
              iconTheme: { primary: "#6652f7", secondary: "#fff" },
            },
          }}
        />
      </body>
    </html>
  );
}
