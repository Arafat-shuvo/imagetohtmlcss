import express from "express";
import multer from "multer";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Multer setup for image upload
const upload = multer({ dest: "uploads/" });

// OpenAI setup
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Route: Upload image and generate HTML/CSS
app.post("/generate", upload.single("image"), async (req, res) => {
  try {
    const imagePath = req.file.path;
    const imageBuffer = fs.readFileSync(imagePath);

    const response = await openai.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        {
          role: "system",
          content:
            "You are an assistant that converts images into clean, responsive HTML and CSS code. Only return code without extra text.",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Generate HTML and CSS to replicate this image's layout.",
            },
            {
              type: "image",
              image_data: imageBuffer.toString("base64"),
            },
          ],
        },
      ],
    });

    fs.unlinkSync(imagePath); // Clean up uploaded file

    const htmlCssCode = response.choices[0].message.content;
    res.json({ code: htmlCssCode });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong!" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
