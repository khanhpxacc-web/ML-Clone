"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/favorites-context";
import { useCompare } from "@/context/compare-context";
import {
  Building2,
  Home,
  MapPin,
  Newspaper,
  Phone,
  Menu,
  X,
  Plus,
  User,
  Heart,
  Bell,
  Scale,
} from "lucide-react";

const mainNavItems = [
  { name: "Mua bán", href: "/properties?type=sale", icon: Home },
  { name: "Cho thuê", href: "/properties?type=rent", icon: Building2 },
  { name: "Dự án", href: "/projects", icon: MapPin },
  { name: "Tin tức", href: "/news", icon: Newspaper },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const { compareList } = useCompare();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      {/* Top Bar */}
      <div className="bg-red-600 text-white py-1.5">
        <div className="container mx-auto px-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              Hotline: 1900 1234
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Tải app Meey Land</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-red-100 transition-colors">
              Về chúng tôi
            </Link>
            <span className="hidden sm:inline">|</span>
            <Link href="/contact" className="hover:text-red-100 transition-colors hidden sm:inline">
              Liên hệ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-red-600 text-white p-1.5 rounded-lg">
              <Building2 className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-gray-900">MeeyLand</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {mainNavItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-1.5 px-4 py-2 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/favorites">
              <Button variant="ghost" size="sm" className="text-gray-700 relative">
                <Heart className="h-5 w-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Button>
            </Link>
            <Link href="/compare">
              <Button variant="ghost" size="sm" className="text-gray-700 relative">
                <Scale className="h-5 w-5" />
                {compareList.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                    {compareList.length}
                  </span>
                )}
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="text-gray-700">
              <Bell className="h-5 w-5" />
            </Button>
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-gray-700">
                <User className="h-5 w-5 mr-1.5" />
                Đăng nhập
              </Button>
            </Link>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-1.5" />
              Đăng tin
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col gap-2">
              {mainNavItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              ))}
              <hr className="my-2 border-gray-200" />
              <Link
                href="/favorites"
                className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Heart className="h-5 w-5" />
                Yêu thích
                {favorites.length > 0 && (
                  <span className="ml-auto w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <Link
                href="/compare"
                className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Scale className="h-5 w-5" />
                So sánh
                {compareList.length > 0 && (
                  <span className="ml-auto w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                    {compareList.length}
                  </span>
                )}
              </Link>
              <hr className="my-2 border-gray-200" />
              <Link
                href="/login"
                className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
              >
                <User className="h-5 w-5" />
                Đăng nhập
              </Link>
              <Button className="bg-red-600 hover:bg-red-700 mt-2">
                <Plus className="h-4 w-4 mr-1.5" />
                Đăng tin miễn phí
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
