const demoAnalysis = {
  summary: "Reduce function fails when array is empty.",
  explanation:
    "Array.reduce without an initial value throws an error for empty arrays because JavaScript has no first element to use as the starting accumulator. The fix is to provide a safe default array and pass 0 as the initial accumulator value.",
  fixedCode: `function total(items = []) {
  return items.reduce((sum, item) => sum + Number(item?.price || 0), 0);
}

console.log(total([{ price: 12 }, { price: 8 }]));
console.log(total([]));`,
  vulnerabilities: [],
  tests:
    "Test empty arrays, undefined arrays, valid price objects, missing price fields, and non-numeric price values. Assert that total([]) returns 0 and that invalid structures do not throw.",
  optimizationNotes: ["Add default array parameter", "Validate item.price before summing", "Use an initial reduce value to avoid runtime failures"]
};

export const createDemoAiResponse = () => demoAnalysis;
