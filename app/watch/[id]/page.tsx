import VideoPlayer from "@/components/video/VideoPlayer";
import CommentSection from "@/components/comments/CommentSection";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <VideoPlayer videoId={id} />
          <div className="mt-4">
            <h1 className="text-xl font-bold">Video Title</h1>
            <p className="mt-1 text-sm text-gray-500">Channel name · 0 views</p>
          </div>
        </div>
        <div>
          <CommentSection videoId={id} />
        </div>
      </div>
    </div>
  );
}
