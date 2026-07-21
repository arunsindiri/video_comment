"use client";

import { useState, useEffect, useCallback } from "react";
import type { CommentWithAuthor } from "@/types";
import { buildCommentTree } from "@/lib/utils";
import CommentComposer from "./CommentComposer";
import CommentThread from "./CommentThread";

interface CommentSectionProps {
  videoId: string;
}

export default function CommentSection({ videoId }: CommentSectionProps) {
  const [comments, setComments] = useState<CommentWithAuthor[]>([]);
  const [sortBy, setSortBy] = useState<"newest" | "timestamp">("newest");

  const fetchComments = useCallback(async () => {
    const res = await fetch(`/api/videos/${videoId}/comments`);
    const data = await res.json();
    setComments(data);
  }, [videoId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === "timestamp") {
      if (a.timestamp_seconds === null) return 1;
      if (b.timestamp_seconds === null) return -1;
      return (a.timestamp_seconds ?? 0) - (b.timestamp_seconds ?? 0);
    }
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  const topLevel = buildCommentTree(
    sortedComments.filter((c) => c.parent_comment_id === null)
  );

  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          {comments.length} Comment{comments.length !== 1 ? "s" : ""}
        </h2>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "newest" | "timestamp")}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="timestamp">By Timestamp</option>
        </select>
      </div>

      <CommentComposer videoId={videoId} onCommentCreated={fetchComments} />

      <div className="mt-6 space-y-1">
        {topLevel.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          topLevel.map((comment) => (
            <CommentThread
              key={comment.id}
              comment={comment}
              videoId={videoId}
              onRefresh={fetchComments}
            />
          ))
        )}
      </div>
    </div>
  );
}
