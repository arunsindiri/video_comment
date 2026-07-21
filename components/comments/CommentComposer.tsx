"use client";

import { useState } from "react";
import type { CommentType } from "@/types";

interface CommentComposerProps {
  videoId: string;
  parentId?: string | null;
  onCommentCreated?: () => void;
}

export default function CommentComposer({
  videoId,
  parentId = null,
  onCommentCreated,
}: CommentComposerProps) {
  const [type, setType] = useState<CommentType>("text");
  const [textContent, setTextContent] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    let videoUrl: string | undefined;

    if (type === "video" && videoFile) {
      const formData = new FormData();
      formData.append("video", videoFile);

      const uploadRes = await fetch("/api/upload/video-comment", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();
      videoUrl = uploadData.url;
    }

    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        video_id: videoId,
        parent_comment_id: parentId,
        type,
        text_content: type === "text" ? textContent : null,
        video_url: type === "video" ? videoUrl : null,
      }),
    });

    setTextContent("");
    setVideoFile(null);
    setIsUploading(false);
    onCommentCreated?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setType("text")}
          className={`rounded px-3 py-1 text-sm ${
            type === "text"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Text
        </button>
        <button
          type="button"
          onClick={() => setType("video")}
          className={`rounded px-3 py-1 text-sm ${
            type === "video"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Video
        </button>
      </div>

      {type === "text" ? (
        <textarea
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
          placeholder="Add a comment..."
          rows={parentId ? 2 : 3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      ) : (
        <div>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-500 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
          />
          {videoFile && (
            <p className="mt-1 text-xs text-gray-500">
              Selected: {videoFile.name}
            </p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isUploading || (type === "text" && !textContent.trim())}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isUploading ? "Posting..." : "Comment"}
      </button>
    </form>
  );
}
