import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  Schema,
  type AI,
} from 'firebase/ai';
import { getFirebaseApp, isFirebaseConfigured } from '../lib/firebase';
import { retrieveRelevantChunks } from '../lib/docExtractor';
import type {
  AiMessage,
  ExamDraftQuestion,
  GeneratedLessonDraft,
  QuestionType,
  UserDocument,
  UserRole,
} from '../types/models';

const DEFAULT_MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.8-flash';
const HAS_WEB_APP_ID = Boolean(import.meta.env.VITE_FIREBASE_APP_ID?.includes(':web:'));

let cachedAi: AI | null = null;

function getAiInstance(): AI | null {
  if (!isFirebaseConfigured || !HAS_WEB_APP_ID) return null;
  if (!cachedAi) {
    cachedAi = getAI(getFirebaseApp(), { backend: new GoogleAIBackend() });
  }
  return cachedAi;
}

function isCasualGreeting(text: string): boolean {
  const cleaned = text.trim().toLowerCase().replace(/[^\w\s]/g, '');
  if (!cleaned) return false;
  return /^(hi+|hlo+|he+llo+|he+y+|namaste|good morning|good afternoon|good evening|how are you|how r u|whats up|sup|thank(s| you)|thx|ok+|okay|bye+|see you)(\s+(there|ai|tutor|bro|mam|sir|friend))?$/.test(
    cleaned
  );
}

function buildFallbackChatReply(input: {
  userPrompt: string;
  role: UserRole;
  courseOrLessonContext: string;
  selectedDocument: UserDocument | null;
}): string {
  if (isCasualGreeting(input.userPrompt)) {
    const q = input.userPrompt.trim().toLowerCase();
    if (q.includes('thank') || q.includes('thx')) {
      return "You're very welcome! Anytime you have a doubt or want to practice something new, just ask me.";
    }
    if (q.includes('bye') || q.includes('see you')) {
      return 'Goodbye! Keep up the great learning, and come back whenever you want to practice.';
    }
    if (q.includes('how are') || q.includes('how r u')) {
      return "I'm doing great, thank you for asking! How are you doing today? Feel free to ask me any question about AI, coding, exams, or even just chat.";
    }
    return "Hello! 😊 I'm doing well and happy to help you today. What would you like to learn, practice, or talk about?";
  }

  if (input.selectedDocument) {
    const relevant = retrieveRelevantChunks(
      input.selectedDocument.chunks,
      input.userPrompt,
      3
    );
    if (relevant.length > 0) {
      return `Based on your uploaded document "${input.selectedDocument.title}":\n\n${relevant.join(
        '\n\n---\n\n'
      )}\n\nKey takeaway: Review the matching sections above for "${input.userPrompt}".`;
    }
    return `This information is not available in your uploaded document ("${input.selectedDocument.title}").`;
  }

  const q = input.userPrompt.toLowerCase();
  const isSchool = input.role === 'SCHOOL_STUDENT';

  if (q.includes('python') || q.includes('loop') || q.includes('function') || q.includes('list')) {
    return isSchool
      ? 'Great Python question! Think of variables as labelled boxes, `if/elif/else` as a traffic signpost, `for` loops as repeating steps cleanly, and functions (`def`) as reusable recipes.\n\nExample:\n```python\nscores = [85, 92, 78]\ndef average(nums):\n    return sum(nums) / len(nums)\nprint("Average:", average(scores))\n```'
      : 'In Python for AI/DSA, prefer list comprehensions and vectorized NumPy operations over nested O(n²) loops, use `def` with clear type hints, and remember `input()` always parses as `str`.';
  }

  if (q.includes('sql') || q.includes('database') || q.includes('select') || q.includes('table')) {
    return isSchool
      ? 'In SQL, a table is like an attendance register: columns are fields, rows are records, and `PRIMARY KEY` keeps every row unique.\n\nTry:\n```sql\nSELECT title, rating FROM books WHERE rating >= 4.5 ORDER BY rating DESC;\n```\nRemember to always include `WHERE` with `UPDATE` or `DELETE`!'
      : 'Use `CREATE TABLE` with `PRIMARY KEY`/`NOT NULL` constraints, `JOIN`s and `GROUP BY` / window functions (`OVER (PARTITION BY ...)`) for analytics, and B-Tree indexes on selective filter columns.';
  }

  if (q.includes('ml') || q.includes('machine learning') || q.includes('overfit')) {
    return isSchool
      ? 'Machine Learning lets a computer learn patterns from examples (Features = clues, Labels = answers) instead of fixed rules. Supervised learning uses labelled flashcards, Unsupervised finds groups, and Reinforcement learns by rewards. Overfitting means memorizing training examples instead of generalizing!'
      : 'Machine Learning minimizes empirical loss L(θ) via gradient descent while balancing Bias² and Variance. Use train/validation/test splits, L1/L2 regularization, and Precision/Recall/F1/ROC-AUC for evaluation.';
  }

  const ctxNote = input.courseOrLessonContext
    ? `\n\nContext noted: ${input.courseOrLessonContext}`
    : '';

  return isSchool
    ? `Here is a simple breakdown for "${input.userPrompt}":\n1. Start with the core idea in plain words.\n2. Connect it to a real-life example.\n3. Try a small practice question to lock it in.${ctxNote}`
    : `For "${input.userPrompt}", let's break the topic into core definitions, architecture/logic flow, edge cases, and verification steps.${ctxNote}`;
}

