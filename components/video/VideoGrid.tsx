import Link from "next/link";

interface Video {
  id: string;
  youtube_video_id: string;
  title: string;
  created_at: string;
}

interface VideoGridProps {
  videos?: Video[];
}

export default function VideoGrid({ videos = [] }: VideoGridProps) {
  if (videos.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <p className="col-span-full text-center text-gray-500">
          No videos yet. Add one to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {videos.map((video) => (
        <Link key={video.id} href={`/watch/${video.id}`} className="group">
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-200">
            <img
              src={`https://img.youtube.com/vi/${video.youtube_video_id}/mqdefault.jpg`}
              alt={video.title}
              className="h-full w-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
          <h3 className="mt-2 text-sm font-medium line-clamp-2">{video.title}</h3>
        </Link>
      ))}
    </div>
  );
}
