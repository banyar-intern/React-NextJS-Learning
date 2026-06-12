"use client";
import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      👍 Like {likes}
    </button>
  );
}