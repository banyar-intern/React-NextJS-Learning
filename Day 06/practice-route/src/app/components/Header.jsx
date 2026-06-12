import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b-2 pb-4 border-solid border-b-cyan-500">
      <nav className="flex gap-15">
        <Link href="/">Home</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}
