import Image from "next/image";
import Link from "next/link";
import { Play, Info } from "lucide-react";
import { Video } from "@/types";

interface HeroProps {
  video: Video;
}

export default function Hero({ video }: HeroProps) {
  return (
    <section className="relative w-full h-[56vw] max-h-[80vh] min-h-[400px] overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0">
        <Image
          src={video.backdrop || video.thumbnail}
          alt={video.title}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-end pb-16 md:pb-24 px-4 md:px-12">
        <div className="max-w-xl space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg">
            {video.title}
          </h1>

          <div className="flex items-center gap-3 text-sm text-zinc-300">
            <span className="text-green-400 font-semibold">{video.views} views</span>
            <span>•</span>
            <span>{video.uploadedAt}</span>
            <span>•</span>
            <span className="border border-zinc-500 px-1.5 py-0.5 text-xs rounded">
              {video.duration}
            </span>
          </div>

          <p className="text-sm md:text-base text-zinc-200 line-clamp-3 max-w-lg drop-shadow">
            {video.description}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <Link
              href={`/watch/${video.id}`}
              className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-2.5 rounded hover:bg-white/90 transition"
            >
              <Play className="w-5 h-5 fill-black" />
              Play
            </Link>

            <Link
              href={`/watch/${video.id}`}
              className="flex items-center gap-2 bg-zinc-600/70 text-white font-semibold px-6 py-2.5 rounded hover:bg-zinc-600/90 transition backdrop-blur-sm"
            >
              <Info className="w-5 h-5" />
              More Info
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
