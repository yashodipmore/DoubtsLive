"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, CheckCircle, Shield } from "lucide-react";
import { toast } from "sonner";

interface AnswerActionsProps {
  doubtId: string;
  answerId: string;
  initialUpvotes: number;
  isAccepted: boolean;
  isVerified: boolean;
  isDoubtAuthor: boolean;
  isTeacher: boolean;
  currentUserId?: string;
}

export function AnswerActions({
  doubtId,
  answerId,
  initialUpvotes,
  isAccepted,
  isVerified,
  isDoubtAuthor,
  isTeacher,
  currentUserId,
}: AnswerActionsProps) {
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [hasUpvoted, setHasUpvoted] = useState(false);
  const [accepted, setAccepted] = useState(isAccepted);
  const [verified, setVerified] = useState(isVerified);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpvote = async () => {
    if (!currentUserId) {
      toast.error("Please login to upvote");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/doubts/${doubtId}/answers/${answerId}/upvote`,
        { method: "POST" }
      );

      if (res.ok) {
        const data = await res.json();
        setHasUpvoted(data.upvoted);
        setUpvotes((prev) => (data.upvoted ? prev + 1 : prev - 1));
        toast.success(data.message);
      } else {
        const error = await res.json();
        toast.error(error.error || "Failed to upvote");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAccept = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/doubts/${doubtId}/answers/${answerId}/accept`,
        { method: "POST" }
      );

      if (res.ok) {
        const data = await res.json();
        setAccepted(data.accepted);
        toast.success(data.message);
        // Refresh page to update other answers' accepted state
        window.location.reload();
      } else {
        const error = await res.json();
        toast.error(error.error || "Failed to accept answer");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/doubts/${doubtId}/answers/${answerId}/verify`,
        { method: "POST" }
      );

      if (res.ok) {
        const data = await res.json();
        setVerified(data.verified);
        toast.success(data.message);
      } else {
        const error = await res.json();
        toast.error(error.error || "Failed to verify answer");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* Upvote Button */}
      <Button
        variant={hasUpvoted ? "default" : "ghost"}
        size="sm"
        onClick={handleUpvote}
        disabled={isLoading}
        className="gap-1"
      >
        <ThumbsUp className={`h-4 w-4 ${hasUpvoted ? "fill-current" : ""}`} />
        {upvotes}
      </Button>

      {/* Badges */}
      {verified && (
        <Badge variant="success" className="text-xs">
          <Shield className="h-3 w-3 mr-1" />
          Teacher Verified
        </Badge>
      )}
      {accepted && (
        <Badge className="bg-green-500 text-white text-xs">
          <CheckCircle className="h-3 w-3 mr-1" />
          Accepted
        </Badge>
      )}

      {/* Accept Button - only for doubt author */}
      {isDoubtAuthor && !accepted && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleAccept}
          disabled={isLoading}
          className="gap-1 text-green-600 hover:text-green-700 hover:bg-green-50"
        >
          <CheckCircle className="h-4 w-4" />
          Accept Answer
        </Button>
      )}

      {/* Verify Button - only for teachers */}
      {isTeacher && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleVerify}
          disabled={isLoading}
          className={`gap-1 ${
            verified
              ? "text-orange-600 hover:text-orange-700"
              : "text-blue-600 hover:text-blue-700 hover:bg-blue-50"
          }`}
        >
          <Shield className="h-4 w-4" />
          {verified ? "Unverify" : "Verify"}
        </Button>
      )}
    </div>
  );
}
