"use client";
import { useState } from "react";

type SharePlatform = "WhatsApp" | "Facebook" | "Instagram" | "X";

function shareText(title: string, excerpt: string, url: string, limit: number) {
  const trailer = `\n\nRead the full article: ${url}`;
  const room = Math.max(0, limit - Array.from(trailer).length);
  const source = `${title}\n\n${excerpt}`.trim();
  const chars = Array.from(source);
  const clipped = chars.length > room;
  const excerptText = clipped
    ? `${chars.slice(0, Math.max(0, room - 1)).join("").trimEnd()}…`
    : source;
  return `${excerptText}${trailer}`;
}

export default function ShareButtons({ title, excerpt, url }: { title: string; excerpt: string; url: string }) {
  const [message, setMessage] = useState("");
  const shares: { name: SharePlatform; limit: number; href: (text: string) => string }[] = [
    { name: "WhatsApp", limit: 650, href: (text) => `https://wa.me/?text=${encodeURIComponent(text)}` },
    { name: "Facebook", limit: 2200, href: (text) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}` },
    { name: "X", limit: 280, href: (text) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}` },
  ];

  async function copyInstagramCaption() {
    const text = shareText(title, excerpt, url, 700);
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Instagram caption copied. Paste it into Instagram; article links in captions are not clickable.");
    } catch {
      window.prompt("Copy this caption for Instagram:", text);
    }
  }

  return <section className="my-8 rounded-xl border bg-white p-4" aria-label="Share this article">
    <h2 className="mb-3 text-sm font-semibold text-gray-700">Share this article</h2>
    <div className="flex flex-wrap gap-2">
      {shares.map(({ name, limit, href }) => {
        const text = shareText(title, excerpt, url, limit);
        const destination = href(text);
        return <a key={name} href={destination} target="_blank" rel="noopener noreferrer" className="rounded-lg border px-3 py-2 text-sm font-medium text-gray-700 hover:border-indigo-300 hover:text-indigo-700">{name}</a>;
      })}
      <button type="button" onClick={copyInstagramCaption} className="rounded-lg border px-3 py-2 text-sm font-medium text-gray-700 hover:border-indigo-300 hover:text-indigo-700">Instagram · copy caption</button>
    </div>
    {message && <p role="status" className="mt-3 text-sm text-green-700">{message}</p>}
  </section>;
}
