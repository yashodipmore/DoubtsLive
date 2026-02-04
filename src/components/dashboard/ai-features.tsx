"use client";

import { AIStudySuggestions } from "@/components/ai/ai-study-suggestions";
import { AIQuizGenerator } from "@/components/ai/ai-quiz-generator";

export function DashboardAIFeatures() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <AIStudySuggestions />
      <AIQuizGenerator />
    </div>
  );
}
