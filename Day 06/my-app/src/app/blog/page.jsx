import Link from "next/link";
import { blogs } from "@/data/blogs";

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Blog
      </h1>

      <div className="space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog.slug}
            className="border rounded-lg p-4"
          >
            <h2 className="text-2xl font-semibold">
              {blog.title}
            </h2>

            <Link
              href={`/blog/${blog.slug}`}
              className="text-blue-500"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}