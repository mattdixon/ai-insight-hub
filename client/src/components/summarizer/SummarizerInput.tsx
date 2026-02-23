import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2, Eraser } from "lucide-react";

interface SummarizerInputProps {
  onSubmit: (text: string) => void;
  isPending: boolean;
}

export function SummarizerInput({ onSubmit, isPending }: SummarizerInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isPending) {
      onSubmit(text.trim());
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full"
    >
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/0 rounded-[24px] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
        <div className="relative bg-card rounded-[20px] premium-shadow border border-border/50 overflow-hidden transition-all duration-300 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
          <div className="p-4 sm:p-6 pb-20">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your article, meeting notes, or document here to distill the key insights..."
              className="w-full min-h-[200px] resize-none bg-transparent border-none focus:outline-none focus:ring-0 text-foreground text-base sm:text-lg placeholder:text-muted-foreground/60 leading-relaxed font-body"
              disabled={isPending}
            />
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-card via-card to-transparent flex items-center justify-between">
            <div className="text-xs font-medium text-muted-foreground flex items-center gap-2">
              {text.length > 0 && (
                <button
                  type="button"
                  onClick={() => setText("")}
                  className="flex items-center gap-1.5 hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
                  disabled={isPending}
                >
                  <Eraser className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
              <span className="opacity-60">{text.length} characters</span>
            </div>
            
            <button
              type="submit"
              disabled={!text.trim() || isPending}
              className="
                flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm
                bg-primary text-primary-foreground shadow-lg shadow-primary/25
                hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 hover:bg-primary/90
                active:translate-y-0 active:shadow-md
                disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:bg-primary
                transition-all duration-200 ease-out
              "
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Distilling...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Summarize
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
}
