"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { News } from "@/data/mockData";
import { Eye, Calendar } from "lucide-react";

interface NewsCardProps {
  news: News;
  variant?: "default" | "horizontal" | "featured";
}

export function NewsCard({ news, variant = "default" }: NewsCardProps) {
  if (variant === "horizontal") {
    return (
      <div className="group flex gap-4 bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300 p-3">
        <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={news.thumbnail}
            alt={news.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex-1 min-w-0">
          <Badge variant="default" className="text-xs mb-2">
            {news.category}
          </Badge>
          <Link href={`/news/${news.id}`}>
            <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors text-sm">
              {news.title}
            </h3>
          </Link>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(news.createdAt).toLocaleDateString("vi-VN")}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {news.views.toLocaleString("vi-VN")}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "featured") {
    return (
      <div className="group relative rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="relative aspect-[16/9]">
          <Image
            src={news.thumbnail}
            alt={news.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <Badge variant="warning" className="mb-3">
            {news.category}
          </Badge>
          <Link href={`/news/${news.id}`}>
            <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-red-300 transition-colors mb-2">
              {news.title}
            </h3>
          </Link>
          <p className="text-gray-200 text-sm line-clamp-2 mb-3">{news.excerpt}</p>
          <div className="flex items-center gap-4 text-sm text-gray-300">
            <span>{news.author}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {news.views.toLocaleString("vi-VN")} lượt xem
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={news.thumbnail}
          alt={news.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="default" className="text-xs font-semibold">
            {news.category}
          </Badge>
        </div>
      </div>
      <div className="p-4">
        <Link href={`/news/${news.id}`}>
          <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
            {news.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{news.excerpt}</p>
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(news.createdAt).toLocaleDateString("vi-VN")}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            {news.views.toLocaleString("vi-VN")}
          </span>
        </div>
      </div>
    </div>
  );
}
