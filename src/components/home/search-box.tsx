"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Search, Building2, MapPin, Tag } from "lucide-react";
import { propertyTypes, cities, priceRanges, areaRanges } from "@/data/mockData";

const transactionTypes = [
  { id: "all", name: "Tất cả" },
  { id: "sale", name: "Mua bán" },
  { id: "rent", name: "Cho thuê" },
];

export function SearchBox() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");
  const [searchParams, setSearchParams] = useState({
    keyword: "",
    city: "",
    type: "",
    price: "",
    area: "",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (activeTab !== "all") params.set("transaction", activeTab);
    if (searchParams.keyword) params.set("q", searchParams.keyword);
    if (searchParams.city) params.set("city", searchParams.city);
    if (searchParams.type) params.set("type", searchParams.type);
    if (searchParams.price) params.set("price", searchParams.price);
    if (searchParams.area) params.set("area", searchParams.area);

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6">
      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {transactionTypes.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Search Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="lg:col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Nhập từ khóa tìm kiếm..."
              className="pl-10 h-12"
              value={searchParams.keyword}
              onChange={(e) =>
                setSearchParams({ ...searchParams, keyword: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
            <select
              className="w-full h-12 pl-10 pr-8 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent appearance-none"
              value={searchParams.city}
              onChange={(e) =>
                setSearchParams({ ...searchParams, city: e.target.value })
              }
            >
              <option value="">Tất cả tỉnh/thành</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
            <select
              className="w-full h-12 pl-10 pr-8 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent appearance-none"
              value={searchParams.type}
              onChange={(e) =>
                setSearchParams({ ...searchParams, type: e.target.value })
              }
            >
              <option value="">Loại bất động sản</option>
              {propertyTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
            <select
              className="w-full h-12 pl-10 pr-8 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent appearance-none"
              value={searchParams.price}
              onChange={(e) =>
                setSearchParams({ ...searchParams, price: e.target.value })
              }
            >
              <option value="">Khoảng giá</option>
              {priceRanges.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <Button
            className="w-full h-12 bg-red-600 hover:bg-red-700 text-base font-semibold"
            onClick={handleSearch}
          >
            <Search className="h-5 w-5 mr-2" />
            Tìm kiếm
          </Button>
        </div>
      </div>

      {/* Additional Filters */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-4 items-center">
        <span className="text-sm text-gray-500">Bộ lọc thêm:</span>
        <select
          className="px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          value={searchParams.area}
          onChange={(e) =>
            setSearchParams({ ...searchParams, area: e.target.value })
          }
        >
          <option value="">Diện tích</option>
          {areaRanges.map((range) => (
            <option key={range.id} value={range.id}>
              {range.label}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
          <input type="checkbox" className="rounded border-gray-300 text-red-600 focus:ring-red-600" />
          Có video
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
          <input type="checkbox" className="rounded border-gray-300 text-red-600 focus:ring-red-600" />
          Chính chủ
        </label>
      </div>
    </div>
  );
}
