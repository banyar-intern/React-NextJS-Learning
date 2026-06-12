import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";

export default function BlogDetail({
  params
}) {
  const blog = blogs.find(
    (item) => item.slug === params.slug
  );

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold">
        {blog.title}
      </h1>

      <p className="mt-6">
        {blog.content}
      </p>
    </div>
  );
}