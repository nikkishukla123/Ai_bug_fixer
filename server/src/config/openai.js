import OpenAI from "openai";

export const openAIModel = "gpt-4.1-mini";

let client;

export const getOpenAIClient = () => {
  if (!client) {
    client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY.trim()
    });
  }

  return client;
};
