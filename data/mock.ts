import { Category, Video } from "@/types";

// Using high-quality placeholder images from picsum + some reliable sources
const makeThumb = (id: number, w = 640, h = 360) =>
  `https://picsum.photos/seed/ta-${id}/${w}/${h}`;

const makeAvatar = (id: number) =>
  `https://i.pravatar.cc/150?img=${id}`;

export const allVideos: Video[] = [
  {
    id: "v1",
    title: "Building a Netflix Clone with Next.js 16",
    description:
      "Learn how to create a stunning Netflix-style interface from scratch using the latest Next.js features, Tailwind CSS, and modern React patterns.",
    thumbnail: makeThumb(1),
    backdrop: makeThumb(1, 1920, 1080),
    duration: "24:18",
    views: "1.4M",
    uploadedAt: "3 days ago",
    channel: { name: "CodeWithSuryansh", avatar: makeAvatar(11) },
    category: "Programming",
    tags: ["nextjs", "react", "tailwind"],
  },
  {
    id: "v2",
    title: "The Future of AI Agents in 2026",
    description:
      "A deep dive into autonomous AI agents, multi-agent systems, and how they are reshaping software development.",
    thumbnail: makeThumb(2),
    backdrop: makeThumb(2, 1920, 1080),
    duration: "18:42",
    views: "892K",
    uploadedAt: "1 week ago",
    channel: { name: "AI Frontier", avatar: makeAvatar(12) },
    category: "Technology",
  },
  {
    id: "v3",
    title: "Cinematic Drone Shots - Iceland",
    description: "Breathtaking 4K drone footage over the glaciers, volcanoes and black sand beaches of Iceland.",
    thumbnail: makeThumb(3),
    backdrop: makeThumb(3, 1920, 1080),
    duration: "11:05",
    views: "3.1M",
    uploadedAt: "2 weeks ago",
    channel: { name: "SkyLens", avatar: makeAvatar(13) },
    category: "Travel",
  },
  {
    id: "v4",
    title: "Mastering Tailwind CSS v4",
    description: "Everything new in Tailwind CSS v4 and how to build beautiful UIs faster than ever.",
    thumbnail: makeThumb(4),
    duration: "32:10",
    views: "456K",
    uploadedAt: "5 days ago",
    channel: { name: "UI Masters", avatar: makeAvatar(14) },
    category: "Programming",
  },
  {
    id: "v5",
    title: "Late Night Lo-fi Mix",
    description: "Chill beats to study, code or relax to. 2 hours of continuous lo-fi hip hop.",
    thumbnail: makeThumb(5),
    duration: "2:01:33",
    views: "8.7M",
    uploadedAt: "1 month ago",
    channel: { name: "Chillhop Music", avatar: makeAvatar(15) },
    category: "Music",
  },
  {
    id: "v6",
    title: "Why Most Startups Fail (And How to Avoid It)",
    description: "Hard lessons from 50+ failed startups and the patterns that actually work.",
    thumbnail: makeThumb(6),
    duration: "27:55",
    views: "1.1M",
    uploadedAt: "4 days ago",
    channel: { name: "Startup School", avatar: makeAvatar(16) },
    category: "Business",
  },
  {
    id: "v7",
    title: "React Server Components Explained",
    description: "A practical mental model for RSC, streaming, and when to use Server vs Client Components.",
    thumbnail: makeThumb(7),
    duration: "19:28",
    views: "672K",
    uploadedAt: "6 days ago",
    channel: { name: "CodeWithSuryansh", avatar: makeAvatar(11) },
    category: "Programming",
  },
  {
    id: "v8",
    title: "Tokyo Street Food Tour 2026",
    description: "Exploring the best street food in Shibuya, Shinjuku and hidden alleyways.",
    thumbnail: makeThumb(8),
    duration: "15:40",
    views: "2.3M",
    uploadedAt: "1 week ago",
    channel: { name: "Food Nomad", avatar: makeAvatar(17) },
    category: "Food",
  },
  {
    id: "v9",
    title: "System Design for Beginners",
    description: "Learn how to design scalable systems from the ground up with real-world examples.",
    thumbnail: makeThumb(9),
    duration: "41:12",
    views: "980K",
    uploadedAt: "2 weeks ago",
    channel: { name: "ByteByteGo", avatar: makeAvatar(18) },
    category: "Programming",
  },
  {
    id: "v10",
    title: "Midnight City Drive - 4K",
    description: "Atmospheric night drive through neon-lit city streets. Perfect background video.",
    thumbnail: makeThumb(10),
    duration: "1:12:00",
    views: "4.5M",
    uploadedAt: "3 weeks ago",
    channel: { name: "Night Cruiser", avatar: makeAvatar(19) },
    category: "Travel",
  },
  {
    id: "v11",
    title: "TypeScript Pro Tips 2026",
    description: "Advanced TypeScript patterns that will make your code safer and more expressive.",
    thumbnail: makeThumb(11),
    duration: "22:07",
    views: "510K",
    uploadedAt: "3 days ago",
    channel: { name: "TypeScript Weekly", avatar: makeAvatar(20) },
    category: "Programming",
  },
  {
    id: "v12",
    title: "The Psychology of Product Design",
    description: "How the best products manipulate attention, emotion and habit formation.",
    thumbnail: makeThumb(12),
    duration: "16:33",
    views: "734K",
    uploadedAt: "5 days ago",
    channel: { name: "Design Mind", avatar: makeAvatar(21) },
    category: "Design",
  },
];

export const categories: Category[] = [
  {
    id: "trending",
    title: "Trending Now",
    videos: allVideos.slice(0, 8),
  },
  {
    id: "programming",
    title: "Programming",
    videos: allVideos.filter((v) => v.category === "Programming"),
  },
  {
    id: "continue",
    title: "Continue Watching",
    videos: [allVideos[0], allVideos[4], allVideos[2], allVideos[6]],
  },
  {
    id: "travel",
    title: "Travel & Adventure",
    videos: allVideos.filter((v) => v.category === "Travel" || v.category === "Food"),
  },
  {
    id: "music",
    title: "Music & Chill",
    videos: allVideos.filter((v) => v.category === "Music" || v.id === "v10"),
  },
  {
    id: "tech",
    title: "Technology & Future",
    videos: allVideos.filter((v) =>
      ["Technology", "Business", "Design"].includes(v.category)
    ),
  },
];

export const heroVideo = allVideos[0];
