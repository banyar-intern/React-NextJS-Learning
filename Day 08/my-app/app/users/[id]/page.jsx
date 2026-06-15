import React from "react";

export default async function UserDetailPage({ params }) {
 const { id } = await params;
  return (
    <div>
      <h1 className="text-white">Detail Page {id}</h1>
    </div>
  );
}
