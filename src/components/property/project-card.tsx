"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/data/mockData";
import { MapPin, Calendar, Building2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

const statusMap = {
  coming_soon: { label: "Sắp mở bán", variant: "warning" as const },
  selling: { label: "Đang mở bán", variant: "success" as const },
  handed_over: { label: "Đã bàn giao", variant: "default" as const },
};

export function ProjectCard({ project }: ProjectCardProps) {
  const status = statusMap[project.status];

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.thumbnail}
          alt={project.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <Badge variant={status.variant} className="text-xs font-semibold">
            {status.label}
          </Badge>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white/80 text-xs mb-1">{project.developer}</p>
          <h3 className="text-white font-bold text-lg line-clamp-1 group-hover:text-red-300 transition-colors">
            {project.name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="truncate">
            {project.address}, {project.district}, {project.city}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Building2 className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">{project.totalArea}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">{project.startDate}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex flex-wrap gap-1">
            {project.propertyTypes.slice(0, 2).map((type) => (
              <span
                key={type}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {type}
              </span>
            ))}
            {project.propertyTypes.length > 2 && (
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{project.propertyTypes.length - 2}
              </span>
            )}
          </div>
          <span className="text-red-600 font-semibold text-sm">
            {project.priceRange}
          </span>
        </div>
      </div>
    </div>
  );
}
