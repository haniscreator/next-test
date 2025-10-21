import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import SyncUserToStrapi from "@/components/SyncUserToStrapi";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Car Showcase",
  description: "Modern Car CMS using Next.js + Strapi + Clerk",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${outfit.variable} font-sans bg-background text-foreground min-h-screen transition-colors`}
        >
          {/* 🌐 Global Navbar */}
          <Navbar />

          {/* 🔄 Sync logged-in Clerk user to Strapi */}
          <SyncUserToStrapi />

          {/* 🧱 Main content area */}
          <div className="pt-6">{children}</div>
        </body>
      </html>
    </ClerkProvider>
  );
}