export async function streamAskAToAi(input: {
  userPrompt: string;
  role: UserRole;
  courseOrLessonContext: string;
  selectedDocument: UserDocument | null;
  history: AiMessage[];
  onChunk: (accumulatedText: string) => void;
}): Promise<string> {
  // 1. Primary path: Backend Gemini SSE Proxy (/api/ai/chat)
  try {
    let documentExcerpts = '';
    if (input.selectedDocument) {
      const relevant = retrieveRelevantChunks(
        input.selectedDocument.chunks,
        input.userPrompt,
        5
      );
      documentExcerpts =
        relevant.length > 0 ? relevant.join('\n---\n') : input.selectedDocument.textPreview;
    }

    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userPrompt: input.userPrompt,
        role: input.role,
        courseOrLessonContext: input.courseOrLessonContext,
        documentTitle: input.selectedDocument?.title || '',
        documentExcerpts,
        history: input.history.slice(-10).map((m) => ({
          sender: m.sender,
          text: m.text.slice(0, 1200),
        })),
      }),
    });

    if (res.ok && res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() || '';
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          try {
            const parsed = JSON.parse(payload) as { text?: string };
            if (parsed.text) {
              accumulated += parsed.text;
              input.onChunk(accumulated);
            }
          } catch {
            // Ignore malformed SSE fragment
          }
        }
      }

      if (accumulated.trim()) return accumulated;
    }
  } catch (err) {
    console.warn('Backend Gemini proxy failed, trying Firebase AI or fallback:', err);
  }

  // 2. Secondary path: Firebase AI SDK if web app configured
  const ai = getAiInstance();
  if (ai) {
    try {
      const roleDirective =
        input.role === 'SCHOOL_STUDENT'
          ? "You are 'Ask A to AI', a friendly tutor for a School Student. Use simple, clear language, relatable everyday analogies, step-by-step explanations, and encouraging feedback."
          : input.role === 'INTERMEDIATE_STUDENT'
            ? "You are 'Ask A to AI', a helpful mentor for an Intermediate (Classes 11-12) student. Bridge intuitive examples with math foundations, Python, and SQL clearly."
            : input.role === 'DEGREE_STUDENT'
              ? "You are 'Ask A to AI', an academic tutor for a Degree (B.Sc/BCA/BBA/B.Com/B.A) student. Explain statistics, data science, Python, and SQL with clear examples."
              : input.role === 'UNIVERSITY_STUDENT'
                ? "You are 'Ask A to AI', an academic tutor for a B.Tech / University Student. Provide rigorous technical explanations, relevant mathematical formulas, algorithm complexity analysis, and clean code snippets."
                : input.role === 'FACULTY'
                  ? "You are 'Ask A to AI', an AI Upskilling & Faculty Development Mentor for a Faculty Learner. Explain AI concepts, Generative AI pedagogy, Python/SQL code examples, and teaching workflows clearly."
                  : input.role === 'RESEARCHER'
                    ? "You are 'Ask A to AI', an AI Research Assistant for Researchers. Discuss literature methodologies, model architectures, evaluation benchmarks, ablation studies, and reproducible code accurately."
                    : "You are 'Ask A to AI', an administrative assistant for an A to AI Administrator. Help draft structured lessons, activities, quizzes, rubrics, and announcements.";

      let docContextBlock = '';
      if (input.selectedDocument) {
        const relevant = retrieveRelevantChunks(
          input.selectedDocument.chunks,
          input.userPrompt,
          5
        );
        const excerptText =
          relevant.length > 0 ? relevant.join('\n---\n') : input.selectedDocument.textPreview;
        docContextBlock = `GROUNDED DOCUMENT MODE:\nDocument: ${input.selectedDocument.title}\nExcerpts:\n${excerptText}\nSTRICT GROUNDING RULE: Answer using the excerpts above. If missing, state: "This information is not available in your uploaded document."`;
      }

      const historyText = input.history
        .slice(-6)
        .map((msg) => `${msg.sender === 'USER' ? 'User' : 'Ask A to AI'}: ${msg.text.slice(0, 600)}`)
        .join('\n');

      const sections = [roleDirective];
      if (input.courseOrLessonContext.trim()) sections.push(`Context:\n${input.courseOrLessonContext}`);
      if (docContextBlock) sections.push(docContextBlock);
      if (historyText) sections.push(`Recent Conversation:\n${historyText}`);
      sections.push(`User Request: ${input.userPrompt}`);

      const model = getGenerativeModel(ai, { model: DEFAULT_MODEL });
      const result = await model.generateContentStream(sections.join('\n\n'));
      let accumulated = '';
      for await (const chunk of result.stream) {
        const part = chunk.text();
        if (part) {
          accumulated += part;
          input.onChunk(accumulated);
        }
      }
      if (accumulated.trim()) return accumulated;
    } catch (err) {
      console.warn('Using built-in AI tutor fallback:', err);
    }
  }

  const fallback = buildFallbackChatReply(input);
  input.onChunk(fallback);
  return fallback;
}

