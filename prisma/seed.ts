import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create badges
  const badges = await Promise.all([
    prisma.badge.upsert({
      where: { name: "Newcomer" },
      update: {},
      create: {
        name: "Newcomer",
        description: "Welcome to DoubtsLive!",
        icon: "🌱",
        pointsRequired: 0,
      },
    }),
    prisma.badge.upsert({
      where: { name: "Rising Star" },
      update: {},
      create: {
        name: "Rising Star",
        description: "Earned 50 points",
        icon: "⭐",
        pointsRequired: 50,
      },
    }),
    prisma.badge.upsert({
      where: { name: "Helper" },
      update: {},
      create: {
        name: "Helper",
        description: "Earned 200 points",
        icon: "🌟",
        pointsRequired: 200,
      },
    }),
    prisma.badge.upsert({
      where: { name: "Expert" },
      update: {},
      create: {
        name: "Expert",
        description: "Earned 500 points",
        icon: "🎓",
        pointsRequired: 500,
      },
    }),
    prisma.badge.upsert({
      where: { name: "Guru" },
      update: {},
      create: {
        name: "Guru",
        description: "Earned 1000 points",
        icon: "🧙",
        pointsRequired: 1000,
      },
    }),
  ]);

  console.log("✅ Created badges:", badges.length);

  // Create test users
  const hashedPassword = await hash("Test@123", 12);

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@test.com" },
    update: {},
    create: {
      email: "teacher@test.com",
      password: hashedPassword,
      name: "Priya Sharma",
      role: "TEACHER",
      school: "Delhi Public School",
      points: 0,
    },
  });

  const student1 = await prisma.user.upsert({
    where: { email: "student@test.com" },
    update: {},
    create: {
      email: "student@test.com",
      password: hashedPassword,
      name: "Rahul Kumar",
      role: "STUDENT",
      grade: 10,
      school: "Delhi Public School",
      points: 150,
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: "student2@test.com" },
    update: {},
    create: {
      email: "student2@test.com",
      password: hashedPassword,
      name: "Ananya Singh",
      role: "STUDENT",
      grade: 11,
      school: "Kendriya Vidyalaya",
      points: 280,
    },
  });

  const student3 = await prisma.user.upsert({
    where: { email: "student3@test.com" },
    update: {},
    create: {
      email: "student3@test.com",
      password: hashedPassword,
      name: "Arjun Patel",
      role: "STUDENT",
      grade: 12,
      school: "Modern School",
      points: 420,
    },
  });

  console.log("✅ Created users");

  // Create sample doubts
  const doubt1 = await prisma.doubt.create({
    data: {
      title: "How to solve quadratic equations using the quadratic formula?",
      description: `I'm stuck on solving quadratic equations. I know the formula is x = (-b ± √(b²-4ac)) / 2a, but I'm confused about when to use + and when to use -.

For example, in the equation 2x² + 5x - 3 = 0, how do I get both roots?

Can someone explain step by step?`,
      subject: "MATH",
      chapter: "Quadratic Equations",
      topic: "Quadratic Formula",
      difficulty: "MEDIUM",
      authorId: student1.id,
      status: "AI_ANSWERED",
    },
  });

  // Create AI answer for doubt1
  await prisma.aIAnswer.create({
    data: {
      doubtId: doubt1.id,
      content: `Great question! The quadratic formula gives us both roots of a quadratic equation. Let me explain:

The ± symbol means you calculate TWO values:
1. One using + (addition)
2. One using - (subtraction)

For your equation 2x² + 5x - 3 = 0:
- a = 2, b = 5, c = -3

Using the formula:
x = (-5 ± √(25 - 4(2)(-3))) / (2 × 2)
x = (-5 ± √(25 + 24)) / 4
x = (-5 ± √49) / 4
x = (-5 ± 7) / 4

So:
- First root: x = (-5 + 7) / 4 = 2/4 = 0.5
- Second root: x = (-5 - 7) / 4 = -12/4 = -3

Both x = 0.5 and x = -3 are solutions!`,
      steps: [
        "Identify a, b, c from the equation ax² + bx + c = 0",
        "Calculate the discriminant: b² - 4ac",
        "Find the square root of discriminant",
        "Calculate x using the + sign: x₁ = (-b + √D) / 2a",
        "Calculate x using the - sign: x₂ = (-b - √D) / 2a",
      ],
      examples: [
        "Try solving: x² - 5x + 6 = 0 (Answer: x = 2 or x = 3)",
        "Try solving: x² + 4x + 4 = 0 (Answer: x = -2, repeated root)",
        "Try solving: 3x² - 12x + 9 = 0 (Answer: x = 1 or x = 3)",
      ],
      relatedTopics: ["Discriminant", "Nature of Roots", "Completing the Square"],
      confidence: 0.95,
    },
  });

  const doubt2 = await prisma.doubt.create({
    data: {
      title: "Why does my Python code give IndentationError?",
      description: `I'm learning Python and my code keeps giving IndentationError. Here's my code:

def greet(name):
print("Hello, " + name)
    return name

greet("World")

What am I doing wrong?`,
      subject: "COMPUTER_SCIENCE",
      chapter: "Python Basics",
      topic: "Indentation",
      difficulty: "EASY",
      code: `def greet(name):
print("Hello, " + name)
    return name

greet("World")`,
      codeLanguage: "python",
      authorId: student2.id,
      status: "AI_ANSWERED",
    },
  });

  await prisma.aIAnswer.create({
    data: {
      doubtId: doubt2.id,
      content: `In Python, indentation is not just for readability - it's part of the syntax! Python uses indentation to define code blocks.

Your error is that the print and return statements inside the function are not properly indented.

Here's the corrected code:

\`\`\`python
def greet(name):
    print("Hello, " + name)
    return name

greet("World")
\`\`\`

Notice how both print and return are indented with 4 spaces (or 1 tab). This tells Python they belong inside the greet function.`,
      steps: [
        "All code inside a function must be indented",
        "Use 4 spaces (or 1 tab) consistently",
        "Make sure all lines in the same block have the same indentation",
        "Never mix tabs and spaces",
      ],
      examples: [
        "Try creating a function that adds two numbers",
        "Create an if-else statement with proper indentation",
      ],
      relatedTopics: ["Python Functions", "Code Blocks", "PEP 8 Style Guide"],
      confidence: 0.98,
    },
  });

  const doubt3 = await prisma.doubt.create({
    data: {
      title: "Explain Newton's Third Law with real-life examples",
      description: `I understand that Newton's Third Law says "For every action, there is an equal and opposite reaction" but I don't understand how it applies in real life.

Can someone give me some everyday examples that I can relate to?`,
      subject: "PHYSICS",
      chapter: "Laws of Motion",
      topic: "Newton's Third Law",
      difficulty: "EASY",
      authorId: student1.id,
      anonymous: true,
      status: "PEER_ANSWERED",
    },
  });

  // Create peer answer
  await prisma.answer.create({
    data: {
      doubtId: doubt3.id,
      authorId: student3.id,
      content: `Here are some simple real-life examples of Newton's Third Law:

**1. Walking** 🚶
When you walk, your foot pushes backward against the ground (action). The ground pushes your foot forward (reaction), which moves you forward!

**2. Swimming** 🏊
When you swim, your hands push water backward (action). The water pushes you forward (reaction).

**3. Jumping** 🦘
When you jump, you push down on the ground (action). The ground pushes you up (reaction).

**4. Rocket Launch** 🚀
A rocket pushes hot gases downward (action). The gases push the rocket upward (reaction). This is how rockets can fly in space!

**5. Sitting on a Chair** 🪑
You push down on the chair (your weight - action). The chair pushes up on you (reaction). That's why you don't fall through!

The key thing to remember: The action and reaction forces act on DIFFERENT objects. When you push the ground, the ground pushes YOU, not itself.

Hope this helps! Let me know if you need more examples.`,
      verified: true,
    },
  });

  console.log("✅ Created sample doubts with answers");

  console.log("\n🎉 Database seeded successfully!");
  console.log("\n📝 Test Accounts:");
  console.log("   Teacher: teacher@test.com / Test@123");
  console.log("   Student: student@test.com / Test@123");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
