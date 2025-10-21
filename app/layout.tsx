import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import { Outfit } from "next/font/google";
import { UserProvider } from "@/components/UserContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Car Showcase",
  description: "Modern Car CMS using Next.js + Strapi + Clerk",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${outfit.variable} font-sans bg-background text-foreground min-h-screen transition-colors`}>
          <UserProvider>
            <Navbar />
            <div className="pt-6">{children}</div>
          </UserProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
