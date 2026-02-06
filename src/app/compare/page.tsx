"use client";

import Link from "next/link";
import Image from "next/image";
import { properties } from "@/data/mockData";
import { useCompare } from "@/context/compare-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatArea } from "@/lib/utils";
import {
  X,
  Scale,
  ArrowRight,
  Check,
  Bed,
  Bath,
  Maximize,
  MapPin,
  Phone,
} from "lucide-react";

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  const compareProperties = properties.filter((p) =>
    compareList.includes(p.id)
  );

  if (compareProperties.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <Scale className="h-10 w-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Chưa có bất động sản nào để so sánh
          </h1>
          <p className="text-gray-500 mb-6">
            Hãy thêm tối đa 3 bất động sản để so sánh chi tiết
          </p>
          <Link href="/properties">
            <Button className="bg-red-600 hover:bg-red-700">
              Tìm bất động sản
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const allFeatures = Array.from(
    new Set(compareProperties.flatMap((p) => p.features))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                So sánh bất động sản
              </h1>
              <p className="text-gray-500 mt-1">
                So sánh {compareProperties.length} bất động sản
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/properties">
                <Button variant="outline">Thêm bất động sản</Button>
              </Link>
              <Button variant="danger" onClick={clearCompare}>
                <X className="h-4 w-4 mr-2" />
                Xóa tất cả
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-4 bg-gray-50 border-b border-gray-200 min-w-[150px]">
                    Tiêu chí
                  </th>
                  {compareProperties.map((property) => (
                    <th
                      key={property.id}
                      className="p-4 border-b border-gray-200 min-w-[280px]"
                    >
                      <div className="relative">
                        <button
                          onClick={() => removeFromCompare(property.id)}
                          className="absolute -top-2 -right-2 p-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                        >
                          <X className="h-4 w-4 text-gray-500" />
                        </button>
                        <Link href={`/properties/${property.id}`}>
                          <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-3">
                            <Image
                              src={property.thumbnail}
                              alt={property.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-2 left-2">
                              <Badge
                                variant={
                                  property.transactionType === "rent"
                                    ? "info"
                                    : "success"
                                }
                              >
                                {property.transactionType === "rent"
                                  ? "Cho thuê"
                                  : "Bán"}
                              </Badge>
                            </div>
                          </div>
                          <h3 className="font-semibold text-gray-900 text-left line-clamp-2 hover:text-red-600 transition-colors">
                            {property.title}
                          </h3>
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Price */}
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    Giá
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4">
                      <span className="text-xl font-bold text-red-600">
                        {formatPrice(property.price)}
                        {property.transactionType === "rent" && (
                          <span className="text-sm text-gray-500 font-normal">
                            /tháng
                          </span>
                        )}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Area */}
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    Diện tích
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4">
                      <div className="flex items-center gap-2">
                        <Maximize className="h-4 w-4 text-gray-400" />
                        <span>{formatArea(property.area)}</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Bedrooms */}
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    Phòng ngủ
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4">
                      {property.bedrooms > 0 ? (
                        <div className="flex items-center gap-2">
                          <Bed className="h-4 w-4 text-gray-400" />
                          <span>{property.bedrooms} phòng</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Bathrooms */}
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    Phòng tắm
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4">
                      {property.bathrooms > 0 ? (
                        <div className="flex items-center gap-2">
                          <Bath className="h-4 w-4 text-gray-400" />
                          <span>{property.bathrooms} phòng</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Location */}
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    Vị trí
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                        <span className="text-sm">
                          {property.address}, {property.district},{" "}
                          {property.city}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Features */}
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50 align-top">
                    Tiện ích
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4 align-top">
                      <ul className="space-y-1">
                        {property.features.slice(0, 5).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                        {property.features.length > 5 && (
                          <li className="text-sm text-gray-400">
                            +{property.features.length - 5} tiện ích khác
                          </li>
                        )}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Contact */}
                <tr>
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    Liên hệ
                  </td>
                  {compareProperties.map((property) => (
                    <td key={property.id} className="p-4">
                      <div className="space-y-2">
                        <p className="font-medium text-gray-900">
                          {property.contactName}
                        </p>
                        <Button
                          size="sm"
                          className="w-full bg-red-600 hover:bg-red-700"
                        >
                          <Phone className="h-4 w-4 mr-2" />
                          {property.contactPhone}
                        </Button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
