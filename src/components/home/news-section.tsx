"use client";

import Link from "next/link";
import { news } from "@/data/mockData";
import { NewsCard } from "@/components/property/news-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function NewsSection() {
  const featuredNews = news[0];
  const otherNews = news.slice(1, 4);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Tin tức & Thị trường
            </h2>
            <p className="text-gray-500">
              Cập nhật thông tin mới nhất về thị trường bất động sản
            </p>
          </div>
          <Link
            href="/news"
            className="hidden md:flex items-center gap-1 text-red-600 hover:text-red-700 font-medium"
          >
            Xem tất cả
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NewsCard news={featuredNews} variant="featured" />
          <div className="space-y-4">
            {otherNews.map((item) => (
              <NewsCard key={item.id} news={item} variant="horizontal" />
            ))}
          </div>
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
            Xem tất cả
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
