"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Users,
  Target,
  Award,
  TrendingUp,
  Shield,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const stats = [
  { value: "500K+", label: "Ngưởi dùng", icon: Users },
  { value: "100K+", label: "Tin đăng", icon: Building2 },
  { value: "50+", label: "Tỉnh thành", icon: MapPin },
  { value: "99%", label: "Khách hàng hài lòng", icon: Award },
];

const values = [
  {
    icon: Target,
    title: "Tầm nhìn",
    description:
      "Trở thành nền tảng bất động sản số 1 Việt Nam, kết nối ngưởi mua và ngưởi bán một cách minh bạch, hiệu quả.",
  },
  {
    icon: Shield,
    title: "Uy tín",
    description:
      "Cam kết cung cấp thông tin chính xác, xác thực mọi tin đăng để đảm bảo quyền lợi của khách hàng.",
  },
  {
    icon: TrendingUp,
    title: "Đổi mới",
    description:
      "Không ngừng cải tiến công nghệ để mang đến trải nghiệm tìm kiếm bất động sản tốt nhất.",
  },
];

const team = [
  {
    name: "Nguyễn Văn A",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
  },
  {
    name: "Trần Thị B",
    role: "COO",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
  },
  {
    name: "Lê Văn C",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
  },
  {
    name: "Phạm Thị D",
    role: "Head of Marketing",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Về MeeyLand
            </h1>
            <p className="text-xl text-red-100 leading-relaxed">
              Nền tảng bất động sản hàng đầu Việt Nam, kết nối ngưởi mua và ngưởi bán 
              một cách nhanh chóng, minh bạch và hiệu quả.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 bg-gray-50 rounded-xl"
              >
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-red-600" />
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Câu chuyện của chúng tôi
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  MeeyLand được thành lập vào năm 2019 với sứ mệnh thay đổi cách 
                  ngưởi Việt Nam tìm kiếm và giao dịch bất động sản. Xuất phát từ 
                  nhận thấy những khó khăn trong việc tìm kiếm thông tin nhà đất 
                  minh bạch, chúng tôi đã xây dựng một nền tảng kết nối trực tiếp 
                  ngưởi bán và ngưởi mua.
                </p>
                <p>
                  Sau hơn 5 năm phát triển, MeeyLand đã trở thành địa chỉ tin cậy 
                  của hàng nghìn khách hàng trên cả nước. Chúng tôi tự hào đã giúp 
                  hàng chục nghìn giao dịch bất động sản thành công, mang lại 
                  giá trị thực cho cộng đồng.
                </p>
                <p>
                  Với đội ngũ nhân sự giàu kinh nghiệm và công nghệ tiên tiến, 
                  MeeyLand cam kết tiếp tục đổi mới để mang đến những trải nghiệm 
                  tốt nhất cho ngưởi dùng.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
                  alt="MeeyLand Office"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-red-600 text-white p-6 rounded-xl">
                <div className="text-4xl font-bold">5+</div>
                <div className="text-red-100">Năm kinh nghiệm</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Những nguyên tắc định hướng mọi hoạt động của chúng tôi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-red-100 rounded-xl flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Đội ngũ lãnh đạo
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Những ngưởi dẫn dắt MeeyLand với tầm nhìn và kinh nghiệm
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-gray-900">{member.name}</h3>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-red-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <h2 className="text-3xl font-bold mb-4">
                  Liên hệ với chúng tôi
                </h2>
                <p className="text-red-100 mb-6">
                  Bạn có câu hỏi hoặc cần hỗ trợ? Đừng ngần ngại liên hệ với 
                  đội ngũ của chúng tôi.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-red-200" />
                    <span>1900 1234</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-red-200" />
                    <span>contact@meeyland.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-red-200" />
                    <span>123 Nguyễn Văn A, Q.1, TP.HCM</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4">Gửi tin nhắn</h3>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Họ tên"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                  <textarea
                    placeholder="Nội dung"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-600 resize-none"
                  />
                  <Button className="w-full bg-red-600 hover:bg-red-700">
                    Gửi tin nhắn
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
