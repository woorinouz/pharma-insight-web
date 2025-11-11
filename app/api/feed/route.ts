import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    {
      id: "demo-1",
      title: "약국 전산 표준화 논의",
      link: "https://example.com/article1",
      summary: "정부가 약국시스템 데이터 표준화 추진.",
      pain_point: "표준 부재로 연동 비용/오류 증가.",
      solution: "오픈API 기반 시범사업 제안.",
      source: "DailyPharm",
      date: new Date().toISOString(),
    },
    {
      id: "demo-2",
      title: "원격 조제 가이드라인 논의",
      link: "https://example.com/article2",
      summary: "원격/비대면 조제 시범사업 이슈.",
      pain_point: "법·보험 체계 미비, 환자 안전 우려.",
      solution: "단계적 시범 + 품질지표·감사 로그 의무화.",
      source: "약업",
      date: new Date().toISOString(),
    },
  ];
  return NextResponse.json(data);
}
