"use client";

import Link from "next/link";
import { projects } from "@/data/mockData";
import { ProjectCard } from "@/components/property/project-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FeaturedProjects() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Dự án nổi bật
            </h2>
            <p className="text-gray-500">
              Các dự án bất động sản hấp dẫn đang mở bán
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-1 text-red-600 hover:text-red-700 font-medium"
          >
            Xem tất cả
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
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
