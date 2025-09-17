
import QueryBox from "../components/QueryBox";


export default function Home() {
  return (
    <main className="min-h-[calc(100vh-120px)] flex items-center justify-center px-6">
      <div className="w-full max-w-5xl mx-auto py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 px-3 py-1 text-xs text-foreground/70 mb-4">
            <span>AI Assistant</span>
            <span className="h-1 w-1 rounded-full bg-emerald-500" />
            <span>Online</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Ask questions. Get instant answers.</h1>
          <p className="mt-3 text-sm text-foreground/70 max-w-2xl mx-auto">
            Type your prompt below and I will query the LLM to provide a concise, helpful response.
          </p>
        </div>
        <QueryBox />
      </div>
    </main>
  );
}

