"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function DashboardPage() {
  const router = useRouter();
  const handelLogout = () => {
    alert("Logging Out... Redirecting to Home.");
    router.push("/");
  };
  return (
    <div>
      <h1>User Dashboard</h1>
      <p>
        Secure area. Try the button below to test client-side programmatic
        navigation.
      </p>
      <button
        onClick={handelLogout}
        className="py-2.5 px-3.5 bg-[#ff4d4d] text-white border-none rounded-sm cursor-pointer"
      >
        Simulate Logout & Go Home
      </button>
    </div>
  );
}
