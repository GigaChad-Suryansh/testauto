import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { allVideos } from "@/data/mock";
import VideoPlayer from "@/components/VideoPlayer";
import ContentRow from "@/components/ContentRow";
import Navbar from "@/components/Navbar";

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  const video = allVideos.find((v) => v.id === id);

  if (!video) {
    notFound();
  }

  // Related videos = same category first, then others
  const related = allVideos
    .filter((v) => v.id !== video.id)
    .sort((a, b) => {
      if (a.category === video.category && b.category !== video.category) return -1;
      if (b.category === video.category && a.category !== video.category) return 1;
      return 0;
    })
    .slice(0, 12);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#141414] pt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          {/* Player */}
          <div className="mb-6">
            <VideoPlayer
              poster={video.backdrop || video.thumbnail}
              title={video.title}
            />
          </div>

          {/* Video info */}
          <div className="mb-10">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">{video.title}</h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-400 mb-4">
              <span className="text-white font-medium">{video.views} views</span>
              <span>•</span>
              <span>{video.uploadedAt}</span>
              <span>•</span>
              <span className="bg-zinc-800 px-2 py-0.5 rounded text-xs">
                {video.category}
              </span>
            </div>

            {/* Channel */}
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={video.channel.avatar}
                alt={video.channel.name}
                width={40}
                height={40}
                className="rounded-full"
              />
              <div>
                <p className="font-medium">{video.channel.name}</p>
                <p className="text-xs text-zinc-500">1.2M subscribers</p>
              </div>
              <button className="ml-4 bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-zinc-200 transition">
                Subscribe
              </button>
            </div>

            <p className="text-zinc-300 max-w-3xl leading-relaxed">{video.description}</p>
          </div>

          {/* Related */}
          <ContentRow title="Related Videos" videos={related} />
        </div>
      </main>
    </>
  );
}
