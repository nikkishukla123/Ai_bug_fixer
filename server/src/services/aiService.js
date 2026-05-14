import { getOpenAIClient, openAIModel } from "../config/openai.js";
import { createDemoAiResponse } from "./demoAiService.js";

const languageLabels = {
  javascript: "JavaScript",
  python: "Python",
  java: "Java",
  cpp: "C++"
};

const fallback = (message) => ({
  summary: "Unable to complete AI analysis",
  explanation: message,
  fixedCode: "",
  vulnerabilities: [],
  tests: "",
  optimizationNotes: []
});

const demoFallback = (reason) => {
  console.warn("Using demo AI response:", reason);
  return {
    aiResult: createDemoAiResponse(),
    demoMode: true
  };
};

const getConfiguredOpenAIKey = () => process.env.OPENAI_API_KEY?.trim() || "";

const maskOpenAIKey = (key) => {
  if (!key) return "missing";
  return `${key.slice(0, 7)}...${key.slice(-4)}`;
};

const getOpenAIErrorMessage = (error) => {
  if (error?.status === 401 || error?.code === "invalid_api_key") {
    return "OpenAI rejected OPENAI_API_KEY. Create a new API key in the OpenAI dashboard, update server/.env, and restart the backend.";
  }

  return error.message || "The AI response could not be completed or parsed.";
};

const stripJsonMarkdownFences = (content) =>
  String(content || "")
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

const extractJsonObject = (content) => {
  const cleanedContent = stripJsonMarkdownFences(content);
  const firstBrace = cleanedContent.indexOf("{");
  const lastBrace = cleanedContent.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return cleanedContent;
  }

  return cleanedContent.slice(firstBrace, lastBrace + 1);
};

const normalizeAnalysis = (parsed) => ({
  summary: typeof parsed.summary === "string" && parsed.summary.trim() ? parsed.summary : "Analysis complete",
  explanation: typeof parsed.explanation === "string" ? parsed.explanation : "",
  fixedCode: typeof parsed.fixedCode === "string" ? parsed.fixedCode : "",
  vulnerabilities: Array.isArray(parsed.vulnerabilities) ? parsed.vulnerabilities : [],
  tests: typeof parsed.tests === "string" ? parsed.tests : "",
  optimizationNotes: Array.isArray(parsed.optimizationNotes) ? parsed.optimizationNotes : []
});

const parseAnalysisResponse = (content) => {
  const jsonContent = extractJsonObject(content);

  try {
    return normalizeAnalysis(JSON.parse(jsonContent));
  } catch (error) {
    throw new Error("The AI response was malformed and could not be parsed as JSON.");
  }
};

export const analyzeBug = async ({ language, sourceCode, runtimeError = "", question = "" }) => {
  const openAIKey = getConfiguredOpenAIKey();

  if (!openAIKey) {
    return demoFallback("OPENAI_API_KEY is not configured on the server.");
  }

  if (openAIKey === "sk-your-openai-api-key") {
    return demoFallback("OPENAI_API_KEY still contains the placeholder value from .env");
  }

  process.env.OPENAI_API_KEY = openAIKey;
  console.log("OpenAI API key exists:", Boolean(openAIKey));
  console.log("OpenAI API key:", maskOpenAIKey(openAIKey));
  console.log("OpenAI model:", openAIModel);

  const prompt = `
You are a senior AI bug fixing assistant. Analyze the user's ${languageLabels[language]} code.

Return only valid JSON with this exact shape:
{
  "summary": "one sentence",
  "explanation": "clear plain-language explanation",
  "fixedCode": "complete corrected code",
  "vulnerabilities": ["security issue or empty"],
  "tests": "unit tests or test cases",
  "optimizationNotes": ["optimization or maintainability note"]
}

Prioritize correctness, security, and maintainability. Do not invent missing dependencies without explaining them.

Runtime error:
${runtimeError || "None provided"}

User question:
${question || "Find and fix bugs, explain the issue, and generate tests."}

Code:
\`\`\`${language}
${sourceCode}
\`\`\`
`;

  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: openAIModel,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You fix code bugs, explain errors clearly, detect vulnerabilities, and write practical tests. Return only valid JSON that matches the requested schema."
        },
        { role: "user", content: prompt }
      ]
    });
    const content = response.choices?.[0]?.message?.content;

    if (!content) {
      return demoFallback("OpenAI returned an empty response.");
    }

    return {
      aiResult: parseAnalysisResponse(content),
      demoMode: false
    };
  } catch (error) {
    console.error("OpenAI analysis failed:", error.message);
    return demoFallback(getOpenAIErrorMessage(error));
  }
};
