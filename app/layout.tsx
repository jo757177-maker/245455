import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "알로숨 | 알로에 수딩 페이셜 미스트",
  description: "제주 알로에잎수 72%를 담은 초미세 안개 분사 진정 미스트. 피부가 숨 쉬는 가장 시원한 순간.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
