import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY?.trim()
});

const test = async () => {
  try {
    const models = await client.models.list();
    console.log("API WORKING");
  } catch (err) {
    console.log(err);
  }
};

test();
