export const languages = [
  { label: "JavaScript", value: "javascript", monaco: "javascript" },
  { label: "Python", value: "python", monaco: "python" },
  { label: "Java", value: "java", monaco: "java" },
  { label: "C++", value: "cpp", monaco: "cpp" }
];

export const monacoLanguage = (language) =>
  languages.find((item) => item.value === language)?.monaco || "javascript";