export async function generateDraftExamQuestions(
  topic: string,
  courseLevel: string,
  questionCount = 5
): Promise<ExamDraftQuestion[]> {
  try {
    const res = await fetch('/api/ai/exam-draft', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, courseLevel, questionCount }),
    });
    if (res.ok) {
      const json = (await res.json()) as {
        questions?: Array<{
          prompt?: string;
          type?: string;
          options?: string[];
          correctIndex?: number;
          expectedText?: string;
          marks?: number;
        }>;
      };
      if (json.questions && json.questions.length > 0) {
        return json.questions.map((obj, i) => {
          const type = (obj.type || 'MCQ') as QuestionType;
          const opts =
            type === 'TRUE_FALSE'
              ? ['True', 'False']
              : type === 'MCQ' || type === 'MSQ'
                ? obj.options && obj.options.length >= 2
                  ? obj.options
                  : ['Option A', 'Option B', 'Option C', 'Option D']
                : [];
          const idx = Math.max(0, Math.min(Math.max(0, opts.length - 1), obj.correctIndex || 0));
          return {
            question: {
              questionId: `q_${i + 1}_${crypto.randomUUID().slice(0, 4)}`,
              prompt: obj.prompt || `Question ${i + 1}`,
              type,
              options: opts,
              marks: Math.max(1, Math.min(50, obj.marks || 5)),
            },
            answerKey: {
              correctIndices: type === 'MCQ' || type === 'TRUE_FALSE' || type === 'MSQ' ? [idx] : [],
              expectedText: obj.expectedText || '',
            },
          };
        });
      }
    }
  } catch (err) {
    console.warn('Backend exam-draft failed:', err);
  }

  const ai = getAiInstance();
  if (ai) {
    try {
      const schema = Schema.object({
        properties: {
          questions: Schema.array({
            items: Schema.object({
              properties: {
                prompt: Schema.string(),
                type: Schema.enumString({
                  enum: ['MCQ', 'TRUE_FALSE', 'SHORT_ANSWER', 'DESCRIPTIVE'],
                }),
                options: Schema.array({ items: Schema.string() }),
                correctIndex: Schema.integer(),
                expectedText: Schema.string(),
                marks: Schema.integer(),
              },
            }),
          }),
        },
      });
      const model = getGenerativeModel(ai, {
        model: DEFAULT_MODEL,
        generationConfig: { responseMimeType: 'application/json', responseSchema: schema },
      });
      const res = await model.generateContent(
        `Generate ${questionCount} questions on "${topic}" for "${courseLevel}" level.`
      );
      const json = JSON.parse(res.response.text() || '{}') as {
        questions?: Array<{
          prompt?: string;
          type?: string;
          options?: string[];
          correctIndex?: number;
          expectedText?: string;
          marks?: number;
        }>;
      };
      if (json.questions && json.questions.length > 0) {
        return json.questions.map((obj, i) => {
          const type = (obj.type || 'MCQ') as QuestionType;
          const opts =
            type === 'TRUE_FALSE'
              ? ['True', 'False']
              : type === 'MCQ' || type === 'MSQ'
                ? obj.options && obj.options.length >= 2
                  ? obj.options
                  : ['Option A', 'Option B', 'Option C', 'Option D']
                : [];
          const idx = Math.max(0, Math.min(Math.max(0, opts.length - 1), obj.correctIndex || 0));
          return {
            question: {
              questionId: `q_${i + 1}_${crypto.randomUUID().slice(0, 4)}`,
              prompt: obj.prompt || `Question ${i + 1}`,
              type,
              options: opts,
              marks: Math.max(1, Math.min(50, obj.marks || 5)),
            },
            answerKey: {
              correctIndices: type === 'MCQ' || type === 'TRUE_FALSE' || type === 'MSQ' ? [idx] : [],
              expectedText: obj.expectedText || '',
            },
          };
        });
      }
    } catch (err) {
      console.warn('Using built-in exam question generator fallback:', err);
    }
  }

  const cleanTopic = topic.trim() || 'AI Fundamentals';
  const templates: ExamDraftQuestion[] = [
    {
      question: {
        questionId: `q_1_${crypto.randomUUID().slice(0, 4)}`,
        prompt: `Which statement best describes the core purpose of ${cleanTopic}?`,
        type: 'MCQ',
        options: [
          `Solving structured problems effectively using ${cleanTopic} principles`,
          'Disabling data validation and security checks',
          'Replacing all input data with empty values',
          'Preventing evaluation on test cases',
        ],
        marks: 5,
      },
      answerKey: { correctIndices: [0], expectedText: '' },
    },
    {
      question: {
        questionId: `q_2_${crypto.randomUUID().slice(0, 4)}`,
        prompt: `Testing ${cleanTopic} solutions on unseen examples helps verify real-world reliability.`,
        type: 'TRUE_FALSE',
        options: ['True', 'False'],
        marks: 2,
      },
      answerKey: { correctIndices: [0], expectedText: '' },
    },
    {
      question: {
        questionId: `q_3_${crypto.randomUUID().slice(0, 4)}`,
        prompt: `In ${cleanTopic} (${courseLevel} level), why is clean, well-structured input important?`,
        type: 'MCQ',
        options: [
          'Garbage In, Garbage Out — poor inputs cause inaccurate outputs',
          'It automatically increases monitor brightness',
          'It removes the need for any logic or verification',
          'It converts all numbers into empty strings',
        ],
        marks: 5,
      },
      answerKey: { correctIndices: [0], expectedText: '' },
    },
    {
      question: {
        questionId: `q_4_${crypto.randomUUID().slice(0, 4)}`,
        prompt: `Name one practical real-world application of ${cleanTopic}.`,
        type: 'SHORT_ANSWER',
        options: [],
        marks: 5,
      },
      answerKey: { correctIndices: [], expectedText: cleanTopic.toLowerCase() },
    },
    {
      question: {
        questionId: `q_5_${crypto.randomUUID().slice(0, 4)}`,
        prompt: `Explain in 2–3 sentences how you would evaluate accuracy and safety in ${cleanTopic}.`,
        type: 'DESCRIPTIVE',
        options: [],
        marks: 5,
      },
      answerKey: { correctIndices: [], expectedText: '' },
    },
  ];
  return templates.slice(0, questionCount);
}

