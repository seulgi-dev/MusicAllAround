import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/send-application", async (req, res) => {
    const { formData } = req.body;

    if (!formData) {
      return res.status(400).json({ error: "No form data provided" });
    }

    // Configure transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"MusicAllAround" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || "musicallaroundeducation@gmail.com",
      subject: `[캠프예약] ${formData.studentName} 학생 캠프 예약 신청`,
      text: `
[참가학생 정보]
- 이름: ${formData.studentName}
- 생년월일: ${formData.birthDate}
- 성별: ${formData.gender}
- 여권 영문이름: ${formData.passportName}
- 학교: ${formData.school}

[보호자 정보]
- 어머니 휴대폰: ${formData.motherPhone}
- 아버지 휴대폰: ${formData.fatherPhone}
- 예약 관련 통화: ${formData.preferredContact}
- 대표 이메일: ${formData.email}

[기타 정보]
- 프로그램: ${formData.program}
- 알게된 경로: ${formData.referral}
- 남기실 말: ${formData.message}
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.json({ success: true });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  app.post("/api/send-consultation", async (req, res) => {
    const { formData } = req.body;

    if (!formData) {
      return res.status(400).json({ error: "No form data provided" });
    }

    // Configure transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"MusicAllAround" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || "musicallaroundeducation@gmail.com",
      subject: `[상담신청] ${formData.parentName}님 캠프 상담 신청`,
      text: `
[상담신청 정보]
- 학부모 성함: ${formData.parentName}
- 연락처: ${formData.phone}
- 자녀 학년: ${formData.grade}
- 관심 프로그램: ${formData.program}

[문의 내용]
${formData.message || "내용 없음"}
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.json({ success: true });
    } catch (error) {
      console.error("Error sending consultation email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
