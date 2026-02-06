"use client";

import Image from "next/image";
import Link from "next/link";
import { Property } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatArea } from "@/lib/utils";
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Phone,
  Mail,
  Share2,
  Heart,
  Calendar,
  ChevronRight,
  Check,
} from "lucide-react";

interface PropertyDetailClientProps {
  property: Property | undefined;
}

export function PropertyDetailClient({ property }: PropertyDetailClientProps) {
  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Không tìm thấy bất động sản
          </h1>
          <p className="text-gray-500 mb-4">
            Tin đăng này không tồn tại hoặc đã bị xóa
          </p>
          <Link href="/properties">
            <Button>Quay lại danh sách</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isRent = property.transactionType === "rent";

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-red-600">
              Trang chủ
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/properties" className="text-gray-500 hover:text-red-600">
              Bất động sản
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 truncate max-w-[200px]">
              {property.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Gallery */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src={property.thumbnail}
                alt={property.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge
                  variant={isRent ? "info" : "success"}
                  className="text-sm font-semibold"
                >
                  {isRent ? "Cho thuê" : "Bán"}
                </Badge>
                {property.isFeatured && (
                  <Badge variant="warning" className="text-sm font-semibold">
                    Nổi bật
                  </Badge>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {property.images.slice(1, 3).map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden"
                >
                  <Image
                    src={image}
                    alt={`${property.title} - ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                <span className="text-gray-500 font-medium">
                  +{property.images.length - 3} ảnh
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {property.title}
              </h1>
              <div className="flex items-center text-gray-500 mb-4">
                <MapPin className="h-5 w-5 mr-2 text-red-600" />
                <span>
                  {property.address}, {property.district}, {property.city}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-gray-700">
                {property.bedrooms > 0 && (
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-gray-400" />
                    <span>{property.bedrooms} phòng ngủ</span>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-gray-400" />
                    <span>{property.bathrooms} phòng tắm</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Maximize className="h-5 w-5 text-gray-400" />
                  <span>{formatArea(property.area)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <span>Đăng ngày {new Date(property.createdAt).toLocaleDateString("vi-VN")}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Mô tả chi tiết
              </h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Đặc điểm nổi bật
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Vị trí
              </h2>
              <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-500">Bản đồ vị trí</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-gray-500 mb-1">Giá</p>
                <p className="text-3xl font-bold text-red-600">
                  {formatPrice(property.price)}
                  {isRent && (
                    <span className="text-lg text-gray-500 font-normal">/tháng</span>
                  )}
                </p>
              </div>

              {/* Contact Buttons */}
              <div className="space-y-3">
                <Button className="w-full bg-red-600 hover:bg-red-700 h-12 text-lg">
                  <Phone className="h-5 w-5 mr-2" />
                  {property.contactPhone}
                </Button>
                <Button variant="outline" className="w-full h-12">
                  <Mail className="h-5 w-5 mr-2" />
                  Gửi tin nhắn
                </Button>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-4">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Heart className="h-5 w-5 text-gray-600" />
                  <span className="text-sm text-gray-600">Lưu tin</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="h-5 w-5 text-gray-600" />
                  <span className="text-sm text-gray-600">Chia sẻ</span>
                </button>
              </div>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
                    <span className="text-xl font-bold text-red-600">
                      {property.contactName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {property.contactName}
                    </p>
                    <p className="text-sm text-gray-500">Ngưởi đăng tin</p>
                  </div>
                </div>
              </div>

              {/* Report */}
              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <button className="text-sm text-gray-400 hover:text-red-600 transition-colors">
                  Báo cáo tin đăng
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
