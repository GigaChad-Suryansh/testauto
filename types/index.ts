export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  backdrop?: string;
  duration: string; // e.g. "12:34"
  views: string; // e.g. "1.2M"
  uploadedAt: string; // e.g. "2 weeks ago"
  channel: {
    name: string;
    avatar: string;
  };
  category: string;
  tags?: string[];
}

export interface Category {
  id: string;
  title: string;
  videos: Video[];
}
