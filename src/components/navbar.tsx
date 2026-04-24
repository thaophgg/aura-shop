// Đây là Client Component vì có tương tác của User
"use client";

import Link from "next/link";
import { ShoppingBag, User, Search } from "lucide-react"; // Cài: npm install lucide-react

export const Navbar = ({ children }: { children: React.ReactNode }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tighter">
          AURA SHOP
        </Link>

        {/* Menu chính */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/shop" className="hover:text-primary transition">
            Cửa hàng
          </Link>
          <Link href="/collections" className="hover:text-primary transition">
            Bộ sưu tập
          </Link>
          <Link href="/about" className="hover:text-primary transition">
            Về chúng tôi
          </Link>
        </nav>

        {/* Icons Action */}
        <div className="flex items-center gap-4">
          <button>
            <Search className="h-5 w-5" />
          </button>
          <button>
            <User className="h-5 w-5" />
          </button>
          <button className="relative">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-black text-[10px] text-white flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
