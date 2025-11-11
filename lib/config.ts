export const FEED_URL =
  process.env.NEXT_PUBLIC_FEED_URL || "/api/feed";
// ✅ 설명:
// 환경 변수에 FEED_URL이 없으면, 로컬에서 우리가 만든 목업 API(/api/feed)를 사용하도록 설정
