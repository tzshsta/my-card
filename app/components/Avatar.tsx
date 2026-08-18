"use client";

import { useState } from "react";

export default function Avatar({
  src = "/avatar.jpg",
  size = 132,
}: {
  src?: string;
  size?: number;
}) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-full border-[2.5px] border-[#2b2620] bg-[#f1e8d6] shadow-[0_8px_20px_-6px_rgba(40,33,25,0.45)]"
      style={{ width: size, height: size }}
    >
      {!errored ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt="头像"
          className="h-full w-full object-cover"
          onError={() => setErrored(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#2b2620]/45">
          <svg
            viewBox="0 0 24 24"
            className="h-1/2 w-1/2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
          >
            <circle cx="12" cy="8.5" r="3.6" />
            <path d="M5.5 19.5c0-3.6 3-5.6 6.5-5.6s6.5 2 6.5 5.6" />
          </svg>
        </div>
      )}
    </div>
  );
}
