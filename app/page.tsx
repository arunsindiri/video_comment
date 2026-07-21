import VideoGrid from "@/components/video/VideoGrid";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Trending Videos</h1>
      <VideoGrid />
    </div>
  );
}
