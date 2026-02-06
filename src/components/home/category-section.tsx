"use client";

import Link from "next/link";
import { propertyTypes } from "@/data/mockData";
import { Building2, Home, Castle, MapPin, Building, Store } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Home,
  Castle,
  MapPin,
  Building,
  Store,
};

export function CategorySection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Danh mục bất động sản
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Khám phá đa dạng loại hình bất động sản phù hợp với nhu cầu của bạn
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {propertyTypes.map((type) => {
            const Icon = iconMap[type.icon] || Building2;
            return (
              <Link
                key={type.id}
                href={`/properties?type=${type.id}`}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-red-200 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-red-50 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                  <Icon className="h-7 w-7 text-red-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                  {type.name}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
