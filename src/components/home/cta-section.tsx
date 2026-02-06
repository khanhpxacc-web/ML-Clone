"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, TrendingUp, Shield, Headphones } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Đăng tin miễn phí",
    description: "Đăng tin bán/cho thuê bất động sản hoàn toàn miễn phí",
  },
  {
    icon: TrendingUp,
    title: "Tiếp cận khách hàng",
    description: "Hàng nghìn lượt xem mỗi ngày từ ngưởi mua thực sự",
  },
  {
    icon: Shield,
    title: "An toàn & Bảo mật",
    description: "Hệ thống bảo mật thông tin khách hàng tuyệt đối",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description: "Đội ngũ tư vấn viên hỗ trợ mọi lúc mọi nơi",
  },
];

export function CTASection() {
  return (
    <section className="py-16 bg-red-600">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bạn muốn bán/cho thuê bất động sản?
          </h2>
          <p className="text-red-100 text-lg mb-8">
            Đăng tin ngay hôm nay để tiếp cận hàng nghìn khách hàng tiềm năng
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-red-50 font-semibold px-8"
            >
              <Building2 className="h-5 w-5 mr-2" />
              Đăng tin miễn phí
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8"
            >
              Tìm hiểu thêm
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-white/20 rounded-xl flex items-center justify-center">
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-red-100 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
