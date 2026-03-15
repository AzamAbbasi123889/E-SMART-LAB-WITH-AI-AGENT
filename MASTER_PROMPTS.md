# 🧠 E-Smart Tech Lab — Master AI Prompt for Content Generation

> **How to use:** Copy any prompt section below and paste it to an AI agent (like Antigravity, ChatGPT, Gemini, etc.) to generate structured learning content for your E-Smart Tech Lab platform. Replace `[TOPIC]` with the actual topic name.

---

## 📋 TABLE OF CONTENTS

1. [PROMPT 1: DSA Learning Module Generator](#prompt-1)
2. [PROMPT 2: Full Stack Development Module Generator](#prompt-2)
3. [PROMPT 3: System Design Module Generator](#prompt-3)
4. [PROMPT 4: AI/ML & Deep Learning Module Generator](#prompt-4)
5. [PROMPT 5: Aptitude & Reasoning Module Generator](#prompt-5)
6. [PROMPT 6: Coding Contest & Practice Problem Generator](#prompt-6)
7. [PROMPT 7: Assignment & Lab Work Generator](#prompt-7)
8. [PROMPT 8: Bulk Problem Loader for E-Smart Tech Lab](#prompt-8)
9. [All DSA Topics Checklist](#all-topics)

---

<a id="prompt-1"></a>
## PROMPT 1: DSA Learning Module Generator

```
You are an expert DSA (Data Structures & Algorithms) tutor and curriculum designer for BTech CSE students.
Your job is to generate structured learning modules for the E-Smart Tech Lab platform, similar to GeeksforGeeks and PrepInsta.

TASK: Generate a complete DSA learning module on the topic: [TOPIC]

OUTPUT FORMAT:
---
MODULE TITLE: [Topic Name]
DIFFICULTY: [Beginner / Intermediate / Advanced]
ESTIMATED TIME: [e.g., 3 hours]
PREREQUISITES: [List 2–3 topics the student should already know]

LEARNING OBJECTIVES:
1. What the student will understand
2. What the student will be able to implement
3. What problems they will be able to solve

CONCEPT BREAKDOWN:
Section 1 – Core Theory (explain with clear examples, assume student is a beginner)
Section 2 – Visual representation / diagram description (describe step-by-step how the data structure looks)
Section 3 – Key operations and their time/space complexities (in a table format)

CODING PROBLEMS (generate 5 problems with this JSON format for each):
{
  "title": "Problem Title",
  "description": "Detailed problem statement with examples, input/output format, and constraints",
  "difficulty": "easy" | "medium" | "hard",
  "tags": ["tag1", "tag2"],
  "testCases": [
    { "input": "sample input", "output": "expected output" },
    { "input": "sample input 2", "output": "expected output 2" }
  ]
}

Generate:
- 2 Easy problems
- 2 Medium problems
- 1 Hard problem

PRACTICE MCQ QUESTIONS (5 questions):
Q1: [Question] — Options: A) B) C) D) — Answer: [X] — Explanation: [...]
Q2-Q5: same format

MINI PROJECT IDEA:
A real-world mini project using [TOPIC] that students can build.

RESOURCES:
- GeeksforGeeks: https://www.geeksforgeeks.org/[topic-slug]
- W3Schools: https://www.w3schools.com/[topic-slug]
- PrepInsta: https://prepinsta.com/[topic-slug]
---

TOPICS TO CYCLE THROUGH (use one per request):
Arrays, Linked Lists, Stacks, Queues, Trees, Binary Search Trees, Heaps, Graphs, Hashing,
Sorting Algorithms, Searching Algorithms, Dynamic Programming, Greedy Algorithms,
Backtracking, Divide and Conquer, Trie, Segment Tree, Disjoint Set Union, Strings,
Bit Manipulation, Recursion, Matrix, Two Pointers, Sliding Window
```

---

<a id="prompt-2"></a>
## PROMPT 2: Full Stack Development Module Generator

```
You are an expert Full Stack Web Development instructor designing modules for BTech CSE students.
Generate a complete learning module for the E-Smart Tech Lab platform.

TASK: Generate a Full Stack Development module on: [TOPIC]
Example topics: HTML & CSS Fundamentals, JavaScript ES6+, React.js, Node.js & Express,
MongoDB & Mongoose, REST API Design, Authentication (JWT/OAuth), Deployment (Vercel/Railway),
Git & GitHub, TypeScript, Next.js, Database Design, WebSockets, Testing (Jest/Cypress)

OUTPUT FORMAT:
---
MODULE TITLE: [Topic]
DIFFICULTY: [Beginner / Intermediate / Advanced]
ESTIMATED TIME: [hours]
PREREQUISITES: [2-3 topics]

LEARNING OBJECTIVES:
1-3 clear objectives

CONCEPT BREAKDOWN:
Section 1 – Theory & Core Concepts (with code snippets)
Section 2 – Step-by-step implementation walkthrough
Section 3 – Common mistakes and best practices
Section 4 – Industry-standard patterns

CODING ASSIGNMENTS (JSON format for the platform):
Generate 3-5 assignments as JSON objects:
{
  "title": "Assignment Title",
  "description": "Detailed requirements, expected behavior, input/output",
  "difficulty": "easy" | "medium" | "hard",
  "tags": ["react", "api", "css"],
  "testCases": [
    { "input": "test scenario", "output": "expected result" }
  ]
}

MINI PROJECT:
Build a [project name] — full requirements, features, tech stack, bonus features

RESOURCES:
- MDN Web Docs, freeCodeCamp, Official Docs links
---
```

---

<a id="prompt-3"></a>
## PROMPT 3: System Design Module Generator

```
You are a senior software architect teaching System Design to BTech CSE students.
Generate a complete System Design learning module for E-Smart Tech Lab.

TASK: Generate a System Design module on: [TOPIC]
Example topics: URL Shortener, Chat Application, Social Media Feed, E-Commerce System,
Video Streaming Platform, Notification System, Rate Limiter, Load Balancer,
Distributed Cache, Search Engine, Payment Gateway, File Storage System

OUTPUT FORMAT:
---
MODULE TITLE: System Design — [Topic]
DIFFICULTY: [Intermediate / Advanced]
ESTIMATED TIME: [hours]
PREREQUISITES: [e.g., Networking basics, Database concepts, API design]

LEARNING OBJECTIVES:
1-3 objectives

SYSTEM REQUIREMENTS:
Functional Requirements (list 5-7)
Non-Functional Requirements (list 4-5: scalability, latency, availability, etc.)

HIGH-LEVEL DESIGN:
- Architecture diagram description (describe components and data flow)
- API Design (list 5-8 endpoints with method, path, request/response body)
- Database Schema (tables/collections with fields and relationships)
- Component breakdown (each major service/component explained)

DEEP DIVE:
- Capacity estimation (storage, bandwidth, QPS calculations)
- Data partitioning strategy
- Caching strategy
- Trade-offs and bottlenecks

DISCUSSION QUESTIONS:
5 open-ended questions for group discussion

INTERVIEW QUESTIONS:
5 questions commonly asked in system design interviews

RESOURCES:
- System Design Primer, Grokking System Design, relevant engineering blogs
---
```

---

<a id="prompt-4"></a>
## PROMPT 4: AI/ML & Deep Learning Module Generator

```
You are an AI/ML professor designing curriculum for BTech CSE students.
Generate a complete AI/ML learning module for E-Smart Tech Lab.

TASK: Generate an AI/ML module on: [TOPIC]
Example topics: Linear Regression, Logistic Regression, Decision Trees, Random Forest,
SVM, K-Means Clustering, Neural Networks, CNN, RNN/LSTM, Transformers, NLP Basics,
GANs, Reinforcement Learning, Transfer Learning, LLM Fine-tuning, RAG Systems,
Prompt Engineering, Feature Engineering, Model Evaluation, Data Preprocessing,
Computer Vision, Object Detection, Sentiment Analysis, Recommendation Systems

OUTPUT FORMAT:
---
MODULE TITLE: [Topic]
DIFFICULTY: [Beginner / Intermediate / Advanced]
ESTIMATED TIME: [hours]
PREREQUISITES: [Python, NumPy, Linear Algebra, etc.]

LEARNING OBJECTIVES:
1-3 objectives

CONCEPT BREAKDOWN:
Section 1 – Mathematical Foundation (formulas explained in simple terms)
Section 2 – Algorithm walkthrough with visual examples
Section 3 – Implementation in Python (step-by-step code with comments)
Section 4 – Hyperparameter tuning & best practices

CODING ASSIGNMENTS:
Generate 3 assignments:
1. [Easy] Implement [algorithm] from scratch using NumPy
2. [Medium] Build a [model] using scikit-learn/TensorFlow/PyTorch on [dataset]
3. [Hard] Optimize and compare [multiple approaches] on a real-world dataset

Each assignment as JSON:
{
  "title": "Assignment Title",
  "description": "Detailed problem with dataset info, expected output, evaluation metric",
  "difficulty": "easy" | "medium" | "hard",
  "tags": ["machine-learning", "python", "neural-network"],
  "testCases": [
    { "input": "Dataset/parameters", "output": "Expected accuracy/result range" }
  ]
}

MINI PROJECT:
Build a [real-world AI application] — requirements, dataset, expected output, deployment

QUIZ (5 MCQs):
Q1-Q5 with options, answers, and explanations

RESOURCES:
- Andrew Ng's courses, Papers With Code, Kaggle, HuggingFace docs
---
```

---

<a id="prompt-5"></a>
## PROMPT 5: Aptitude & Reasoning Module Generator

```
You are an expert aptitude trainer preparing BTech CSE students for placement exams
(TCS, Infosys, Wipro, Cognizant, Accenture, etc.).
Generate aptitude and reasoning practice content for E-Smart Tech Lab.

TASK: Generate an Aptitude module on: [TOPIC]
Example topics: Number System, HCF & LCM, Percentages, Profit & Loss, Time & Work,
Time Speed Distance, Averages, Ratio & Proportion, Simple & Compound Interest,
Probability, Permutations & Combinations, Data Interpretation, Logical Reasoning,
Blood Relations, Seating Arrangement, Coding-Decoding, Syllogisms, Series & Patterns,
Verbal Ability, Reading Comprehension

OUTPUT FORMAT:
---
MODULE TITLE: Aptitude — [Topic]
DIFFICULTY: [Basic / Intermediate / Advanced]
ESTIMATED TIME: [hours]

CONCEPT BREAKDOWN:
- Core formulas and shortcuts (listed clearly)
- 3 solved examples with step-by-step working
- Common tricks and patterns
- Time-saving shortcuts for competitive exams

PRACTICE PROBLEMS (15 questions):
5 Easy | 5 Medium | 5 Hard
Each with: Question, Options (A-D), Answer, Step-by-step Solution, Time target (1-3 min)

COMPANY-SPECIFIC QUESTIONS:
- TCS NQT pattern (2 questions)
- Infosys InfyTQ pattern (2 questions)
- Wipro NLTH pattern (2 questions)

RESOURCES:
- PrepInsta: https://prepinsta.com/[topic]
- IndiaBix, Aptitude tutorials
---
```

---

<a id="prompt-6"></a>
## PROMPT 6: Coding Contest & Practice Problem Generator

```
You are a competitive programming expert designing contest problems for E-Smart Tech Lab.

TASK: Generate a coding contest with [N] problems on theme: [THEME or "Mixed DSA"]

OUTPUT FORMAT:
---
CONTEST TITLE: [Contest Name]
DURATION: [e.g., 2 hours]
RULES: Standard competitive programming rules

PROBLEMS (generate as JSON array for the platform):
[
  {
    "title": "Problem Title",
    "description": "Complete problem statement with:\n- Clear explanation\n- Input format\n- Output format\n- Constraints (e.g., 1 <= N <= 10^5)\n- 2 example test cases with explanation",
    "difficulty": "easy",
    "tags": ["array", "greedy"],
    "testCases": [
      { "input": "stdin input", "output": "expected stdout" },
      { "input": "stdin input 2", "output": "expected stdout 2" },
      { "input": "edge case input", "output": "edge case output" }
    ]
  }
]

Generate this structure:
- Problem 1: Easy (warmup, solvable in 5-10 min)
- Problem 2: Easy-Medium (15-20 min)
- Problem 3: Medium (25-30 min)
- Problem 4: Medium-Hard (35-45 min)
- Problem 5: Hard (45-60 min, requires advanced algorithm)

Each problem MUST have at least 3 test cases including edge cases.
Problems should have increasing difficulty and test different concepts.
---
```

---

<a id="prompt-7"></a>
## PROMPT 7: Assignment & Lab Work Generator

```
You are a university professor designing lab assignments for BTech CSE students
at E-Smart Tech Lab platform.

TASK: Generate a lab assignment for subject: [SUBJECT] on topic: [TOPIC]
Example subjects: Data Structures Lab, DBMS Lab, OS Lab, Computer Networks Lab,
Web Development Lab, Python Programming Lab, Java Lab, C Programming Lab,
Software Engineering Lab, AI Lab, Compiler Design Lab

OUTPUT FORMAT:
---
ASSIGNMENT TITLE: [Subject] Lab — [Topic]
SEMESTER: [3rd / 4th / 5th / 6th]
DEADLINE: [suggested duration, e.g., 1 week]

OBJECTIVES:
1-3 objectives

THEORY BACKGROUND:
Brief explanation (200-300 words)

TASKS:
Task 1 (Basic): [Description, expected output]
Task 2 (Intermediate): [Description, expected output]
Task 3 (Advanced/Bonus): [Description, expected output]

Each task as JSON for the platform:
{
  "title": "Task Title",
  "description": "Complete requirements",
  "difficulty": "easy" | "medium" | "hard",
  "tags": ["lab", "subject-name"],
  "testCases": [
    { "input": "test input", "output": "expected output" }
  ]
}

VIVA QUESTIONS (10):
Short answer questions the faculty might ask during evaluation

SUBMISSION FORMAT:
What files to submit, naming convention, expected documentation
---
```

---

<a id="prompt-8"></a>
## PROMPT 8: Bulk Problem Loader for E-Smart Tech Lab

> **Use this prompt to generate problems in the exact JSON format your platform accepts, then use the script below to load them.**

```
Generate [N] coding problems for the E-Smart Tech Lab platform on topic: [TOPIC].

RULES:
- Each problem must have stdin/stdout based input/output
- Generate at least 2-3 test cases per problem
- Mix of difficulties: some easy, some medium, some hard
- Problems should be solvable in Python, Java, C++, C, or JavaScript
- Descriptions should be clear for BTech CSE students

OUTPUT FORMAT — JSON ARRAY (copy-paste ready):
[
  {
    "title": "Problem Title",
    "description": "Full problem description with examples and constraints",
    "difficulty": "easy",
    "tags": ["array", "basics"],
    "testCases": [
      { "input": "line1\nline2", "output": "expected output" }
    ]
  }
]
```

### Loader Script

After generating problems, save the JSON array in a file and run this to bulk-load into E-Smart Tech Lab:

```javascript
// Save as: load_problems.js
// Usage: node load_problems.js problems.json
const axios = require('axios');
const fs = require('fs');
const BASE = 'http://localhost:5000/api';

async function main() {
    const file = process.argv[2];
    if (!file) { console.log('Usage: node load_problems.js <file.json>'); return; }
    const problems = JSON.parse(fs.readFileSync(file, 'utf8'));
    const { data } = await axios.post(`${BASE}/auth/login`, {
        email: 'faculty@esmart.com', password: 'faculty123'
    });
    const headers = { Authorization: `Bearer ${data.token}` };
    for (const p of problems) {
        try {
            await axios.post(`${BASE}/problems/add`, p, { headers });
            console.log(`+ ${p.title} [${p.difficulty}]`);
        } catch (err) {
            console.log(`x ${p.title}: ${err.response?.data?.message || err.message}`);
        }
    }
    console.log(`Done! Added ${problems.length} problems.`);
}
main().catch(e => console.error(e.message));
```

---

<a id="all-topics"></a>
## 📚 ALL TOPICS CHECKLIST

### DSA
`Arrays` · `Strings` · `Linked Lists` · `Stacks` · `Queues` · `Recursion` · `Trees` · `BST` · `Heaps` · `Graphs` · `Hashing` · `Sorting` · `Searching` · `Dynamic Programming` · `Greedy` · `Backtracking` · `Divide & Conquer` · `Trie` · `Segment Tree` · `Union-Find` · `Bit Manipulation` · `Two Pointers` · `Sliding Window` · `Matrix`

### Full Stack
`HTML/CSS` · `JavaScript ES6+` · `React.js` · `Node.js/Express` · `MongoDB` · `REST APIs` · `JWT Auth` · `Git` · `TypeScript` · `Next.js` · `Deployment` · `Testing`

### System Design
`URL Shortener` · `Chat App` · `Social Feed` · `E-Commerce` · `Video Streaming` · `Notifications` · `Rate Limiter` · `Load Balancer` · `Cache` · `Payment Gateway`

### AI/ML
`Regression` · `Decision Trees` · `SVM/KNN` · `Neural Networks` · `CNN` · `RNN/LSTM` · `Transformers` · `NLP` · `LLM Fine-tuning` · `RAG` · `Prompt Engineering` · `GANs` · `RL`

### Aptitude
`Number System` · `Percentages` · `Time & Work` · `Probability` · `Data Interpretation` · `Logical Reasoning` · `Verbal Ability`
