"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import VideoGrid from "@/components/video/VideoGrid";
import AddVideoModal from "@/components/ui/AddVideoModal";

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const supabase = createClient();

  const fetchVideos = async () => {
    const res = await fetch("/api/videos");
    const data = await res.json();
    setVideos(data);
  };

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("users")
          .select("role")
          .eq("id", user.id)
          .single();
        if (data?.role === "admin") {
          setIsAdmin(true);
        }
      }
    };
    checkAdmin();
    fetchVideos();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Trending Videos</h1>
        {isAdmin && (
          <button
            onClick={() => setShowModal(true)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add Video
          </button>
        )}
      </div>
      <VideoGrid videos={videos} />
      <AddVideoModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onVideoAdded={fetchVideos}
      />
    </div>
  );
}
