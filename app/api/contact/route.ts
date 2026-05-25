import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Basic validation
    if (!name || !email || !message) {
      return Response.json(
        { success: false, error: "Tizimga barcha maydonlarni to'ldirib yuboring (Name, Email, Message required)." },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    // Check if configuration is missing
    if (!botToken || !chatId || chatId === "YOUR_NUMERIC_CHAT_ID_HERE") {
      console.warn("Telegram bot token or chat ID is not configured in .env.local");
      return Response.json(
        {
          success: false,
          error: "Telegram bot sozlamalari chala yoki noto'g'ri. Iltimos .env.local faylini to'ldiring.",
          fallback: true,
        },
        { status: 500 }
      );
    }

    // Format the telegram HTML message beautifully
    const telegramMessage = [
      "📬 <b>Yangi xabar (Portfolio)!</b>",
      "",
      `👤 <b>Ism:</b> ${name}`,
      `✉️ <b>E-mail:</b> ${email}`,
      "",
      "💬 <b>Xabar:</b>",
      `<i>${message}</i>`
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
      return Response.json(
        {
          success: false,
          error: data.description || "Telegramga xabar yuborishda xatolik yuz berdi.",
          fallback: true,
        },
        { status: 400 }
      );
    }

    return Response.json({ success: true });
  } catch (error: any) {
    console.error("Contact Form Server Error:", error);
    return Response.json(
      { success: false, error: error.message || "Tizimda ichki xatolik yuz berdi.", fallback: true },
      { status: 500 }
    );
  }
}
