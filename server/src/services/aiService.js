import { generateGeminiContent, hasGeminiApiKey } from "../config/gemini.js";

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

export const analyzeBug = async ({ language, sourceCode, runtimeError = "", question = "" }) => {
  if (!hasGeminiApiKey()) {
    return fallback("GEMINI_API_KEY is not configured on the server.");
  }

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
    const content = await generateGeminiContent({
      systemInstruction:
        "You fix code bugs, explain errors simply, detect vulnerabilities, and write practical tests.",
      prompt
    });
    const cleanedContent = content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

    const parsed = JSON.parse(cleanedContent);
    return {
      summary: parsed.summary || "Analysis complete",
      explanation: parsed.explanation || "",
      fixedCode: parsed.fixedCode || "",
      vulnerabilities: Array.isArray(parsed.vulnerabilities) ? parsed.vulnerabilities : [],
      tests: parsed.tests || "",
      optimizationNotes: Array.isArray(parsed.optimizationNotes) ? parsed.optimizationNotes : []
    };
  }  catch (error) {
    console.error("FULL ERROR:", error);
  
    if (content) {
      console.log("RAW GEMINI RESPONSE:");
      console.log(content);
    }
  
    return fallback(
      error.message || "The AI response could not be completed or parsed."
    );
  }
};
