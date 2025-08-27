import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import express from "express";
import multer from "multer";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

//* set default gemini model here **
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ready on http://localhost:${PORT}`);
});

function extractText(resp) {
  try {
    const text =
      resp?.response?.candidates?.[0].content?.parts?.[0].text ??
      resp?.candidates?.[0].content?.parts?.[0] ??
      resp?.response?.candidates?.[0].content?.text;

    return text ?? JSON.stringify(resp, null, 2);
  } catch (err) {
    console.error("Error extracting text:", err);
    return JSON.stringify(resp, null, 2);
  }
}

// 1. generate text
app.post("/generate-text", async (req, res) => {
  try {
    const { prompt } = req.body;
    const resp = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });
    res.json({
      result: extractText(resp),
    });
  } catch (err) {
    console.error("Error generating text:", err);
    res.status(500).json({ error: "Failed to generate text" });
  }
});

// 2. generate from image
app.post("/generate-from-image", upload.single("image"), async (req, res) => {
  try {
    let { prompt } = req.body;
    if (!prompt || prompt.trim() === "") {
      prompt = "Describe the content of the image.";
    }
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }
    // validasi tipe file gambar
    const allowedImageTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
      "image/gif",
    ];
    if (!allowedImageTypes.includes(req.file.mimetype)) {
      return res.status(400).json({ error: "Invalid image type" });
    }
    const imageBase64 = req.file.buffer.toString("base64");
    const resp = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { inlineData: { mimeType: req.file.mimetype, data: imageBase64 } },
          ],
        },
      ],
    });
    res.json({
      result: extractText(resp),
    });
  } catch (err) {
    console.error("Error generating from image:", err);
    res.status(500).json({ error: "Failed to generate from image" });
  }
});

// 3. generate from document
app.post(
  "/generate-from-document",
  upload.single("document"),
  async (req, res) => {
    try {
      let { prompt } = req.body;
      if (!prompt || prompt.trim() === "") {
        prompt = "Describe the content of the document.";
      }
      if (!req.file) {
        return res.status(400).json({ error: "No document uploaded" });
      }
      // validasi tipe file dokumen
      const allowedDocTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];
      if (!allowedDocTypes.includes(req.file.mimetype)) {
        return res.status(400).json({ error: "Invalid document type" });
      }
      const documentBase64 = req.file.buffer.toString("base64");
      const resp = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: req.file.mimetype,
                  data: documentBase64,
                },
              },
            ],
          },
        ],
      });
      res.json({
        result: extractText(resp),
      });
    } catch (err) {
      console.error("Error generating from document:", err);
      res.status(500).json({ error: "Failed to generate from document" });
    }
  }
);

// 4. generate from audio
app.post("/generate-from-audio", upload.single("audio"), async (req, res) => {
  try {
    let { prompt } = req.body;
    if (!prompt || prompt.trim() === "") {
      prompt = "Describe the content of the audio.";
    }
    if (!req.file) {
      return res.status(400).json({ error: "No audio uploaded" });
    }
    // validasi tipe file audio
    const allowedAudioTypes = [
      "audio/mpeg",
      "audio/wav",
      "audio/x-wav",
      "audio/webm",
      "audio/mp3",
      "audio/ogg",
      "audio/x-m4a",
      "audio/aac",
      "audio/flac",
    ];
    if (!allowedAudioTypes.includes(req.file.mimetype)) {
      return res.status(400).json({ error: "Invalid audio type" });
    }
    const audioBase64 = req.file.buffer.toString("base64");
    const resp = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { inlineData: { mimeType: req.file.mimetype, data: audioBase64 } },
          ],
        },
      ],
    });
    res.json({
      result: extractText(resp),
    });
  } catch (err) {
    console.error("Error generating from audio:", err);
    res.status(500).json({ error: "Failed to generate from audio" });
  }
});
