"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, ShoppingBag, Plus, User, LayoutDashboard } from "lucide-react";
import { useAuthStore } from "@/lib/authStore";

export default function MobileNav() {
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuthStore();

  const navItems = [
    { href: "/", icon: Home, label: "Beranda", show: true },
    { href: "/marketplace", icon: ShoppingBag, label: "Marketplace", show: true },
    { href: "/marketplace", icon: Plus, label: "Jual", show: true },
    { href: isAuthenticated ? "/admin" : "/login", icon: isAuthenticated && user?.role === "admin" ? LayoutDashboard : User, label: isAuthenticated ? user?.role === "admin" ? "Admin" : "Akun" : "Masuk", show: true },
  ];

  // Don't show mobile nav on login/register pages
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item, index) => (
          item.show && (
            <Link
              key={`${item.href}-${index}`}
              href={item.href}
              className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition-colors ${
                pathname === item.href
                  ? "text-primary bg-primary/5"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Link>
          )
        ))}
      </div>
    </nav>
  );
}
