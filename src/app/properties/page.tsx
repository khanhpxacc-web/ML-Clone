"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { properties, propertyTypes, cities, priceRanges, areaRanges } from "@/data/mockData";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Map,
  SlidersHorizontal,
  X,
} from "lucide-react";

export default function PropertiesPage() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    transaction: searchParams.get("transaction") || "",
    type: searchParams.get("type") || "",
    city: searchParams.get("city") || "",
    price: searchParams.get("price") || "",
    area: searchParams.get("area") || "",
    keyword: searchParams.get("q") || "",
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (filters.transaction && property.transactionType !== filters.transaction) {
        return false;
      }
      if (filters.type && property.type !== filters.type) {
        return false;
      }
      if (filters.city && property.city !== filters.city) {
        return false;
      }
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        const matchTitle = property.title.toLowerCase().includes(keyword);
        const matchAddress = property.address.toLowerCase().includes(keyword);
        if (!matchTitle && !matchAddress) {
          return false;
        }
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Tìm kiếm bất động sản
          </h1>
          <p className="text-gray-500">
            Tìm thấy {filteredProperties.length} tin đăng phù hợp
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <aside
            className={`lg:w-72 flex-shrink-0 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5" />
                  Bộ lọc
                </h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden p-1 hover:bg-gray-100 rounded"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Transaction Type */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loại giao dịch
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setFilters({ ...filters, transaction: "" })
                    }
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      filters.transaction === ""
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Tất cả
                  </button>
                  <button
                    onClick={() =>
                      setFilters({ ...filters, transaction: "sale" })
                    }
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      filters.transaction === "sale"
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Mua bán
                  </button>
                  <button
                    onClick={() =>
                      setFilters({ ...filters, transaction: "rent" })
                    }
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      filters.transaction === "rent"
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Cho thuê
                  </button>
                </div>
              </div>

              {/* Property Type */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loại bất động sản
                </label>
                <select
                  value={filters.type}
                  onChange={(e) =>
                    setFilters({ ...filters, type: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Tất cả</option>
                  {propertyTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* City */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tỉnh/Thành phố
                </label>
                <select
                  value={filters.city}
                  onChange={(e) =>
                    setFilters({ ...filters, city: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Tất cả</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Khoảng giá
                </label>
                <select
                  value={filters.price}
                  onChange={(e) =>
                    setFilters({ ...filters, price: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Tất cả</option>
                  {priceRanges.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area Range */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Diện tích
                </label>
                <select
                  value={filters.area}
                  onChange={(e) =>
                    setFilters({ ...filters, area: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="">Tất cả</option>
                  {areaRanges.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                className="w-full bg-red-600 hover:bg-red-700"
                onClick={() =>
                  setFilters({
                    transaction: "",
                    type: "",
                    city: "",
                    price: "",
                    area: "",
                    keyword: "",
                  })
                }
              >
                Xóa bộ lọc
              </Button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search & Toolbar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Tìm theo từ khóa, địa điểm..."
                    className="pl-10"
                    value={filters.keyword}
                    onChange={(e) =>
                      setFilters({ ...filters, keyword: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setShowFilters(true)}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Lọc
                  </Button>
                  <div className="flex items-center border border-gray-200 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${
                        viewMode === "grid"
                          ? "bg-red-50 text-red-600"
                          : "text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${
                        viewMode === "list"
                          ? "bg-red-50 text-red-600"
                          : "text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded text-gray-500 hover:bg-gray-50">
                      <Map className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(filters.transaction ||
                filters.type ||
                filters.city ||
                filters.price ||
                filters.area) && (
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">Đang lọc:</span>
                  {filters.transaction && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full">
                      {filters.transaction === "sale" ? "Mua bán" : "Cho thuê"}
                      <button
                        onClick={() =>
                          setFilters({ ...filters, transaction: "" })
                        }
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  {filters.type && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full">
                      {propertyTypes.find((t) => t.id === filters.type)?.name}
                      <button
                        onClick={() => setFilters({ ...filters, type: "" })}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  {filters.city && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full">
                      {filters.city}
                      <button
                        onClick={() => setFilters({ ...filters, city: "" })}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Property Grid */}
            {filteredProperties.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <Search className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không tìm thấy kết quả
                </h3>
                <p className="text-gray-500 mb-4">
                  Vui lòng thử lại với bộ lọc khác
                </p>
                <Button
                  variant="outline"
                  onClick={() =>
                    setFilters({
                      transaction: "",
                      type: "",
                      city: "",
                      price: "",
                      area: "",
                      keyword: "",
                    })
                  }
                >
                  Xóa bộ lọc
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
