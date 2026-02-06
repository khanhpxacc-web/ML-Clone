"use client";

import { useState } from "react";
import { news } from "@/data/mockData";
import { NewsCard } from "@/components/property/news-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Newspaper, TrendingUp, Eye, Calendar } from "lucide-react";

const categories = [
  { id: "all", name: "Tất cả" },
  { id: "Thị trường", name: "Thị trường" },
  { id: "Phân tích", name: "Phân tích" },
  { id: "Pháp lý", name: "Pháp lý" },
  { id: "Hạ tầng", name: "Hạ tầng" },
  { id: "Dự án", name: "Dự án" },
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchKeyword, setSearchKeyword] = useState("");

  const filteredNews = news.filter((item) => {
    if (activeCategory !== "all" && item.category !== activeCategory) {
      return false;
    }
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      return (
        item.title.toLowerCase().includes(keyword) ||
        item.excerpt.toLowerCase().includes(keyword)
      );
    }
    return true;
  });

  const featuredNews = filteredNews[0];
  const otherNews = filteredNews.slice(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="warning" className="mb-4">
              <Newspaper className="h-3 w-3 mr-1" />
              Tin tức mới nhất
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Tin tức & Thị trường BĐS
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              Cập nhật thông tin mới nhất về thị trường bất động sản, 
              phân tích xu hướng và kiến thức hữu ích
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Tìm kiếm tin tức..."
                className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category.id
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {filteredNews.length > 0 ? (
          <>
            {/* Featured News */}
            {featuredNews && !searchKeyword && activeCategory === "all" && (
              <div className="mb-8">
                <NewsCard news={featuredNews} variant="featured" />
              </div>
            )}

            {/* News Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(searchKeyword || activeCategory !== "all"
                ? filteredNews
                : otherNews
              ).map((item) => (
                <NewsCard key={item.id} news={item} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Search className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Không tìm thấy tin tức
            </h3>
            <p className="text-gray-500 mb-4">
              Vui lòng thử lại với từ khóa khác
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setActiveCategory("all");
                setSearchKeyword("");
              }}
            >
              Xem tất cả
            </Button>
          </div>
        )}
      </div>

      {/* Newsletter */}
      <div className="bg-red-600 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              Đăng ký nhận tin
            </h2>
            <p className="text-red-100 mb-6">
              Nhận thông tin mới nhất về thị trường bất động sản qua email
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                placeholder="Nhập email của bạn"
                className="h-12 bg-white border-0"
              />
              <Button className="h-12 px-8 bg-gray-900 hover:bg-gray-800">
                Đăng ký
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
