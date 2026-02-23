import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { SummarizerInput } from "@/components/summarizer/SummarizerInput";
import { ResultCard } from "@/components/summarizer/ResultCard";
import { HistoryList } from "@/components/summarizer/HistoryList";
import { useSummaries, useCreateSummary } from "@/hooks/use-summaries";
import type { SummaryResponse } from "@shared/routes";

export default function Home() {
  const { data: history, isLoading: isHistoryLoading } = useSummaries();
  const createSummary = useCreateSummary();
  const [currentResult, setCurrentResult] = useState<SummaryResponse | null>(null);

  const handleSummarize = async (text: string) => {
    try {
      const result = await createSummary.mutateAsync({ originalText: text });
      setCurrentResult(result);
      // Smooth scroll to results
      setTimeout(() => {
        window.scrollTo({ top: 300, behavior: 'smooth' });
      }, 100);
    } catch (error) {
      // Error is handled in the hook via toast
    }
  };

  const handleSelectHistory = (summary: SummaryResponse) => {
    setCurrentResult(summary);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] -z-10 pointer-events-none" />

      <Header />
      
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col">
        
        {/* Hero Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground mb-6 leading-tight">
            Understand more, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
              read less.
            </span>
          </h1>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            Instantly transform long articles, complex documents, and chaotic meeting notes into clean summaries and actionable key takeaways.
          </p>
        </div>

        {/* Main Input */}
        <div className="w-full max-w-3xl mx-auto z-10">
          <SummarizerInput 
            onSubmit={handleSummarize} 
            isPending={createSummary.isPending} 
          />
        </div>

        {/* Result Area */}
        {currentResult && (
          <div className="w-full mt-8 scroll-mt-24" id="result">
            <ResultCard result={currentResult} />
          </div>
        )}

        {/* History Section */}
        <div className="mt-32 w-full pt-16 border-t border-border/50" id="history">
          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold text-foreground">Recent Summaries</h2>
            <p className="text-muted-foreground mt-2">Your previously distilled insights.</p>
          </div>
          
          <HistoryList 
            summaries={history || []} 
            isLoading={isHistoryLoading} 
            onSelect={handleSelectHistory}
          />
        </div>
        
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground font-body">
        <p>Built with minimal design principles.</p>
      </footer>
    </div>
  );
}
