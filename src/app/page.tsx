import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Users,
  Trophy,
  Zap,
  CheckCircle,
  ArrowRight,
  Brain,
  BookOpen,
  Shield,
  Star,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Professional Floating Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50">
        <div className="backdrop-blur-xl border border-gray-200/50 rounded-2xl px-6 py-3 shadow-lg" style={{ backgroundColor: 'rgba(245, 245, 247, 0.85)' }}>
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Brain className="h-7 w-7 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">DoubtsLive</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                How it Works
              </Link>
              <Link href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Reviews
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-purple-600 hover:bg-purple-700 text-sm font-medium px-5 rounded-xl text-white">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Realistic MacBook */}
      <section className="pt-28 pb-16 px-6 bg-dots min-h-screen flex items-center justify-center">
        <div className="w-full max-w-5xl mx-auto">
          {/* MacBook Style Laptop - Screen Only */}
          <div className="relative mx-auto">
            {/* Screen Frame */}
            <div className="bg-[#0d0d0d] rounded-t-2xl p-3 shadow-2xl">
              {/* Camera */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#1a1a1a]"></div>
              
              {/* Screen */}
              <div className="bg-white rounded-lg overflow-hidden">
                {/* Browser Bar */}
                <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-white rounded-lg px-4 py-1.5 text-xs text-gray-500 border border-gray-200 w-72 text-center">
                      doubtslive.com
                    </div>
                  </div>
                </div>

                {/* Content Inside Screen */}
                <div className="p-10 md:p-14 flex flex-col items-center justify-center text-center" style={{ minHeight: "420px" }}>
                  <p className="text-purple-600 text-sm font-medium mb-4">AI-Powered Learning Platform</p>
                  
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
                    Your Doubts, <span className="text-purple-600">Solved</span>
                    <br />in Minutes
                  </h1>
                  
                  <p className="text-gray-600 max-w-lg mx-auto mb-8">
                    Get instant AI-powered answers to your academic questions. 
                    Learn from peers, earn rewards, and master any subject.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                    <Link href="/signup">
                      <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 h-11 font-medium rounded-lg">
                        Start Learning Free
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="#how-it-works">
                      <Button size="lg" variant="outline" className="px-8 h-11 font-medium rounded-lg border-gray-300 text-gray-700">
                        See How It Works
                      </Button>
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>100% Free</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>No Credit Card</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Instant AI Answers</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base - Just the chin */}
            <div className="relative">
              <div className="h-4 bg-gradient-to-b from-[#c0c0c0] to-[#a0a0a0] rounded-b-xl mx-[8%]"></div>
              <div className="h-1 bg-[#888] rounded-b-lg mx-[10%]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-white border-y border-gray-100">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10K+", label: "Active Students" },
              { value: "50K+", label: "Doubts Solved" },
              { value: "<3s", label: "AI Response" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-dots">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <p className="text-purple-600 font-medium mb-2 text-sm">Features</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Everything you need to learn smarter
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Powerful tools designed to transform how students learn.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "AI Doubt Solver",
                description: "Get instant, step-by-step explanations powered by advanced AI."
              },
              {
                icon: Users,
                title: "Peer Learning",
                description: "Connect with classmates, help each other, earn XP."
              },
              {
                icon: Trophy,
                title: "Gamification",
                description: "Earn points, unlock badges, compete on leaderboards."
              },
              {
                icon: Shield,
                title: "Teacher Verified",
                description: "Teachers can verify answers for accuracy."
              },
              {
                icon: BookOpen,
                title: "All Subjects",
                description: "Math, Science, Programming - comprehensive coverage."
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "AI answers in under 3 seconds. No waiting."
              },
            ].map((feature, i) => (
              <div 
                key={i}
                className="p-6 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors"
              >
                <feature.icon className="h-6 w-6 text-purple-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <p className="text-purple-600 font-medium mb-2 text-sm">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Three steps to mastery
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Ask Your Doubt", description: "Type your question, add images or code." },
              { step: "2", title: "Get AI Answer", description: "Receive detailed explanations in seconds." },
              { step: "3", title: "Learn & Grow", description: "Master concepts, earn points, help others." },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-purple-600 text-purple-600 text-lg font-semibold mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-dots">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <p className="text-purple-600 font-medium mb-2 text-sm">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Loved by students
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Priya Sharma", role: "Class 12 Student", text: "DoubtsLive saved my board exams! Got instant help at midnight." },
              { name: "Rahul Verma", role: "JEE Aspirant", text: "The AI explanations are incredibly detailed. Like a private tutor 24/7." },
              { name: "Dr. Amit Kumar", role: "Physics Teacher", text: "Finally a platform that complements classroom teaching." },
            ].map((review, i) => (
              <div key={i} className="p-6 border border-gray-200 rounded-xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">&quot;{review.text}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gray-200" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-purple-600">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to transform your learning?
          </h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Join thousands of students learning smarter with DoubtsLive.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 h-11 font-medium rounded-lg">
              Get Started Free
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-gray-900">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-white" />
              <span className="text-lg font-semibold text-white">DoubtsLive</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="#" className="hover:text-white">Privacy</Link>
              <Link href="#" className="hover:text-white">Terms</Link>
              <Link href="#" className="hover:text-white">Contact</Link>
            </div>
            
            <p className="text-sm text-gray-500">
              © 2026 DoubtsLive. Built for students.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
