# 🎓 DoubtsLive - AI-Powered Student Doubt Solving Platform

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css" />
  <img src="https://img.shields.io/badge/AI-Groq-FF6B6B?style=for-the-badge" />
</div>

<br />

<div align="center">
  <strong>🚀 Revolutionizing Student Learning with AI + Peer Collaboration</strong>
</div>

---

## 📋 Problem Statement

Students often struggle with homework and concepts, especially during non-school hours when teachers aren't available. Existing platforms either:
- Provide answers without explanation (harmful to learning)
- Have slow response times
- Lack quality control
- Miss the peer-to-peer learning element

## 💡 Our Solution

**DoubtsLive** is a comprehensive doubt-solving platform that combines:

1. **⚡ Instant AI Answers** - Get step-by-step solutions within seconds using Groq's ultra-fast LLM
2. **👥 Peer Collaboration** - Learn from fellow students and help others
3. **✅ Teacher Verification** - Quality assurance from verified educators
4. **🏆 Gamification** - Points, badges, and leaderboards to motivate participation

## ✨ Key Features

### For Students
- 📝 Post doubts with text, code, and images
- 🤖 Get instant AI-generated solutions with step-by-step explanations
- 💬 Receive answers from peers and teachers
- 🎯 Track learning progress with points and achievements
- 🔒 Option to post anonymously

### For Teachers
- ✔️ Verify peer answers for quality assurance
- 📊 Access analytics dashboard
- 🏅 Earn recognition for contributions

### AI Capabilities
- Subject-specific expertise (Math, Physics, Chemistry, Biology, Computer Science)
- Step-by-step problem solving
- Code explanation and debugging
- Related topic suggestions
- Confidence scoring

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Database** | PostgreSQL (Neon.tech) |
| **ORM** | Prisma |
| **Authentication** | NextAuth.js |
| **AI** | Groq (Llama 3.3 70B) |
| **Styling** | Tailwind CSS + shadcn/ui |
| **File Upload** | Uploadthing |
| **Icons** | Lucide React |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL database (or Neon.tech account)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/doubtslive.git
cd doubtslive
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
DATABASE_URL="your-postgresql-url"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
GROQ_API_KEY="your-groq-api-key"
UPLOADTHING_TOKEN="your-uploadthing-token"
```

4. **Set up the database**
```bash
npx prisma db push
npx prisma db seed
```

5. **Start the development server**
```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

## 📦 Project Structure

```
doubtslive/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data script
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── doubt/         # Doubt pages
│   │   └── (auth)/        # Auth pages
│   ├── components/
│   │   ├── ui/            # UI components
│   │   ├── dashboard/     # Dashboard components
│   │   └── doubt/         # Doubt components
│   └── lib/
│       ├── ai.ts          # Groq AI integration
│       ├── db.ts          # Prisma client
│       ├── badges.ts      # Badge system
│       └── utils.ts       # Utility functions
└── public/                # Static assets
```

## 🎮 Gamification System

| Action | Points |
|--------|--------|
| Post a doubt | +1 |
| Answer a doubt | +3 |
| Answer accepted | +10 |
| Answer verified by teacher | +15 |
| Receive upvote | +2 |
| Earn badge | +5 |

### Badges
- 🌟 **First Doubt** - Post your first doubt
- 💡 **First Answer** - Help someone for the first time
- 🔥 **Helpful Hero** - Get 10+ upvotes
- 🎯 **Problem Solver** - 5 accepted answers
- ✅ **Verified Expert** - 3 teacher-verified answers

## 🔐 Test Accounts

For demo purposes, the following accounts are seeded:

| Role | Email | Password |
|------|-------|----------|
| Teacher | teacher@test.com | Test@123 |
| Student | student@test.com | Test@123 |

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
  <strong>Built with ❤️ for Students, by Students</strong>
  <br />
  <sub>Hackathon Project 2025</sub>
</div>
