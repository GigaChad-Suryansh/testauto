import Hero from "@/components/Hero";
import ContentRow from "@/components/ContentRow";
import Navbar from "@/components/Navbar";
import { categories, heroVideo } from "@/data/mock";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#141414]">
        <Hero video={heroVideo} />

        <div className="relative z-10 -mt-16 md:-mt-24 pb-16 space-y-2">
          {categories.map((category) => (
            <ContentRow
              key={category.id}
              title={category.title}
              videos={category.videos}
            />
          ))}
        </div>
      </main>
    </>
  );
}
