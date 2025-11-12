import "./globals.css";

export const metadata = {
  title: "진혁이의 성장 일지",
  description: "배움과 도전을 통해 성장한 기록을 담은 개인 포트폴리오",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}


