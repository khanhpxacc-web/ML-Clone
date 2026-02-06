"use client";

import Link from "next/link";
import { properties } from "@/data/mockData";
import { useFavorites } from "@/context/favorites-context";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites();

  const favoriteProperties = properties.filter((p) =>
    favorites.includes(p.id)
  );

  if (favoriteProperties.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
            <Heart className="h-10 w-10 text-red-500 fill-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Chưa có bất động sản yêu thích
          </h1>
          <p className="text-gray-500 mb-6">
            Hãy lưu những bất động sản bạn quan tâm để xem lại sau
          </p>
          <Link href="/properties">
            <Button className="bg-red-600 hover:bg-red-700">
              Khám phá bất động sản
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Bất động sản yêu thích
              </h1>
              <p className="text-gray-500 mt-1">
                Bạn có {favoriteProperties.length} bất động sản đã lưu
              </p>
            </div>
            <Button variant="outline" onClick={clearFavorites} className="text-red-600 border-red-600 hover:bg-red-50">
              Xóa tất cả
            </Button>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
}
