import type { Metadata } from "next";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "TaskFlow — 高效任務管理平台",
  description:
    "使用 TaskFlow 輕鬆管理您的待辦事項，支援新增、搜尋、歷史記錄與團隊管理功能。",
  keywords: ["todo", "task", "管理", "任務", "待辦事項", "TaskFlow"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
