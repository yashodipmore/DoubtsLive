import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const then = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  return formatDate(date);
}

export function getSubjectEmoji(subject: string): string {
  const emojis: Record<string, string> = {
    MATH: "📐",
    PHYSICS: "⚛️",
    CHEMISTRY: "🧪",
    BIOLOGY: "🧬",
    COMPUTER_SCIENCE: "💻",
    ENGLISH: "📚",
    HISTORY: "🏛️",
    GEOGRAPHY: "🌍",
    ECONOMICS: "📈",
    OTHER: "📝",
  };
  return emojis[subject] || "📝";
}

export function getSubjectColor(subject: string): string {
  const colors: Record<string, string> = {
    MATH: "bg-blue-100 text-blue-800",
    PHYSICS: "bg-purple-100 text-purple-800",
    CHEMISTRY: "bg-green-100 text-green-800",
    BIOLOGY: "bg-emerald-100 text-emerald-800",
    COMPUTER_SCIENCE: "bg-orange-100 text-orange-800",
    ENGLISH: "bg-pink-100 text-pink-800",
    HISTORY: "bg-amber-100 text-amber-800",
    GEOGRAPHY: "bg-teal-100 text-teal-800",
    ECONOMICS: "bg-indigo-100 text-indigo-800",
    OTHER: "bg-gray-100 text-gray-800",
  };
  return colors[subject] || "bg-gray-100 text-gray-800";
}

export function getDifficultyColor(difficulty: string): string {
  const colors: Record<string, string> = {
    EASY: "bg-green-100 text-green-800",
    MEDIUM: "bg-yellow-100 text-yellow-800",
    HARD: "bg-red-100 text-red-800",
  };
  return colors[difficulty] || "bg-gray-100 text-gray-800";
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    OPEN: "bg-blue-100 text-blue-800",
    AI_ANSWERED: "bg-purple-100 text-purple-800",
    PEER_ANSWERED: "bg-green-100 text-green-800",
    RESOLVED: "bg-emerald-100 text-emerald-800",
    CLOSED: "bg-gray-100 text-gray-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}
