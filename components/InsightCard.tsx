"use client";
import { InsightCard as CardType } from "@/types";
import { toggleBookmark, loadBookmarks } from "@/lib/bookmarks";
import { useEffect, useState } from "react";

export default function InsightCard({ item }: { item: CardType }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const exists = loadBookmarks().some((x) => x.id === item.id);
    setBookmarked(exists);
  }, [item.id]);

  const onBookmark = () => {
    const next = toggleBookmark(item);
    setBookmarked(next.some((x) => x.id === item.id));
  };

  return (
    <div className="rounded-2xl border p-4 shadow-sm bg-white">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-gray-500">
          {item.source} · {new Date(item.date).toLocaleDateString()}
        </span>
        <button onClick={onBookmark} className="text-sm">
          {bookmarked ? "★ 저장됨" : "☆ 저장"}
        </button>
      </div>
      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
      <p className="text-sm mb-1">
        <b>요약</b>: {item.summary}
      </p>
      <p className="text-sm mb-1">
        <b>PainPoint</b>: {item.pain_point}
      </p>
      <p className="text-sm mb-3">
        <b>Solution</b>: {item.solution}
      </p>
      <a href={item.link} target="_blank" className="text-blue-600 text-sm underline">
        원문 보기
      </a>
    </div>
  );
}
