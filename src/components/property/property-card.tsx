"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatArea } from "@/lib/utils";
import { Property } from "@/data/mockData";
import { useFavorites } from "@/context/favorites-context";
import { useCompare } from "@/context/compare-context";
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Heart,
  Share2,
  Scale,
  Check,
} from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInCompare, addToCompare, removeFromCompare } = useCompare();
  const isRent = property.transactionType === "rent";
  const favorite = isFavorite(property.id);
  const inCompare = isInCompare(property.id);

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(property.id);
    } else {
      const success = addToCompare(property.id);
      if (!success) {
        alert(`Bạn chỉ có thể so sánh tối đa 3 bất động sản`);
      }
    }
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.thumbnail}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge
            variant={isRent ? "info" : "success"}
            className="text-xs font-semibold"
          >
            {isRent ? "Cho thuê" : "Bán"}
          </Badge>
          {property.isFeatured && (
            <Badge variant="warning" className="text-xs font-semibold">
              Nổi bật
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3 flex gap-1">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(property.id);
            }}
            className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors"
          >
            <Heart
              className={`h-4 w-4 ${
                favorite ? "fill-red-500 text-red-500" : "text-gray-600"
              }`}
            />
          </button>
          <button
            onClick={handleCompare}
            className={`p-2 rounded-full shadow-sm transition-colors ${
              inCompare
                ? "bg-red-600 text-white"
                : "bg-white/90 hover:bg-white text-gray-600"
            }`}
          >
            {inCompare ? (
              <Check className="h-4 w-4" />
            ) : (
              <Scale className="h-4 w-4" />
            )}
          </button>
          <button className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors">
            <Share2 className="h-4 w-4 text-gray-600" />
          </button>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1.5 bg-white/95 rounded-lg text-sm font-bold text-red-600 shadow-sm">
            {formatPrice(property.price)}
            {isRent ? "/tháng" : ""}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <Link href={`/properties/${property.id}`}>
          <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center text-gray-500 text-sm mb-3">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="truncate">
            {property.address}, {property.district}, {property.city}
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms} PN</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms} WC</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Maximize className="h-4 w-4" />
            <span>{formatArea(property.area)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-sm font-medium text-red-600">
                {property.contactName.charAt(0)}
              </span>
            </div>
            <span className="text-sm text-gray-600 truncate max-w-[100px]">
              {property.contactName}
            </span>
          </div>
          <span className="text-xs text-gray-400">
            {new Date(property.createdAt).toLocaleDateString("vi-VN")}
          </span>
        </div>
      </div>
    </div>
  );
}
