"use client";

import { queryLLM } from "@/actions/query";
import { useState } from "react";

export default function QueryBox() {
  const [response, setResponse] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <form
      action={async (formData) => {
        setIsSubmitting(true);
        const res = await queryLLM(formData);
        setResponse(res);
        setIsSubmitting(false);
      }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="rounded-2xl border border-black/10 dark:border-white/10 shadow-sm bg-white/70 dark:bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-white/10">
        <div className="p-4 sm:p-6">
          <label htmlFor="query" className="sr-only">Prompt</label>
          <textarea
            id="query"
            name="query"
            placeholder="Ask anything... e.g. Explain transformers in simple terms"
            className="w-full resize-y rounded-xl border border-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-200/60 outline-none bg-white dark:bg-transparent p-4 text-sm"
            rows={5}
            disabled={isSubmitting}
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="text-xs text-foreground/60">Shift+Enter for newline</div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting && (
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              {isSubmitting ? "Sending" : "Send"}
            </button>
          </div>
        </div>
        {response && (
          <div className="border-t border-black/10 dark:border-white/10 p-4 sm:p-6 bg-gray-50/70 dark:bg-white/5 whitespace-pre-wrap rounded-b-2xl">
            {response}
          </div>
        )}
      </div>
    </form>
  );
}
