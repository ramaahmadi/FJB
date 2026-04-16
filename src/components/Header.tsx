"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/authStore";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-primary">
            Forum Perumahan
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              Beranda
            </Link>
            <Link href="/marketplace" className="text-gray-700 hover:text-primary transition-colors">
              Marketplace
            </Link>
            {isAuthenticated && user?.role === "admin" && (
              <Link href="/admin" className="text-gray-700 hover:text-primary transition-colors">
                Admin Dashboard
              </Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">
                  Halo, <span className="font-semibold">{user?.name}</span>
                  {user?.role === "admin" && (
                    <span className="ml-2 bg-primary/10 text-primary px-2 py-1 rounded text-xs">Admin</span>
                  )}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Keluar
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Masuk
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Daftar
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
                Beranda
              </Link>
              <Link href="/marketplace" className="text-gray-700 hover:text-primary transition-colors">
                Marketplace
              </Link>
              {isAuthenticated && user?.role === "admin" && (
                <Link href="/admin" className="text-gray-700 hover:text-primary transition-colors">
                  Admin Dashboard
                </Link>
              )}
              {isAuthenticated ? (
                <>
                  <span className="text-sm text-gray-600">
                    Halo, <span className="font-semibold">{user?.name}</span>
                  </span>
                  <Button variant="outline" size="sm" onClick={handleLogout} className="w-full">
                    Keluar
                  </Button>
                </>
              ) : (
                <div className="flex gap-2 mt-2">
                  <Link href="/login" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Masuk
                    </Button>
                  </Link>
                  <Link href="/register" className="flex-1">
                    <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                      Daftar
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
