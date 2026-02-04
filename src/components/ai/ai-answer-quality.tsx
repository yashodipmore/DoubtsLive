"use client";

import { useState, useEffect } from "react";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  Sparkles,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AnswerQualityProps {
  content: string;
  isVerified?: boolean;
  className?: string;
}

interface QualityMetrics {
  score: number;
  clarity: "high" | "medium" | "low";
  completeness: "complete" | "partial" | "incomplete";
  accuracy: "verified" | "likely" | "uncertain";
  suggestions?: string[];
}

export function AIAnswerQuality({ content, isVerified, className }: AnswerQualityProps) {
  const [quality, setQuality] = useState<QualityMetrics | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    analyzeQuality();
  }, [content]);

  const analyzeQuality = async () => {
    setIsAnalyzing(true);
    // Simulate AI quality analysis
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock quality assessment based on content length and keywords
    const words = content.split(' ').length;
    const hasExamples = content.toLowerCase().includes('example') || content.toLowerCase().includes('for instance');
    const hasSteps = content.toLowerCase().includes('step') || /\d+\./g.test(content);
    
    let score = 60;
    if (words > 50) score += 15;
    if (words > 100) score += 10;
    if (hasExamples) score += 10;
    if (hasSteps) score += 10;
    if (isVerified) score = Math.min(score + 15, 100);
    
    setQuality({
      score: Math.min(score, 100),
      clarity: score >= 80 ? "high" : score >= 60 ? "medium" : "low",
      completeness: words > 80 ? "complete" : words > 40 ? "partial" : "incomplete",
      accuracy: isVerified ? "verified" : score >= 75 ? "likely" : "uncertain",
      suggestions: score < 80 ? [
        "Add more detailed explanation",
        "Include examples for clarity",
        "Break down into steps"
      ].filter(() => Math.random() > 0.5) : undefined
    });
    
    setIsAnalyzing(false);
  };

  if (isAnalyzing) {
    return (
      <div className={cn("flex items-center gap-2 text-gray-500 text-sm", className)}>
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Analyzing quality...</span>
      </div>
    );
  }

  if (!quality) return null;

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return CheckCircle2;
    if (score >= 60) return Info;
    return AlertTriangle;
  };

  const ScoreIcon = getScoreIcon(quality.score);

  return (
    <TooltipProvider>
      <div className={cn("flex items-center gap-3", className)}>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-help",
              getScoreColor(quality.score)
            )}>
              <ScoreIcon className="h-3.5 w-3.5" />
              <span>Quality: {quality.score}%</span>
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-xs">
            <div className="space-y-2 text-sm">
              <p className="font-semibold">AI Quality Analysis</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>Clarity: <span className="capitalize font-medium">{quality.clarity}</span></div>
                <div>Completeness: <span className="capitalize font-medium">{quality.completeness}</span></div>
              </div>
              {quality.suggestions && quality.suggestions.length > 0 && (
                <div className="border-t pt-2">
                  <p className="text-xs text-gray-500">Suggestions:</p>
                  <ul className="text-xs list-disc list-inside">
                    {quality.suggestions.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </TooltipContent>
        </Tooltip>

        {quality.accuracy === "verified" && (
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
            <Shield className="h-3.5 w-3.5" />
            <span>Teacher Verified</span>
          </div>
        )}

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
          <Sparkles className="h-3.5 w-3.5" />
          <span>AI Analyzed</span>
        </div>
      </div>
    </TooltipProvider>
  );
}
