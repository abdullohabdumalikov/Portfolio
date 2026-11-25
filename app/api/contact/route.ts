import { NextRequest } from "next/server";
import { Resend } from "resend";
import { contactSchema, type ContactPayload } from "../../contact-schema";

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Tizimda ichki xatolik yuz berdi.";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function sendWithResend(payload: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL || "a376666680@gmail.com";

  if (!apiKey) {
    return { ok: false, error: "Resend API key sozlanmagan." };
  }

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: payload.email,
    subject: `Portfolio contact from ${payload.name}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
  });

  if (result.error) {
    return { ok: false, error: result.error.message };
  }

  return { ok: true };
}

export async function POST(request: NextRequest) {
  try {
    const parsed = contactSchema.safeParse(await request.json());

    if (!parsed.success) {
      return Response.json(
        { success: false, error: parsed.error.issues[0]?.message || "Formani tekshirib qayta yuboring." },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId || chatId === "YOUR_NUMERIC_CHAT_ID_HERE") {
      console.warn("Telegram bot token or chat ID is not configured in .env.local");
      const emailResult = await sendWithResend(parsed.data);

      if (emailResult.ok) {
        return Response.json({ success: true, channel: "email" });
      }

      return Response.json(
        {
          success: false,
          error: `Telegram sozlamalari chala. Email fallback ham ishlamadi: ${emailResult.error}`,
          fallback: true,
        },
        { status: 500 }
      );
    }

    const telegramMessage = [
      "<b>Yangi xabar (Portfolio)</b>",
      "",
      `<b>Ism:</b> ${escapeHtml(name)}`,
      `<b>E-mail:</b> ${escapeHtml(email)}`,
      "",
      "<b>Xabar:</b>",
      `<i>${escapeHtml(message)}</i>`,
    ].join("\n");

    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: "HTML",
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      console.error("Telegram API Error:", data);
      const emailResult = await sendWithResend(parsed.data);

      if (emailResult.ok) {
        return Response.json({ success: true, channel: "email" });
      }

      return Response.json(
        {
          success: false,
          error: data.description || emailResult.error || "Telegramga xabar yuborishda xatolik yuz berdi.",
          fallback: true,
        },
        { status: 400 }
      );
    }

    return Response.json({ success: true, channel: "telegram" });
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    console.error("Contact Form Server Error:", error);
    return Response.json(
      { success: false, error: message, fallback: true },
      { status: 500 }
    );
  }
}
