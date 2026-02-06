"use client";

import { useState } from "react";
import { projects } from "@/data/mockData";
import { ProjectCard } from "@/components/property/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  MapPin,
  Building2,
  Filter,
  SlidersHorizontal,
} from "lucide-react";

const statusFilters = [
  { id: "all", label: "Tất cả" },
  { id: "selling", label: "Đang mở bán" },
  { id: "coming_soon", label: "Sắp mở bán" },
  { id: "handed_over", label: "Đã bàn giao" },
];

const cityFilters = ["Tất cả", "TP. Hồ Chí Minh", "Hà Nội", "Đà Nẵng"];

export default function ProjectsPage() {
  const [activeStatus, setActiveStatus] = useState("all");
  const [activeCity, setActiveCity] = useState("Tất cả");
  const [searchKeyword, setSearchKeyword] = useState("");

  const filteredProjects = projects.filter((project) => {
    if (activeStatus !== "all" && project.status !== activeStatus) {
      return false;
    }
    if (activeCity !== "Tất cả" && project.city !== activeCity) {
      return false;
    }
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      return (
        project.name.toLowerCase().includes(keyword) ||
        project.developer.toLowerCase().includes(keyword) ||
        project.address.toLowerCase().includes(keyword)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-red-600 to-red-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Dự án bất động sản
            </h1>
            <p className="text-red-100 text-lg mb-8">
              Khám phá các dự án bất động sản hấp dẫn từ các chủ đầu tư uy tín
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Tìm kiếm dự án theo tên, chủ đầu tư, vị trí..."
                className="pl-12 h-14 bg-white border-0 text-gray-900 placeholder:text-gray-400"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Status Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <SlidersHorizontal className="h-5 w-5 text-gray-400 flex-shrink-0" />
              {statusFilters.map((status) => (
                <button
                  key={status.id}
                  onClick={() => setActiveStatus(status.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeStatus === status.id
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>

            <div className="hidden md:block w-px h-6 bg-gray-200" />

            {/* City Filter */}
            <div className="flex items-center gap-2 overflow-x-auto">
              <MapPin className="h-5 w-5 text-gray-400 flex-shrink-0" />
              {cityFilters.map((city) => (
                <button
                  key={city}
                  onClick={() => setActiveCity(city)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCity === city
                      ? "bg-red-50 text-red-600 border border-red-200"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Tìm thấy <span className="font-semibold text-gray-900">{filteredProjects.length}</span> dự án
          </p>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Search className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Không tìm thấy dự án
            </h3>
            <p className="text-gray-500 mb-4">
              Vui lòng thử lại với bộ lọc khác
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setActiveStatus("all");
                setActiveCity("Tất cả");
                setSearchKeyword("");
              }}
            >
              Xóa bộ lọc
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
