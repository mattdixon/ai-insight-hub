import { motion } from "framer-motion";
import { format } from "date-fns";
import { Clock, ChevronRight, FileText } from "lucide-react";
import type { SummariesListResponse } from "@shared/routes";

interface HistoryListProps {
  summaries: SummariesListResponse;
  isLoading: boolean;
  onSelect: (summary: SummariesListResponse[0]) => void;
}

export function HistoryList({ summaries, isLoading, onSelect }: HistoryListProps) {
  if (isLoading) {
    return (
      <div className="w-full space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-full h-24 bg-card rounded-2xl border border-border/50 animate-pulse premium-shadow" />
        ))}
      </div>
    );
  }

  if (!summaries || summaries.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-muted/30 rounded-3xl border border-dashed border-border">
        <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <h3 className="font-display text-lg font-medium text-foreground mb-2">No history yet</h3>
        <p className="text-muted-foreground font-body max-w-sm mx-auto">
          Your distilled insights will appear here once you summarize your first document.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
      {summaries.map((summary, index) => (
        <motion.div
          key={summary.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          onClick={() => onSelect(summary)}
          className="
            group bg-card p-5 rounded-2xl border border-border/50 premium-shadow
            hover:border-primary/30 hover:shadow-xl hover:-translate-y-1
            cursor-pointer transition-all duration-300 flex flex-col
          "
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {format(new Date(summary.createdAt), "MMM d, yyyy")}
            </div>
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-primary/10 transition-all duration-300">
              <ChevronRight className="w-4 h-4 text-primary" />
            </div>
          </div>
          
          <p className="text-sm font-medium text-foreground line-clamp-2 mb-2 font-body leading-relaxed">
            {summary.summaryText}
          </p>
          
          <div className="mt-auto pt-3 flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/5 text-primary text-[10px] font-semibold tracking-wide uppercase">
              {summary.keyPoints.length} Key Points
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
