import { blogs } from "@/data/blogs";

export default async function BlogDetail({ params }) {
  const { slug } = await params;

  const blog = blogs.find(
    (item) => item.slug === slug
  );

  if (!blog) {
    return <h1>Blog not found</h1>;
  }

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