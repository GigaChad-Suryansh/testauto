"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import VideoCard from "./VideoCard";
import { Video } from "@/types";

interface ContentRowProps {
  title: string;
  videos: Video[];
}

export default function ContentRow({ title, videos }: ContentRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!rowRef.current) return;
    const { clientWidth } = rowRef.current;
    const scrollAmount = direction === "left" ? -clientWidth * 0.8 : clientWidth * 0.8;
    rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  if (!videos.length) return null;

  return (
    <section className="relative group/row mb-10">
      <h2 className="text-xl md:text-2xl font-semibold mb-3 px-4 md:px-12">
        {title}
      </h2>

      <div className="relative">
        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-8 z-20 w-12 bg-black/50 hover:bg-black/70 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hidden md:flex"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        {/* Scrollable row */}
        <div
          ref={rowRef}
          className="flex gap-3 overflow-x-auto hide-scrollbar px-4 md:px-12 pb-4 scroll-smooth"
        >
          {videos.map((video, idx) => (
            <VideoCard key={video.id} video={video} priority={idx < 4} />
          ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-8 z-20 w-12 bg-black/50 hover:bg-black/70 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hidden md:flex"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </section>
  );
}
