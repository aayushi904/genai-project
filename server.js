import express from 'express';
import cors from 'cors';
import { GoogleGenAI }from '@google/genai';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: 'AIzaSyATm00p2G9MO_u6UNHjc-uRq0qwEeNkdVQ', 
});

app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `You are a life mentor..., an wise , compassionate mental health healer..
 (same config as your original first.js)`,
      },
    });

    res.json({ reply: result.text });
  } catch (e) {
    console.error(e);
    res.status(500).json({ reply: 'Something went wrong, stay calm and please retry😓' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
