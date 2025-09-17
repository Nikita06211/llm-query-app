"use server";

import { callLLM } from "../lib/llm";

export async function queryLLM(formData: FormData) {
  const query = formData.get("query") as string;
  console.log("👉 Received query:", query);  // log here
  if (!query) return "Please enter a query.";

  const response = await callLLM(query);
  console.log("👉 LLM response:", response); // log here
  return response;
}

