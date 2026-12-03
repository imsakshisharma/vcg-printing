"use client";

import React from "react";
import Image from "next/image";
import { GalleryProject } from "@/lib/vcg-data";

export function ProjectVisual({
  project,
  className = "h-60 w-full",
}: {
  project: GalleryProject;
  className?: string;
}) {
  const src = project.imageDataUrl || project.imageUrl || "/images/hero-signage.jpg";
  const isDataUrl = src.startsWith("data:");

  return (
    <div className={`relative overflow-hidden bg-slate-100 select-none ${className}`}>
      {isDataUrl ? (
        <img
          src={src}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
      ) : (
        <Image
          src={src}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
      <div className="absolute top-3 right-3 rounded-sm bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-900 shadow-sm backdrop-blur-xs">
        {project.dimensions}
      </div>
    </div>
  );
}
