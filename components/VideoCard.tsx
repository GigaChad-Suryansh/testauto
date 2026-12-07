import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Video } from "@/types";

interface VideoCardProps {
  video: Video;
  priority?: boolean;
}

export default function VideoCard({ video, priority = false }: VideoCardProps) {
  return (
    <Link
      href={`/watch/${video.id}`}
      className="group relative flex-shrink-0 w-[240px] sm:w-[280px] md:w-[300px] transition-transform duration-300 ease-out hover:scale-105 hover:z-10"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-md overflow-hidden bg-zinc-900">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-80"
          sizes="(max-width: 640px) 240px, (max-width: 768px) 280px, 300px"
          priority={priority}
        />

        {/* Duration badge */}
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
          {video.duration}
        </span>

        {/* Play overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <Play className="w-6 h-6 text-white fill-white" />
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-2 px-0.5">
        <h3 className="text-sm font-medium line-clamp-2 leading-snug group-hover:text-white text-zinc-100">
          {video.title}
        </h3>
        <p className="text-xs text-zinc-400 mt-1">{video.channel.name}</p>
        <p className="text-xs text-zinc-500">
          {video.views} views • {video.uploadedAt}
        </p>
      </div>
    </Link>
  );
}
