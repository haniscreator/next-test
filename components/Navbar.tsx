"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Navbar() {
  const { isSignedIn } = useUser();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // ✅ Updated Car List path from /cars → /car-list
  const commonLinks = [
    { name: "Home", href: "/" },
    { name: "Car List", href: "/car-list" },
    { name: "Contact", href: "/contact" },
  ];

  const privateLinks = [{ name: "Upload New Car", href: "/upload" }];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
        {/* Left */}
        <div className="flex items-center space-x-8">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent"
          >
            CarShow
          </Link>

          <div className="hidden md:flex items-center space-x-5">
            {commonLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm font-medium transition"
              >
                {link.name}
              </Link>
            ))}

            {isSignedIn &&
              privateLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm font-medium transition"
                >
                  {link.name}
                </Link>
              ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="rounded-full"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>

          <Separator orientation="vertical" className="h-5" />

          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <SignInButton>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                Sign In
              </Button>
            </SignInButton>
          )}
        </div>
      </div>
    </nav>
  );
}
