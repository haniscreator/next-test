"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images/logo-investree.png"
            alt="Investree Logo"
            width={140}
            height={40}
            priority
          />
        </Link>

        {/* Center: Menu items */}
        <nav className="hidden md:flex items-center space-x-8 text-[18px] font-light text-investree-black">
          <Link href="/about-us" className="hover:text-investree-green transition">
            เกี่ยวกับเรา
          </Link>
          <Link href="/work-system" className="hover:text-investree-green transition">
            ระบบงาน
          </Link>
          <Link href="/" className="hover:text-investree-green transition">
            ลงทุน
          </Link>
          <Link href="/faq" className="hover:text-investree-green transition">
            คำถามที่พบบ่อย
          </Link>
          <Link href="/news-list" className="hover:text-investree-green transition">
            ข่าวสาร
          </Link>
          <Link href="/blogs-list" className="hover:text-investree-green transition">
            Blog
          </Link>
        </nav>

        {/* Right: Language switch */}
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-gray-100">
            ไทย
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition">
            Eng
          </button>
        </div>
      </div>
    </header>
  );
}
