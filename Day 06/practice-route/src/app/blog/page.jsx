import React from "react";
import Link from "next/link";
const DUMMY_POSTS = [
  {
    id: "1",
    title: "Mastering Next.js File Routing",
  },
  {
    id: "2",
    title: "How Dynamic Routes Work",
  },
  {
    id: "3",
    title: "Why I love Layouts",
  },
];

export default function BlogPage() {
  return (
    <div>
      <h1>Our Blog Articles</h1>
      <ul className="leading-8">
        {DUMMY_POSTS.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="text-blue-500 underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
