"use client";
import Link from "next/link";
import { useState } from "react";
export default function Card({ posts }) {
  const [search, setSearch] = useState("");
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <input
        type="text"
        placeholder="Search posts..."
        className="w-full border p-3 rounded-lg mb-6"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredPosts.slice(0, 5).map((post) => (
        <div
          key={post.id}
          className="bg-white border mb-5 rounded-xl p-5 shadow-sm hover:shadow-md transition duration-200 flex flex-col gap-3"
        >
          <div>
            <h2 className="text-lg font-bold text-gray-800 line-clamp-2">
              {post.title}
            </h2>

            <span className="text-xs text-gray-400">June 12, 2026</span>
          </div>

          <p className="text-gray-600 text-sm line-clamp-3">{post.body}</p>

          <div className="mt-auto flex items-center justify-between">
            <Link href={`/blog/${post.id}`}>
              <span className="text-blue-600 font-medium hover:underline">
                Read More →
              </span>
            </Link>
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
              Blog
            </span>
          </div>
        </div>
      ))}
      {filteredPosts.length === 0 && (
        <p className="text-gray-500 mt-4">No posts found 😢</p>
      )}
    </div>
  );
}
