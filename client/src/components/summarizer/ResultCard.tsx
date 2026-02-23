import { motion } from "framer-motion";
import { CheckCircle2, FileText, List, Copy, Check } from "lucide-react";
import { useState } from "react";
import type { SummaryResponse } from "@shared/routes";

interface ResultCardProps {
  result: SummaryResponse;
}

export function ResultCard({ result }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = `Summary:\n${result.summaryText}\n\nKey Points:\n${result.keyPoints.map(p => `- ${p}`).join('\n')}`;
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full mt-12 space-y-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <SparklesIcon className="w-4 h-4 text-primary" />
          </div>
          Distilled Insights
        </h2>
        
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-transparent hover:border-border"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied" : "Copy to clipboard"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Summary Column */}
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <div className="bg-card rounded-[24px] p-6 sm:p-8 premium-shadow border border-border/50 h-full relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
            
            <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="font-display font-semibold text-lg">Executive Summary</h3>
            </div>
            
            <p className="text-foreground/90 font-body text-base leading-relaxed whitespace-pre-wrap">
              {result.summaryText}
            </p>
          </div>
        </motion.div>

        {/* Key Points Column */}
        <motion.div variants={itemVariants} className="lg:col-span-5">
          <div className="bg-card rounded-[24px] p-6 sm:p-8 premium-shadow border border-border/50 h-full">
            <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
              <List className="w-5 h-5 text-primary" />
              <h3 className="font-display font-semibold text-lg">Key Takeaways</h3>
            </div>
            
            <ul className="space-y-4">
              {result.keyPoints.map((point, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (index * 0.1), duration: 0.4 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-foreground/80 font-body text-sm leading-relaxed">{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Just a simple wrapper to use Sparkles here without importing twice
function SparklesIcon(props: any) {
  return <Sparkles {...props} />;
}
import { Sparkles } from "lucide-react";
