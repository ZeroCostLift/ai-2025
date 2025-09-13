"use client";

import { useState } from "react";

const suggestions = [
  "What is Zerocostlift?",
  "What is Marketing Funnel?",
  "E-commerce Marketing Funnel",
  "Lead Gen Marketing Funnel"
];

export default function Suggestions({ onSelect }: { onSelect: (msg: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-4">
      {suggestions.map((s, i) => (
        <button
          key={i}
          onClick={() => onSelect(s)}
          className="p-3 bg-gray-100 rounded-xl shadow hover:bg-gray-200 transition"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
