"use client";

import Link from "next/link";
import { Building2, Facebook, Youtube, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  about: [
    { name: "Giới thiệu", href: "/about" },
    { name: "Tuyển dụng", href: "/careers" },
    { name: "Truyền thông", href: "/media" },
    { name: "Blog", href: "/blog" },
  ],
  support: [
    { name: "Hướng dẫn đăng tin", href: "/help/post" },
    { name: "Bảng giá dịch vụ", href: "/pricing" },
    { name: "Quy định sử dụng", href: "/terms" },
    { name: "Chính sách bảo mật", href: "/privacy" },
  ],
  contact: [
    { name: "Hotline: 1900 1234", href: "tel:19001234" },
    { name: "Email: contact@meeyland.com", href: "mailto:contact@meeyland.com" },
    { name: "Địa chỉ: 123 Nguyễn Văn A, Q.1, TP.HCM", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-red-600 text-white p-1.5 rounded-lg">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white">MeeyLand</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Nền tảng bất động sản hàng đầu Việt Nam, kết nối người mua và người bán một cách nhanh chóng, minh bạch.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* About Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Về MeeyLand</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-red-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hỗ trợ</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-red-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-red-500" />
                <span className="text-sm">1900 1234 (24/7)</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-red-500" />
                <span className="text-sm">contact@meeyland.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-red-500" />
                <span className="text-sm">
                  123 Nguyễn Văn A, Quận 1, TP. Hồ Chí Minh
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© 2026 MeeyLand. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/terms" className="hover:text-white transition-colors">
                Điều khoản
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Bảo mật
              </Link>
              <Link href="/sitemap" className="hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
