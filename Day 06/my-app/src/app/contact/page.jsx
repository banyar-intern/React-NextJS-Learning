import React from "react";

export default function Contact() {
  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Name" className="w-full border p-2" />
        <input type="emial" placeholder="Email" className="w-full border p-2" />
        <textarea
          placeholder="Message"
          className="w-full border p-2"
        ></textarea>
        <button className="bg-black text-white px-4 py-2 rounded">Send</button>
      </form>
    </div>
  );
}
