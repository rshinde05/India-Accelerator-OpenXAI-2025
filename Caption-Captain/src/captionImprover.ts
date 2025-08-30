import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
const OLLAMA_HOST = process.env.OLLAMA_HOST || "http://localhost:11434/api/generate";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3";
function createPrompt(caption: string, style: string): string {
switch (style) {
case 'Instagram':
return `Rewrite the following caption to be fun and engaging for Instagram. Use relevant emojis and
add 2-3 appropriate hashtags. Caption: "${caption}"`;
case 'LinkedIn':
return `Rewrite the following caption for a professional LinkedIn post. Make it insightful and
engaging for a business audience. Add 3-4 relevant professional hashtags. Caption: "${caption}"`;
case 'Twitter':
return `Rewrite the following caption as a short, punchy, and engaging Tweet. Keep it concise and
add 2-3 relevant hashtags. Caption: "${caption}"`;
default:
return `Rewrite the following caption to be more engaging and interesting. Caption: "${caption}"`;
}
}
export async function improveCaption(caption: string, style: string): Promise<string> {
const prompt = createPrompt(caption, style);
const response = await axios.post(
OLLAMA_HOST,
{
model: OLLAMA_MODEL,
prompt: prompt,
stream: false,
},
{
headers: { "Content-Type": "application/json" },
}
);
return response.data.response.trim();
}
