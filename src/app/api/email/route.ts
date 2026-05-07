import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface EmailPayload {
  type: "welcome" | "first-task";
  to: string;
  userName?: string;
  taskTitle?: string;
  userId?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: EmailPayload = await req.json();
    const { type, to, userName, taskTitle } = body;

    if (!to) {
      return NextResponse.json({ error: "Missing email" }, { status: 400 });
    }

    let subject = "";
    let html = "";

    if (type === "welcome") {
      subject = `歡迎加入 TaskFlow，${userName || "用戶"}！`;
      html = `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: #0A0E27; color: #E8E8F0; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #6C63FF, #FF6584); padding: 40px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px; color: #fff;">🎉 歡迎加入 TaskFlow</h1>
          </div>
          <div style="padding: 30px;">
            <p style="font-size: 16px; line-height: 1.6;">親愛的 ${userName || "用戶"} 您好，</p>
            <p style="font-size: 16px; line-height: 1.6;">感謝您加入 TaskFlow！您現在可以開始建立和管理您的任務了。</p>
            <p style="font-size: 14px; color: #9E9EB8; margin-top: 30px;">— TaskFlow 團隊</p>
          </div>
        </div>
      `;
    } else if (type === "first-task") {
      subject = `恭喜！${userName || "用戶"} 建立了第一個任務`;
      html = `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: #0A0E27; color: #E8E8F0; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #00D9A6, #6C63FF); padding: 40px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px; color: #fff;">✅ 第一個任務已建立</h1>
          </div>
          <div style="padding: 30px;">
            <p style="font-size: 16px; line-height: 1.6;">親愛的 ${userName || "用戶"} 您好，</p>
            <p style="font-size: 16px; line-height: 1.6;">恭喜您建立了第一個任務：<strong>${taskTitle || ""}</strong></p>
            <p style="font-size: 16px; line-height: 1.6;">繼續保持，善用 TaskFlow 讓工作更有效率！</p>
            <p style="font-size: 14px; color: #9E9EB8; margin-top: 30px;">— TaskFlow 團隊</p>
          </div>
        </div>
      `;

      // Also notify admin
      if (process.env.ADMIN_EMAIL) {
        await transporter.sendMail({
          from: process.env.SMTP_FROM || "noreply@taskflow.com",
          to: process.env.ADMIN_EMAIL,
          subject: `[Admin] 用戶 ${userName} 建立了第一個任務`,
          html: `<p>用戶 <strong>${userName}</strong> (${to}) 建立了第一個任務：<strong>${taskTitle}</strong></p>`,
        });
      }
    }

    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@taskflow.com",
      to,
      subject,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
