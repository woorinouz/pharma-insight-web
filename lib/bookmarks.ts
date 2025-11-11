import { InsightCard } from "@/types";
const KEY = "pharma_bookmarks_v1";

// 로컬 스토리지에서 북마크 불러오기
export function loadBookmarks(): InsightCard[] {
  if (typeof window === "undefined") return [];
  try { 
    return JSON.parse(localStorage.getItem(KEY) || "[]"); 
  } catch { 
    return []; 
  }
}

// 북마크 저장하기
export function saveBookmarks(items: InsightCard[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(items));
}

// 북마크 토글(추가/삭제)
export function toggleBookmark(item: InsightCard) {
  const list = loadBookmarks();
  const exists = list.find(x => x.id === item.id);
  const next = exists 
    ? list.filter(x => x.id !== item.id) 
    : [item, ...list];
  saveBookmarks(next);
  return next;
}
