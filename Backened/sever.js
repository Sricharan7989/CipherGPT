import OpenAI from "openai";
import 'dotenv/config'

const openai = new OpenAI({
  apiKey: process.env.OPEN_AI_API_KEY1 ,
});

const response = openai.responses.create({
  model: "gpt-5.4-mini",
  input: "A story about a nameless MONSTER",
  store: true,
});

response.then((result) => console.log(result.output_text));