import React from "react";
import Link from "next/link";

export default async function PostDetailPage({ params }) {
  const { id } = await params;
  return (
    <div>
      <h2>Blog Post Details</h2>
      <div className="p-4 bg-[#f4f4f4] rounded-md">
        <p>
          <strong>Viewing Post ID:</strong> {id}
        </p>
        <p>This content is loaded dynamically based on the URL parameter.</p>
      </div>
      <br />
      <Link href="/blog">Back to Blog List</Link>
    </div>
  );
}
