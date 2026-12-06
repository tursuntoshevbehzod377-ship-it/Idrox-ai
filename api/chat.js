export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST so'rovi kerak" });
  }

  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    return res.status(500).json({
      error: "Gemini API kaliti sozlanmagan"
    });
  }

  try {
    const messages = req.body.messages || [];
    const lastMessage = messages[messages.length - 1];
    const lastText = (lastMessage?.text || "").trim();

    // Foydalanuvchi rasm yaratishni so'raganini tekshirish
    const lowerText = lastText.toLowerCase();
    const isImageRequest =
      lowerText.startsWith("rasm yaratish:") ||
      lowerText.startsWith("rasm yarat:") ||
      lowerText.startsWith("rasm yarat ");

    if (isImageRequest) {
      const rawPrompt = lastText
        .replace(/^rasm yaratish:\s*/i, "")
        .replace(/^rasm yarat:\s*/i, "")
        .replace(/^rasm yarat\s+/i, "")
        .trim();

      if (!rawPrompt) {
        return res.status(200).json({
          text: "Qanday rasm yaratay? Masalan: `Rasm yaratish: quyosh botayotgan tog' manzarasi`"
        });
      }

      const seed = Math.floor(Math.random() * 1000000);
      const imageUrl =
        `https://image.pollinations.ai/prompt/${encodeURIComponent(rawPrompt)}` +
        `?width=1024&height=1024&seed=${seed}&nologo=true`;

      return res.status(200).json({
        text: `Mana siz uchun rasm havolasi:\n${imageUrl}`,
        imageUrl
      });
    }

    // Oddiy matnli suhbat (Gemini 2.5 Flash)
    const contents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }]
    }));

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + key,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "Sen IDROX AI yordamchisisan. O'zbek tilida sodda va foydali javob ber."
            }]
          },
          contents
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        error: data.error?.message || "Gemini xatosi"
      });
    }

    const text = data.candidates?.[0]?.content?.parts
      ?.map(p => p.text || "")
      .join("") || "Javob olinmadi.";

    return res.status(200).json({ text });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
        }
