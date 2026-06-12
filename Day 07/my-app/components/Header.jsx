import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex border-b-2 pb-8 border-solid border-[#626262] flex-col mb-8 gap-1.5">
      <div className="w-32 relative overflow-hidden aspect-square bg-indigo-400 rounded-full">
        <Image src='/profile.jpg' alt="profile" layout="fill"/>
      </div>
      <h1 className="m-0 text-3xl">Allison Dave</h1>
      <ul className="flex gap-7 p-0">
        <li>
          <Link href="/">
            <span>Home</span>
          </Link>
        </li>
        <li>
          <Link href="/about">
            <span>About</span>
          </Link>
        </li>
        <li>
          <Link href="/blog">
            <span>Blog</span>
          </Link>
        </li>
        <li>
          <Link href="/dashboard">
            <span>Dashboard</span>
          </Link>
        </li>
      </ul>
    </header>
  );
}
