"use client";

import { useState } from "react";
import type { CommentWithAuthor } from "@/types";
import CommentComposer from "./CommentComposer";

interface CommentThreadProps {
  comment: CommentWithAuthor;
  depth?: number;
  videoId: string;
  onRefresh?: () => void;
}

export default function CommentThread({
  comment,
  depth = 0,
  videoId,
  onRefresh,
}: CommentThreadProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showReply, setShowReply] = useState(false);
  const [likes, setLikes] = useState(comment.likes_count);

  const handleLike = async () => {
    await fetch(`/api/comments/${comment.id}/like`, { method: "POST" });
    setLikes((prev) => prev + 1);
  };

  const indentClass = depth > 0 ? "ml-8 border-l-2 border-gray-100 pl-4" : "";

  return (
    <div className={indentClass}>
      <div className="py-3">
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 flex-shrink-0 rounded-full bg-gray-300" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {comment.author?.username || "Anonymous"}
              </span>
            </div>

            <div className="mt-1">
              {comment.type === "text" ? (
                <p className="text-sm text-gray-800">{comment.text_content}</p>
              ) : (
                <video
                  src={comment.video_url || undefined}
                  controls
                  className="mt-1 max-w-sm rounded-lg"
                />
              )}
            </div>

            <div className="mt-2 flex items-center gap-4">
              <button
                onClick={handleLike}
                className="text-xs text-gray-500 hover:text-blue-600"
              >
                {likes > 0 ? `${likes} likes` : "Like"}
              </button>
              <button
                onClick={() => setShowReply(!showReply)}
                className="text-xs text-gray-500 hover:text-blue-600"
              >
                Reply
              </button>
              {comment.replies && comment.replies.length > 0 && (
                <button
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="text-xs text-gray-500 hover:text-blue-600"
                >
                  {isCollapsed
                    ? `Show ${comment.replies.length} replies`
                    : "Collapse"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showReply && (
        <div className="ml-11 py-2">
          <CommentComposer
            videoId={videoId}
            parentId={comment.id}
            onCommentCreated={() => {
              setShowReply(false);
              onRefresh?.();
            }}
          />
        </div>
      )}

      {!isCollapsed &&
        comment.replies?.map((reply) => (
          <CommentThread
            key={reply.id}
            comment={reply}
            depth={depth + 1}
            videoId={videoId}
            onRefresh={onRefresh}
          />
        ))}
    </div>
  );
}
