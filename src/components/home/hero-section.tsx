"use client";

import { SearchBox } from "./search-box";
import { TrendingUp, Shield, Clock, Users } from "lucide-react";

const stats = [
  { label: "Tin đăng", value: "100K+", icon: TrendingUp },
  { label: "Ngưởi dùng", value: "500K+", icon: Users },
  { label: "Giao dịch/tháng", value: "10K+", icon: Shield },
  { label: "Dự án", value: "500+", icon: Clock },
];

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Tìm kiếm bất động sản
            <br />
            <span className="text-yellow-300">dễ dàng và nhanh chóng</span>
          </h1>
          <p className="text-lg md:text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Nền tảng bất động sản hàng đầu Việt Nam với hàng nghìn tin đăng mua bán, 
            cho thuê nhà đất và dự án mới nhất.
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-5xl mx-auto">
          <SearchBox />
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl"
            >
              <stat.icon className="h-8 w-8 mx-auto mb-2 text-yellow-300" />
              <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
              <div className="text-red-100 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
