"use client";

import Link from "next/link";
import { properties } from "@/data/mockData";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FeaturedProperties() {
  const featuredProperties = properties.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Bất động sản nổi bật
            </h2>
            <p className="text-gray-500">
              Những tin đăng được quan tâm nhiều nhất
            </p>
          </div>
          <Link
            href="/properties"
            className="hidden md:flex items-center gap-1 text-red-600 hover:text-red-700 font-medium"
          >
            Xem tất cả
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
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
