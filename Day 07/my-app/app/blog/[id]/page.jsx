import LikeButton from "@/components/LikeButton";
import React from "react";

export default async function BlogDetail({ params }) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    return <h1>Post not found</h1>;
  }
  const data = await res.json();
  return (
    <main className="min-h-screen py-10 px-4">
      <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="h-60 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center px-6">
            {data.title}
          </h1>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8 border-b pb-6">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
              B
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">Banyar</h3>
              <p className="text-sm text-gray-500">
                Published on June 12, 2026
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-8 text-lg">{data.body}</p>

            <p className="mt-6 text-gray-700 leading-8">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              consequatur nemo officiis aspernatur placeat voluptate illum
              possimus omnis. Doloremque saepe necessitatibus exercitationem
              expedita deserunt voluptatibus laboriosam voluptas animi quas
              adipisci.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm">
              Next.js
            </span>

            <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm">
              React
            </span>

            <span className="px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm">
              Tailwind CSS
            </span>
          </div>

          <div className="mt-10 flex gap-4">
            <LikeButton />

            <button className="px-5 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
              🔖 Bookmark
            </button>
          </div>
        </div>
      </article>
    </main>
  );
}
