"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Loader2,
  ArrowLeft,
  Sparkles,
  Code,
  ImagePlus,
  Eye,
  EyeOff,
} from "lucide-react";
import Link from "next/link";

const subjects = [
  { value: "MATH", label: "📐 Mathematics" },
  { value: "PHYSICS", label: "⚛️ Physics" },
  { value: "CHEMISTRY", label: "🧪 Chemistry" },
  { value: "BIOLOGY", label: "🧬 Biology" },
  { value: "COMPUTER_SCIENCE", label: "💻 Computer Science" },
  { value: "ENGLISH", label: "📚 English" },
  { value: "HISTORY", label: "🏛️ History" },
  { value: "GEOGRAPHY", label: "🌍 Geography" },
  { value: "ECONOMICS", label: "📈 Economics" },
  { value: "OTHER", label: "📝 Other" },
];

const difficulties = [
  { value: "EASY", label: "Easy", color: "bg-green-100 text-green-800" },
  { value: "MEDIUM", label: "Medium", color: "bg-yellow-100 text-yellow-800" },
  { value: "HARD", label: "Hard", color: "bg-red-100 text-red-800" },
];

const codeLanguages = [
  "python",
  "javascript",
  "java",
  "c",
  "cpp",
  "csharp",
  "html",
  "css",
  "sql",
  "other",
];

export default function NewDoubtPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "",
    chapter: "",
    topic: "",
    difficulty: "MEDIUM",
    code: "",
    codeLanguage: "python",
    anonymous: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.subject) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/doubts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create doubt");
      }

      toast.success("Doubt posted! AI is analyzing...");
      router.push(`/doubt/${data.doubtId}`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to post doubt"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please sign in to ask a doubt</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Ask a Doubt
            </CardTitle>
            <CardDescription>
              Describe your doubt clearly. Our AI will try to answer instantly!
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., How to solve quadratic equations?"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  maxLength={200}
                />
                <p className="text-xs text-muted-foreground">
                  {formData.title.length}/200 characters
                </p>
              </div>

              {/* Subject & Difficulty */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>
                    Subject <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) =>
                      setFormData({ ...formData, subject: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject.value} value={subject.value}>
                          {subject.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Difficulty</Label>
                  <div className="flex gap-2">
                    {difficulties.map((diff) => (
                      <button
                        key={diff.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, difficulty: diff.value })
                        }
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                          formData.difficulty === diff.value
                            ? diff.color + " ring-2 ring-offset-2 ring-primary"
                            : "bg-muted hover:bg-muted/80"
                        }`}
                      >
                        {diff.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chapter & Topic */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="chapter">Chapter (Optional)</Label>
                  <Input
                    id="chapter"
                    placeholder="e.g., Algebra"
                    value={formData.chapter}
                    onChange={(e) =>
                      setFormData({ ...formData, chapter: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="topic">Topic (Optional)</Label>
                  <Input
                    id="topic"
                    placeholder="e.g., Quadratic Formula"
                    value={formData.topic}
                    onChange={(e) =>
                      setFormData({ ...formData, topic: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">
                  Describe your doubt <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Explain your doubt in detail. What have you tried? Where are you stuck?"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                  rows={6}
                  className="resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Tip: The more details you provide, the better the answer!
                </p>
              </div>

              {/* Code Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Add Code (Optional)
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCode(!showCode)}
                  >
                    {showCode ? "Hide Code" : "Show Code Editor"}
                  </Button>
                </div>

                {showCode && (
                  <div className="space-y-2">
                    <Select
                      value={formData.codeLanguage}
                      onValueChange={(value) =>
                        setFormData({ ...formData, codeLanguage: value })
                      }
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {codeLanguages.map((lang) => (
                          <SelectItem key={lang} value={lang}>
                            {lang.charAt(0).toUpperCase() + lang.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Textarea
                      placeholder="Paste your code here..."
                      value={formData.code}
                      onChange={(e) =>
                        setFormData({ ...formData, code: e.target.value })
                      }
                      rows={10}
                      className="font-mono text-sm"
                    />
                  </div>
                )}
              </div>

              {/* Anonymous Toggle */}
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  {formData.anonymous ? (
                    <EyeOff className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Eye className="h-5 w-5 text-muted-foreground" />
                  )}
                  <div>
                    <p className="font-medium">Post Anonymously</p>
                    <p className="text-sm text-muted-foreground">
                      Your name won&apos;t be shown with this doubt
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, anonymous: !formData.anonymous })
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.anonymous ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.anonymous ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Posting & Getting AI Answer...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Post Doubt & Get AI Answer
                    </>
                  )}
                </Button>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                By posting, you agree to our community guidelines
              </p>
            </CardContent>
          </form>
        </Card>
      </div>
    </div>
  );
}