export async function generateLessonDraft(
  courseTitle: string,
  lessonTopic: string,
  academicLevel: string
): Promise<GeneratedLessonDraft> {
  try {
    const res = await fetch('/api/ai/lesson-draft', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseTitle, lessonTopic, academicLevel }),
    });
    if (res.ok) {
      const obj = (await res.json()) as Partial<GeneratedLessonDraft>;
      if (obj.content) {
        const safeOpts =
          obj.quizOptions && obj.quizOptions.length >= 2
            ? obj.quizOptions.slice(0, 4)
            : ['Choice A', 'Choice B', 'Choice C', 'Choice D'];
        return {
          summary: obj.summary || '',
          content: obj.content,
          simpleAnalogies: obj.simpleAnalogies || '',
          codeSnippet: obj.codeSnippet || '',
          activityPrompt: obj.activityPrompt || '',
          quizQuestion: obj.quizQuestion || '',
          quizOptions: safeOpts,
          quizCorrectIndex: Math.max(0, Math.min(safeOpts.length - 1, obj.quizCorrectIndex || 0)),
        };
      }
    }
  } catch (err) {
    console.warn('Backend lesson-draft failed:', err);
  }

  const ai = getAiInstance();
  if (ai) {
    try {
      const schema = Schema.object({
        properties: {
          summary: Schema.string(),
          content: Schema.string(),
          simpleAnalogies: Schema.string(),
          codeSnippet: Schema.string(),
          activityPrompt: Schema.string(),
          quizQuestion: Schema.string(),
          quizOptions: Schema.array({ items: Schema.string() }),
          quizCorrectIndex: Schema.integer(),
        },
      });
      const model = getGenerativeModel(ai, {
        model: DEFAULT_MODEL,
        generationConfig: { responseMimeType: 'application/json', responseSchema: schema },
      });
      const res = await model.generateContent(
        `Create a lesson draft for "${courseTitle}" (${academicLevel}) on "${lessonTopic}".`
      );
      const obj = JSON.parse(res.response.text() || '{}') as Partial<GeneratedLessonDraft>;
      if (obj.content) {
        const safeOpts =
          obj.quizOptions && obj.quizOptions.length >= 2
            ? obj.quizOptions.slice(0, 4)
            : ['Choice A', 'Choice B', 'Choice C', 'Choice D'];
        return {
          summary: obj.summary || '',
          content: obj.content,
          simpleAnalogies: obj.simpleAnalogies || '',
          codeSnippet: obj.codeSnippet || '',
          activityPrompt: obj.activityPrompt || '',
          quizQuestion: obj.quizQuestion || '',
          quizOptions: safeOpts,
          quizCorrectIndex: Math.max(0, Math.min(safeOpts.length - 1, obj.quizCorrectIndex || 0)),
        };
      }
    } catch (err) {
      console.warn('Using built-in lesson draft fallback:', err);
    }
  }

  return {
    summary: `Core concepts, worked example, and hands-on practice for ${lessonTopic} in ${courseTitle}.`,
    content: `${lessonTopic} is a foundational building block in ${courseTitle} (${academicLevel} level).\n\nKey Takeaways:\n1. Understand the inputs, processing rules, and expected outputs.\n2. Verify your work on sample test cases before moving to complex problems.\n3. Follow responsible data & AI practices.`,
    simpleAnalogies: `Think of ${lessonTopic} like organizing a step-by-step kitchen recipe: clear ingredients (inputs) and clear steps produce predictable results.`,
    codeSnippet: `# Example for ${lessonTopic}\ntopic = "${lessonTopic}"\nprint(f"Exploring {topic} in ${courseTitle}")`,
    activityPrompt: `Create a short 5-line example or diagram demonstrating ${lessonTopic} and test it with two different inputs.`,
    quizQuestion: `What is the best first step when applying ${lessonTopic}?`,
    quizOptions: [
      'Define the problem and verify clean inputs',
      'Skip testing on new examples',
      'Ignore edge cases',
      'Delete all documentation',
    ],
    quizCorrectIndex: 0,
  };
}
