"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Brain, 
  Loader2, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  Trophy,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizState {
  questions: Question[];
  currentIndex: number;
  answers: (number | null)[];
  showResults: boolean;
  score: number;
}

export function AIQuizGenerator() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [numQuestions, setNumQuestions] = useState("5");
  const [isGenerating, setIsGenerating] = useState(false);
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const generateQuiz = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    
    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          topic: topic.trim(),
          difficulty,
          numQuestions: parseInt(numQuestions)
        }),
      });
      
      const data = await res.json();
      
      if (data.questions) {
        setQuiz({
          questions: data.questions,
          currentIndex: 0,
          answers: new Array(data.questions.length).fill(null),
          showResults: false,
          score: 0
        });
      }
    } catch (error) {
      console.error("Failed to generate quiz:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const selectAnswer = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || !quiz) return;
    
    const isCorrect = selectedAnswer === quiz.questions[quiz.currentIndex].correctAnswer;
    
    const newAnswers = [...quiz.answers];
    newAnswers[quiz.currentIndex] = selectedAnswer;
    
    setQuiz({
      ...quiz,
      answers: newAnswers,
      score: isCorrect ? quiz.score + 1 : quiz.score
    });
    
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (!quiz) return;
    
    if (quiz.currentIndex + 1 >= quiz.questions.length) {
      setQuiz({ ...quiz, showResults: true });
    } else {
      setQuiz({ ...quiz, currentIndex: quiz.currentIndex + 1 });
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const resetQuiz = () => {
    setQuiz(null);
    setTopic("");
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  // Quiz setup screen
  if (!quiz) {
    return (
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Quiz Generator</CardTitle>
              <p className="text-sm text-gray-500">Test your knowledge on any topic</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">What topic do you want to be quizzed on?</Label>
            <Input
              id="topic"
              placeholder="e.g., Quadratic equations, Newton's laws, Python loops..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="border-2 focus:border-purple-400"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger className="border-2 focus:border-purple-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Questions</Label>
              <Select value={numQuestions} onValueChange={setNumQuestions}>
                <SelectTrigger className="border-2 focus:border-purple-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 Questions</SelectItem>
                  <SelectItem value="5">5 Questions</SelectItem>
                  <SelectItem value="10">10 Questions</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button 
            onClick={generateQuiz}
            disabled={!topic.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Quiz...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Quiz
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Results screen
  if (quiz.showResults) {
    const percentage = Math.round((quiz.score / quiz.questions.length) * 100);
    
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-8 pb-6 text-center">
          <div className="h-20 w-20 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center mb-6">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
          <p className="text-gray-600 mb-6">Here's how you did</p>
          
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <p className="text-4xl font-bold gradient-text">{quiz.score}/{quiz.questions.length}</p>
              <p className="text-sm text-gray-500">Correct</p>
            </div>
            <div className="text-center">
              <p className={cn(
                "text-4xl font-bold",
                percentage >= 80 ? "text-green-600" : 
                percentage >= 60 ? "text-orange-600" : "text-red-600"
              )}>{percentage}%</p>
              <p className="text-sm text-gray-500">Score</p>
            </div>
          </div>
          
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={resetQuiz}>
              <RotateCcw className="mr-2 h-4 w-4" />
              New Quiz
            </Button>
            <Button 
              className="bg-gradient-to-r from-purple-600 to-orange-500"
              onClick={() => {
                setQuiz({
                  ...quiz,
                  currentIndex: 0,
                  answers: new Array(quiz.questions.length).fill(null),
                  showResults: false,
                  score: 0
                });
                setSelectedAnswer(null);
                setShowExplanation(false);
              }}
            >
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Question screen
  const currentQuestion = quiz.questions[quiz.currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Question {quiz.currentIndex + 1} of {quiz.questions.length}
          </div>
          <div className="text-sm font-medium text-purple-600">
            Score: {quiz.score}/{quiz.currentIndex}
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-orange-500 transition-all duration-300"
            style={{ width: `${((quiz.currentIndex + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <h3 className="text-lg font-semibold">{currentQuestion.question}</h3>
        
        <div className="space-y-2">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => selectAnswer(index)}
              disabled={showExplanation}
              className={cn(
                "w-full p-4 text-left rounded-xl border-2 transition-all",
                selectedAnswer === index 
                  ? showExplanation
                    ? isCorrect || index === currentQuestion.correctAnswer
                      ? "border-green-500 bg-green-50"
                      : "border-red-500 bg-red-50"
                    : "border-purple-500 bg-purple-50"
                  : showExplanation && index === currentQuestion.correctAnswer
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 hover:border-purple-300 hover:bg-purple-50/50"
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium",
                  selectedAnswer === index 
                    ? "bg-purple-500 text-white" 
                    : "bg-gray-100 text-gray-700"
                )}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showExplanation && index === currentQuestion.correctAnswer && (
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                )}
                {showExplanation && selectedAnswer === index && !isCorrect && (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
              </div>
            </button>
          ))}
        </div>
        
        {showExplanation && (
          <div className={cn(
            "p-4 rounded-xl",
            isCorrect ? "bg-green-50 border border-green-200" : "bg-orange-50 border border-orange-200"
          )}>
            <div className="flex items-center gap-2 mb-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-orange-600" />
              )}
              <span className={cn(
                "font-semibold",
                isCorrect ? "text-green-700" : "text-orange-700"
              )}>
                {isCorrect ? "Correct!" : "Not quite right"}
              </span>
            </div>
            <p className="text-sm text-gray-700">{currentQuestion.explanation}</p>
          </div>
        )}
        
        <div className="flex justify-end gap-3 pt-2">
          {!showExplanation ? (
            <Button 
              onClick={submitAnswer}
              disabled={selectedAnswer === null}
              className="bg-gradient-to-r from-purple-600 to-orange-500"
            >
              Submit Answer
            </Button>
          ) : (
            <Button 
              onClick={nextQuestion}
              className="bg-gradient-to-r from-purple-600 to-orange-500"
            >
              {quiz.currentIndex + 1 >= quiz.questions.length ? "See Results" : "Next Question"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
