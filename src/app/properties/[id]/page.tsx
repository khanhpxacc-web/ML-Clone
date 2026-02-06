import { properties } from "@/data/mockData";
import { PropertyDetailClient } from "./client";

// Generate static params for all properties
export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id);
  return <PropertyDetailClient property={property} />;
}
