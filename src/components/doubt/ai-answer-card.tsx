"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, ThumbsUp, ThumbsDown, BookOpen, Lightbulb } from "lucide-react";
import { useState } from "react";
import type { JsonValue } from "@prisma/client/runtime/library";

interface AIAnswerProps {
  aiAnswer: {
    id: string;
    content: string;
    steps: JsonValue;
    examples: JsonValue;
    relatedTopics: string[];
    confidence: number;
    helpful: number;
    notHelpful: number;
  };
}

export function AIAnswerCard({ aiAnswer }: AIAnswerProps) {
  const [helpful, setHelpful] = useState(aiAnswer.helpful);
  const [notHelpful, setNotHelpful] = useState(aiAnswer.notHelpful);
  const [voted, setVoted] = useState<"up" | "down" | null>(null);

  const handleVote = async (type: "up" | "down") => {
    if (voted) return;
    
    if (type === "up") {
      setHelpful(helpful + 1);
    } else {
      setNotHelpful(notHelpful + 1);
    }
    setVoted(type);
    
    // TODO: API call to save vote
  };

  const steps = Array.isArray(aiAnswer.steps) ? aiAnswer.steps as string[] : [];
  const examples = Array.isArray(aiAnswer.examples) ? aiAnswer.examples as string[] : [];

  return (
    <Card className="mb-6 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-700">
          <Sparkles className="h-6 w-6" />
          AI Answer
          <Badge variant="secondary" className="ml-2">
            {Math.round(aiAnswer.confidence * 100)}% confident
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Content */}
        <div className="prose prose-sm max-w-none">
          <p className="whitespace-pre-wrap text-gray-800">{aiAnswer.content}</p>
        </div>

        {/* Steps */}
        {steps.length > 0 && (
          <div>
            <h4 className="font-semibold flex items-center gap-2 mb-3">
              <BookOpen className="h-4 w-4" />
              Step-by-Step Solution
            </h4>
            <ol className="list-decimal list-inside space-y-2">
              {steps.map((step, index) => (
                <li key={index} className="text-sm text-gray-700">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Examples */}
        {examples.length > 0 && (
          <div>
            <h4 className="font-semibold flex items-center gap-2 mb-3">
              <Lightbulb className="h-4 w-4" />
              Practice Problems
            </h4>
            <ul className="space-y-2">
              {examples.map((example, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-700 bg-white p-3 rounded-lg border"
                >
                  {example}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related Topics */}
        {aiAnswer.relatedTopics.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Related Topics</h4>
            <div className="flex flex-wrap gap-2">
              {aiAnswer.relatedTopics.map((topic, index) => (
                <Badge key={index} variant="outline">
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Feedback */}
        <div className="flex items-center gap-4 pt-4 border-t">
          <span className="text-sm text-muted-foreground">
            Was this helpful?
          </span>
          <Button
            variant={voted === "up" ? "default" : "ghost"}
            size="sm"
            onClick={() => handleVote("up")}
            disabled={voted !== null}
          >
            <ThumbsUp className="h-4 w-4 mr-1" />
            {helpful}
          </Button>
          <Button
            variant={voted === "down" ? "destructive" : "ghost"}
            size="sm"
            onClick={() => handleVote("down")}
            disabled={voted !== null}
          >
            <ThumbsDown className="h-4 w-4 mr-1" />
            {notHelpful}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
