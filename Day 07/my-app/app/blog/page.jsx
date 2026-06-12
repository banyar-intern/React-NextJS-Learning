import React from "react";
import Card from "@/components/Card";
import { getPost } from "@/lib/posts";

export default async function Blog() {
  const posts = await getPost();
  return (
    <section className="grid gap-4">
        <Card posts={posts} />
    </section>
  );
}
