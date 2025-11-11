"use client";
import { useEffect, useState } from "react";
import { InsightCard as CardType } from "@/types";
import InsightCard from "@/components/InsightCard";
import { FEED_URL } from "@/lib/config";

export default function Page() {
  const [items, setItems] = useState<CardType[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch(FEED_URL, { cache: "no-store" });
        const data = await res.json();
        setItems(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const filtered = q
    ? items.filter((i) =>
        [i.title, i.summary, i.pain_point, i.solution, i.source]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase())
      )
    : items;

  return (
    <main className="max-w-xl mx-auto p-4">
      <header className="sticky top-0 bg-white z-10 py-3">
        <h1 className="text-2xl font-bold">Pharma Insight</h1>
        <input
          placeholder="검색: 키워드/출처"
          className="mt-2 w-full border rounded-xl px-3 py-2"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </header>

      {loading ? (
        <p className="mt-6">불러오는 중…</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {filtered.map((item) => (
            <InsightCard key={item.id} item={item} />
          ))}
          {!filtered.length && <p className="text-sm text-gray-500">결과 없음</p>}
        </div>
      )}
    </main>
  );
}
