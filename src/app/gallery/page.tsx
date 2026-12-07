"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Paintbrush, Search, X } from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { COMPANY_INFO, GalleryProject, SIGN_TYPES, SignCategorySlug } from "@/lib/vcg-data";
import { ProjectVisual } from "@/components/ProjectVisual";

export default function GalleryPage() {
  const { designVersion, projects } = useVcg();
  const isA = designVersion === "A";

  const [activeCategory, setActiveCategory] = useState<"all" | SignCategorySlug>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

  const filtered = useMemo(() => {
    return projects.filter((proj) => {
      const matchesCat = activeCategory === "all" || proj.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.location.toLowerCase().includes(q) ||
        proj.client.toLowerCase().includes(q) ||
        proj.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <div className={isA ? "bg-white py-14 text-slate-900" : "bg-[#f4f7fb] py-14 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase">
              {COMPANY_INFO.name} | Portfolio &amp; Fabrication Proof
            </span>
            <h1
              className={`mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl ${
                isA ? "font-display-a uppercase" : "font-display-b"
              }`}
            >
              Categorized Commercial &amp; Marine Gallery
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
              Explore completed channel and reverse channel letters, 170+ MPH monuments, LED
              digital signs, boat wraps, yacht lettering, and fleet graphics from {COMPANY_INFO.name}.
            </p>
          </div>
          <Link
            href="/customizer"
            className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800"
          >
            <Paintbrush className="h-4 w-4" />
            Design Your Sign
          </Link>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-bold transition ${
                activeCategory === "all"
                  ? "bg-blue-700 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              All Projects ({projects.length})
            </button>
            {SIGN_TYPES.filter((st) => projects.some((p) => p.category === st.slug)).map((st) => {
              const count = projects.filter((p) => p.category === st.slug).length;
              return (
                <button
                  key={st.slug}
                  type="button"
                  onClick={() => setActiveCategory(st.slug)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-bold transition ${
                    activeCategory === st.slug
                      ? "bg-blue-700 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {st.shortName} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, client, or title..."
              className="w-full rounded-md border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600"
            />
          </div>
        </div>

        {/* Project Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-lg border border-slate-200 bg-white p-12 text-center">
            <p className="text-sm font-medium text-slate-600">
              No sign projects matched your filter.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <div
                key={project.id}
                className={`group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/60 hover:shadow-xl ${
                  isA ? "rounded-sm" : "rounded-2xl"
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full cursor-pointer text-left"
                  >
                    <ProjectVisual project={project} className="h-56 w-full" />
                  </button>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded bg-blue-50 px-2.5 py-0.5 font-bold text-blue-700">
                        {project.categoryLabel}
                      </span>
                      <span className="text-slate-500">
                        <MapPin className="mr-1 inline h-3 w-3 text-blue-600" />
                        {project.location}
                      </span>
                    </div>
                    <h2 className="mt-3 text-base font-bold text-slate-950 transition-colors group-hover:text-blue-700">
                      {project.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer font-bold text-blue-700 hover:underline"
                  >
                    View Specs &amp; Photo
                  </button>
                  <Link
                    href={`/customizer?type=${project.category}`}
                    className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1.5 font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Paintbrush className="h-3 w-3" />
                    Similar Sign
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bright Architectural Lightbox / Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
            <div className="relative">
              <ProjectVisual project={selectedProject} className="h-64 w-full sm:h-72" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 rounded-full bg-white/95 p-1.5 text-slate-900 shadow hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded bg-blue-700 px-2.5 py-1 font-bold text-white">
                  {selectedProject.categoryLabel}
                </span>
                <span className="font-medium text-slate-500">
                  {selectedProject.location} | Completed {selectedProject.year}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-slate-950">{selectedProject.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {selectedProject.summary}
              </p>

              <div className="mt-5 grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-2">
                <div>
                  <div className="text-slate-500">Client</div>
                  <div className="mt-0.5 font-bold text-slate-950">{selectedProject.client}</div>
                </div>
                <div>
                  <div className="text-slate-500">Overall Dimensions</div>
                  <div className="mt-0.5 font-bold text-slate-950">
                    {selectedProject.dimensions}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Materials</div>
                  <div className="mt-0.5 font-bold text-slate-950">{selectedProject.materials}</div>
                </div>
                <div>
                  <div className="text-slate-500">Illumination</div>
                  <div className="mt-0.5 font-bold text-slate-950">
                    {selectedProject.illumination}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Close
                </button>
                <Link
                  href={`/customizer?type=${selectedProject.category}`}
                  className="inline-flex items-center gap-2 rounded bg-blue-700 px-5 py-2 text-xs font-bold text-white hover:bg-blue-800"
                >
                  <Paintbrush className="h-3.5 w-3.5" />
                  Customize a {selectedProject.categoryLabel} Sign
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
