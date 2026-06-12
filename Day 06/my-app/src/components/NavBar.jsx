import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 bg-white shadow">
      <div className="max-w-6xl mx-auto p-4 flex justify-between">
        <h1 className="font-bold text-xl">
          Portfolio
        </h1>

        <div className="flex gap-5">
          <Link href="/home">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}