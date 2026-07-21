export default async function ChannelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center gap-4">
        <div className="h-20 w-20 rounded-full bg-gray-300" />
        <div>
          <h1 className="text-2xl font-bold">Channel Name</h1>
          <p className="text-sm text-gray-500">0 subscribers</p>
        </div>
      </div>
      <h2 className="mb-4 text-lg font-semibold">Videos</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <p className="text-gray-500">No videos yet.</p>
      </div>
    </div>
  );
}
