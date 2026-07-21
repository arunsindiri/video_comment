export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Search</h1>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search videos..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      <p className="text-gray-500">No results found.</p>
    </div>
  );
}
