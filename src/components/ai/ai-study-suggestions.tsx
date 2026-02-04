"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Lightbulb, 
  BookOpen, 
  TrendingUp, 
  RefreshCw, 
  Sparkles,
  Brain,
  Target,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

interface StudySuggestion {
  id: string;
  type: "concept" | "practice" | "review" | "explore";
  title: string;
  description: string;
  subject: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
}

interface AIStudySuggestionsProps {
  userId?: string;
  className?: string;
}

const MOCK_SUGGESTIONS: StudySuggestion[] = [
  {
    id: "1",
    type: "concept",
    title: "Master Quadratic Equations",
    description: "Based on your recent doubts, you might benefit from reviewing the quadratic formula and its applications.",
    subject: "Mathematics",
    difficulty: "medium",
    estimatedTime: "15 mins"
  },
  {
    id: "2",
    type: "practice",
    title: "Newton's Laws Practice",
    description: "Strengthen your understanding with these hand-picked problems on force and motion.",
    subject: "Physics",
    difficulty: "medium",
    estimatedTime: "20 mins"
  },
  {
    id: "3",
    type: "review",
    title: "Chemical Bonding Refresher",
    description: "It's been a while since you studied this. A quick review can help retain the concepts!",
    subject: "Chemistry",
    difficulty: "easy",
    estimatedTime: "10 mins"
  },
  {
    id: "4",
    type: "explore",
    title: "Introduction to Algorithms",
    description: "Ready for a new challenge? Explore basic sorting algorithms and their complexity.",
    subject: "Programming",
    difficulty: "hard",
    estimatedTime: "30 mins"
  }
];

const typeIcons = {
  concept: Lightbulb,
  practice: Target,
  review: RefreshCw,
  explore: Brain
};

const typeColors = {
  concept: "bg-yellow-100 text-yellow-700",
  practice: "bg-purple-100 text-purple-700",
  review: "bg-blue-100 text-blue-700",
  explore: "bg-green-100 text-green-700"
};

const difficultyColors = {
  easy: "bg-green-100 text-green-700",
  medium: "bg-orange-100 text-orange-700",
  hard: "bg-red-100 text-red-700"
};

export function AIStudySuggestions({ userId, className }: AIStudySuggestionsProps) {
  const [suggestions, setSuggestions] = useState<StudySuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    setIsLoading(true);
    // Simulate API call - in production, this would fetch personalized suggestions
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSuggestions(MOCK_SUGGESTIONS);
    setIsLoading(false);
  };

  const refreshSuggestions = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Shuffle suggestions for demo
    setSuggestions([...MOCK_SUGGESTIONS].sort(() => Math.random() - 0.5));
    setIsRefreshing(false);
  };

  return (
    <Card className={cn("border-0 shadow-lg", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Study Suggestions</CardTitle>
              <p className="text-sm text-gray-500">Personalized for you</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={refreshSuggestions}
            disabled={isRefreshing}
            className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
          >
            <RefreshCw className={cn("h-4 w-4 mr-1", isRefreshing && "animate-spin")} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-gray-100 rounded-xl" />
              </div>
            ))}
          </div>
        ) : (
          suggestions.map((suggestion) => {
            const Icon = typeIcons[suggestion.type];
            return (
              <div
                key={suggestion.id}
                className="p-4 rounded-xl border-2 border-gray-100 hover:border-purple-200 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0",
                    typeColors[suggestion.type]
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {suggestion.title}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                      {suggestion.description}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                        <BookOpen className="h-3 w-3" />
                        {suggestion.subject}
                      </span>
                      <span className={cn(
                        "inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full capitalize",
                        difficultyColors[suggestion.difficulty]
                      )}>
                        {suggestion.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                        <Clock className="h-3 w-3" />
                        {suggestion.estimatedTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
