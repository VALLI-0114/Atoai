# A to AI — Interactive AI Learning & ExamFlow Platform

**Curiosity In. Intelligence Out.**

**A to AI** is a full-stack educational ecosystem built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and a **Node.js + SQLite** backend (with **Supabase PostgreSQL** schema support and **Gemini AI** integration). It brings together three independent portals for **School Students**, **University Students**, and **Faculty Members**.

---

## Key Features

### 1. Three Independent Authentication Portals (Username + Password)
- **School Student Portal** (`SCHOOL_STUDENT`): Registration with full name, username, password, school name, class/grade, optional student ID, and preferred learning language.
- **University Student Portal** (`UNIVERSITY_STUDENT`): Registration with university/college name, registration number, department, degree/course, academic year, and semester.
- **Faculty Member Portal** (`FACULTY`): Separate faculty credentials with approval workflow (`/api/faculty/pending`, `/api/faculty/approve`).
- **No Email Auth Required**: Built around username/password login, `scrypt` salted password hashes, HTTP-only `SameSite=Lax` session cookies, login attempt throttling, and one-time recovery codes.

### 2. School & University Curriculum
- **School 20-Hour AI Syllabus (5 Units, 10 Sessions)**:
  - **Unit 1: AI Foundations** — What is AI?, Domains and kinds of AI, AI applications, The AI Project Cycle, Generative AI and prompting, Ethics and safety
  - **Unit 2: Office Skills** — MS Word, MS Excel formulas & charts, MS PowerPoint presenting
  - **Unit 3: Python Basics** — Variables, operators, input/output, decisions, loops, lists, strings & functions, mini programs
  - **Unit 4: Machine Learning Basics** — Rules vs learning, features & labels, supervised/unsupervised/reinforcement learning, model evaluation
  - **Unit 5: SQL & Databases** — Tables, `INSERT`, `SELECT`/`WHERE`/`GROUP BY`, `UPDATE`/`DELETE`, SQL & AI
- **Interactive Topic Lab** for every syllabus topic:
  - Illustrated topic banners (`public/images/topics/`)
  - **Multilingual Indian Audio Narration** (`తెలుగు (Indian)`, `Indian English`, `हिन्दी (Indian)`) via `/api/tts` with instant **Stop Voice**
  - **Self-Moving Live Example Simulations**
  - **8×8 Interactive Word Hunt Puzzles** with hint & reset controls
  - **5-Question Topic Quizzes** with instant grading & explanations
- **Interactive Learning Roadmap Diagram** on the School Home dashboard linking all 5 units and topic nodes.
- **University Applied ML, DSA, Data Science & SQL** modules.

### 3. Ask A to AI (Gemini Tutor & Document RAG)
- Server-side **Gemini (`gemini-2.5-flash`)** SSE streaming proxy (`/api/ai/chat`) adapted by role.
- Handles both friendly casual conversation and syllabus/coding explanations.
- Supports uploading study notes/PDFs (`.txt`, `.md`, `.csv`, `.json`, `.pdf`) for grounded answers.

### 4. QR-Based ExamFlow & Live Announcements
- Faculty can create timed exams, generate 5 questions with Gemini (`/api/ai/exam-draft`) or add questions manually, pick the target portal (**School Students**, **University Students**, or **Both Portals**), and generate scannable **QR Codes** + access tokens.
- Published live exams automatically route to the targeted student portals and trigger a **scrolling announcement ticker** across School and University dashboards.
- Students can view or scan exam QR codes (`html5-qrcode` camera/image upload or access token), take countdown-timed tests with autosave, and receive auto-graded or faculty-evaluated marks.

### 5. Isolated Python & SQL Practice Playground & Certificates
- **Code & SQL Lab**: Execute Python (`python -I`, blocked unsafe imports, 2.5s timeout) via `/api/sandbox/python` and run in-memory SQL queries via `/api/sandbox/sql`.
- **Course Completion Certificates**: Printable/downloadable PDF certificates (`jspdf`) with verification tokens.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, `qrcode`, `html5-qrcode`, `jspdf`
- **Backend**: Node.js (`node:http`, `node:sqlite`), Google Gemini REST API (`gemini-2.5-flash`)
- **Database**: Local SQLite (`server/data/atoai.db`) + optional Supabase PostgreSQL schema (`supabase/schema.sql`)

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   Set `GEMINI_API_KEY` (and optional Supabase keys) in `.env`:
   ```env
   API_PORT=4000
   SESSION_SECRET=change-me-in-production-atoai-secret
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=gemini-2.5-flash
   ```

3. **Start the backend API server** (port `4000`):
   ```bash
   npm run server
   ```

4. **Start the Vite frontend dev server** (port `5173`, proxying `/api` to `127.0.0.1:4000`):
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## Project Structure

```text
├── server/
│   └── index.mjs              # Node HTTP + SQLite API, auth cookies, Python/SQL sandboxes, TTS & Gemini proxies
├── supabase/
│   └── schema.sql             # PostgreSQL schema (no-email auth, courses, exams, certificates)
├── public/images/             # Mascot, brand logo, and topic illustrations
├── src/
│   ├── components/            # CurriculumDiagram, TopicLabPlain, SchoolSyllabusSection, Common UI
│   ├── data/                  # Curriculum catalog, topic explanations, quizzes, simulations & word hunts
│   ├── lib/                   # Indian TTS helper, Word Hunt generator, QR, PDF certificates, doc extractor
│   ├── pages/                 # LandingAuthPage, DashboardPage, CoursesPage, AiTutorPage, ExamFlowPage, etc.
│   ├── services/              # Backend & Gemini AI API service integrations
│   └── types/                 # TypeScript domain models
├── .env.example               # Environment variable template
├── vite.config.ts             # Vite config with /api proxy
└── package.json
```
