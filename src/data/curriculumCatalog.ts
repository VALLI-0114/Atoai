import type { AcademicLevel, Course, CourseUnit, Lesson } from '../types/models';

export interface JourneyActivity {
  number: number;
  session: number;
  unitNumber: number;
  topic: string;
  deliverable: string;
  hours: number;
}

export interface SyllabusTopicItem {
  title: string;
  details: string;
}

export interface SyllabusUnitSpec {
  unitNumber: number;
  title: string;
  subtitle: string;
  sessions: string;
  hours: number;
  outcome: string;
  colorHex: string;
  bgHex: string;
  borderHex: string;
  connectionRole: string;
  activities: string;
  topics: SyllabusTopicItem[];
}

export interface CuratedLessonSeed {
  title: string;
  summary: string;
  content: string;
  simpleAnalogies: string;
  codeSnippet: string;
  activityPrompt: string;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
  durationMinutes: number;
}

export interface CuratedCourseSeed {
  id: string;
  classCode: string;
  title: string;
  subject: string;
  academicLevel: AcademicLevel;
  description: string;
  unitTitle: string;
  unitDescription: string;
  lessons: CuratedLessonSeed[];
}

export const SCHOOL_JOURNEY_MAP: JourneyActivity[] = [
  {
    number: 1,
    session: 1,
    unitNumber: 1,
    topic: 'Spot the AI! (What is AI? Domains and Applications)',
    deliverable: 'Sort AI into circles and domains',
    hours: 2,
  },
  {
    number: 2,
    session: 2,
    unitNumber: 1,
    topic: 'Plan It, Prompt It, Pledge It (Project Cycle, Generative AI, Ethics)',
    deliverable: 'Plan an AI helper, write a prompt, sign a pledge',
    hours: 2,
  },
  {
    number: 3,
    session: 3,
    unitNumber: 2,
    topic: 'Write It in Word (MS Word Documents and Reports)',
    deliverable: 'A one-page survey report in Word',
    hours: 2,
  },
  {
    number: 4,
    session: 4,
    unitNumber: 2,
    topic: 'Chart It and Present It (MS Excel and PowerPoint)',
    deliverable: 'Formulas, a chart and a 3-slide talk',
    hours: 2,
  },
  {
    number: 5,
    session: 5,
    unitNumber: 3,
    topic: 'Hello, Python! (Variables, Input and Operators)',
    deliverable: 'A profile maker and marks calculator',
    hours: 2,
  },
  {
    number: 6,
    session: 6,
    unitNumber: 3,
    topic: 'Smart Helper Programs (Decisions, Loops, Lists, Functions)',
    deliverable: 'A smart fan and a mini program',
    hours: 2,
  },
  {
    number: 7,
    session: 7,
    unitNumber: 4,
    topic: 'Teach the Machine (Machine Learning Basics)',
    deliverable: 'Play the human classification game',
    hours: 2,
  },
  {
    number: 8,
    session: 8,
    unitNumber: 4,
    topic: 'Train and Test a Model (Evaluating ML)',
    deliverable: 'Train a no-code classifier and log accuracy',
    hours: 2,
  },
  {
    number: 9,
    session: 9,
    unitNumber: 5,
    topic: 'Build My Book Table (SQL and Databases Basics)',
    deliverable: 'Create a table and insert rows',
    hours: 2,
  },
  {
    number: 10,
    session: 10,
    unitNumber: 5,
    topic: 'Ask the Data (SELECT, UPDATE, Summaries)',
    deliverable: 'Ask questions of your table with SQL',
    hours: 2,
  },
];

export const SCHOOL_SYLLABUS_UNITS: SyllabusUnitSpec[] = [
  {
    unitNumber: 1,
    title: 'Unit 1: AI Foundations',
    subtitle: 'Artificial Intelligence Foundations',
    sessions: 'Sessions 1–2',
    hours: 4,
    outcome: 'I will be able to: explain AI, follow the AI project cycle, use Generative AI safely',
    colorHex: '#6D28D9',
    bgHex: '#F3E8FF',
    borderHex: '#DDD6FE',
    connectionRole: 'AI Ethics asks: fair and safe?',
    activities: 'Activities 1 & 2',
    topics: [
      {
        title: 'What is AI?',
        details:
          'Definition of AI; AI vs automation (fixed steps vs learning); AI around us (maps, voice assistants, video suggestions, spam filters); AI, Machine Learning and Generative AI as circles inside circles.',
      },
      {
        title: 'Domains and kinds of AI',
        details:
          'Three domains: data, computer vision, language (NLP); narrow AI vs general AI; a short history of AI; Input, Process, Output.',
      },
      {
        title: 'AI applications',
        details:
          'Healthcare, agriculture, education, transport, environment, smart homes; benefits and limits of each.',
      },
      {
        title: 'The AI Project Cycle',
        details:
          'Six stages: problem scoping, data acquisition, data exploration, modelling, evaluation, deployment; writing a problem statement; Garbage In, Garbage Out.',
      },
      {
        title: 'Generative AI and prompting',
        details:
          'Text, image, music and code generators and how they differ from normal AI; the prompt recipe (task, context, requirements, format); hallucination and fact-checking; working with AI as a partner (Think, Ask, Check, Improve, Tell).',
      },
      {
        title: 'Ethics and safety',
        details:
          'Bias and fairness; privacy and personal data; deepfakes and fake news; copyright and honesty; AI and jobs; human in the loop; a Responsible AI pledge.',
      },
    ],
  },
  {
    unitNumber: 2,
    title: 'Unit 2: Office Skills',
    subtitle: 'MS Word, MS Excel, MS PowerPoint',
    sessions: 'Sessions 3–4',
    hours: 4,
    outcome: 'I will be able to: write a report, analyse data with formulas and charts, and present it',
    colorHex: '#2563EB',
    bgHex: '#DBEAFE',
    borderHex: '#BFDBFE',
    connectionRole: 'Excel shows the data',
    activities: 'Activities 3 & 4',
    topics: [
      {
        title: 'MS Word: Documents',
        details:
          'Screen parts (ribbon, tabs, ruler); typing, saving and file names; fonts, size, colour, alignment; headings and styles; bullets and numbering; page margins, orientation; header, footer, page numbers.',
      },
      {
        title: 'MS Word: Building a report',
        details:
          'Insert table, picture, shapes and caption; paste an Excel chart; spell check; find and replace; print preview; export to PDF.',
      },
      {
        title: 'MS Excel: Worksheets',
        details:
          'Workbook, sheet, row, column, cell and cell address; entering and editing data; formatting numbers, borders, fill; insert and delete rows and columns; sorting and filtering.',
      },
      {
        title: 'MS Excel: Formulas and charts',
        details:
          'Formula basics (=A1+B1); SUM, AVERAGE, MIN, MAX, COUNT; cell references; IF function; fill handle; bar, line and pie charts; chart title and labels.',
      },
      {
        title: 'MS PowerPoint: Slides',
        details:
          'Slide layouts and themes; adding text, pictures, shapes and charts; one idea per slide; transitions and simple animation; speaker notes.',
      },
      {
        title: 'MS PowerPoint: Presenting',
        details:
          'Slide sorter and slide show view (F5); design rules (6 lines, readable colours); practising a 3-minute talk; saving as PPTX and PDF.',
      },
    ],
  },
  {
    unitNumber: 3,
    title: 'Unit 3: Python Basics',
    subtitle: 'Python Programming Basics',
    sessions: 'Sessions 5–6',
    hours: 4,
    outcome: 'I will be able to: write short programs with input, decisions, loops and lists',
    colorHex: '#0D9488',
    bgHex: '#CCFBF1',
    borderHex: '#99F6E4',
    connectionRole: 'Python writes it in code',
    activities: 'Activities 5 & 6',
    topics: [
      {
        title: 'Getting started',
        details:
          'What a program is; why Python is used for AI; Thonny or IDE editor; first program with print(); comments with #; syntax errors and debugging.',
      },
      {
        title: 'Variables and data types',
        details:
          'Naming rules; assigning values; int, float, str, bool; checking a type with type().',
      },
      {
        title: 'Operators and expressions',
        details:
          'Arithmetic + - * / // % ; comparison > < == !=; logical and, or, not; order of operations.',
      },
      {
        title: 'Input and output',
        details:
          'input() always gives text; type conversion with int() and float(); formatted messages; a profile or marks calculator program.',
      },
      {
        title: 'Decisions',
        details:
          'if, elif, else; indentation and the colon; nested conditions; turning IF-THEN rules into code.',
      },
      {
        title: 'Loops',
        details:
          'for with range(); while; break and continue; counters and totals; multiplication tables.',
      },
      {
        title: 'Lists',
        details:
          'Creating a list; index and slicing; append, remove, len, sum, sort; looping through a list; finding the largest and the average.',
      },
      {
        title: 'Strings and functions',
        details:
          'String length, upper, lower, slicing, counting letters; writing a function with def and return; why functions save repeating code.',
      },
      {
        title: 'Mini programs',
        details: 'Quiz game, programs on Aggregation functions.',
      },
    ],
  },
  {
    unitNumber: 4,
    title: 'Unit 4: Machine Learning Basics',
    subtitle: 'Machine Learning Basics',
    sessions: 'Sessions 7–8',
    hours: 4,
    outcome: 'I will be able to: explain how a machine learns from data and test a simple model',
    colorHex: '#DB2777',
    bgHex: '#FCE7F3',
    borderHex: '#FBCFE8',
    connectionRole: 'ML teaches a machine',
    activities: 'Activities 7 & 8',
    topics: [
      {
        title: 'Rules vs learning',
        details:
          'Programs with fixed rules vs a model that learns from examples; why some problems (faces, speech, spam) are too hard for fixed rules.',
      },
      {
        title: 'Data for learning',
        details:
          'Features (clues) and labels (answers); training examples; training set vs test set; quality vs quantity; missing and unfair data.',
      },
      {
        title: 'Kinds of Machine Learning',
        details:
          'Supervised learning (classification and regression); unsupervised learning (clustering, finding groups); reinforcement learning (trial, reward and penalty).',
      },
      {
        title: 'How a model learns',
        details:
          'Model, prediction and error; learning by adjusting; simple ideas of nearest neighbour and decision tree; human classification game.',
      },
      {
        title: 'Training a model',
        details:
          'No-code image or sound classifier: collect samples, train, test, improve. Optional extension: a tiny classifier in Python.',
      },
      {
        title: 'Evaluating a model',
        details:
          'Accuracy as a percent; right and wrong predictions; confidence score; overfitting in simple words; testing with new data.',
      },
      {
        title: 'ML in the real world',
        details:
          'Recommendation, spam filter, face unlock, translation, crop and weather prediction; limits and risks.',
      },
    ],
  },
  {
    unitNumber: 5,
    title: 'Unit 5: SQL & Databases',
    subtitle: 'SQL and Databases Basics',
    sessions: 'Sessions 9–10',
    hours: 4,
    outcome: 'I will be able to: create tables, insert and change rows, and ask questions of data with SQL',
    colorHex: '#D97706',
    bgHex: '#FEF3C7',
    borderHex: '#FDE68A',
    connectionRole: 'SQL stores the data',
    activities: 'Activities 9 & 10',
    topics: [
      {
        title: 'Introduction to databases',
        details:
          'Why AI needs stored data; DBMS (MySQL, SQLite); table, row (record), column (field), primary key; SQL command groups (DDL, DML, DQL).',
      },
      {
        title: 'Creating a database and tables',
        details:
          'CREATE DATABASE, USE, CREATE TABLE syntax; data types INT, FLOAT, CHAR, VARCHAR(n), DATE; constraints PRIMARY KEY, NOT NULL, DEFAULT; DESCRIBE, DROP TABLE.',
      },
      {
        title: 'Insertion of rows',
        details:
          'INSERT INTO ... VALUES; inserting into chosen columns; inserting many rows; text and date values in quotes; NULL for missing data; common errors (missing comma, wrong data type, duplicate primary key).',
      },
      {
        title: 'Reading data',
        details:
          'SELECT *; selecting columns; WHERE with AND, OR, NOT, BETWEEN, IN, LIKE; ORDER BY, DISTINCT, LIMIT; aliases with AS.',
      },
      {
        title: 'Changing data',
        details: 'UPDATE, DELETE; why WHERE is needed; ALTER TABLE to add a column.',
      },
      {
        title: 'Summarising data',
        details: 'COUNT, SUM, AVG, MIN, MAX, GROUP BY.',
      },
      {
        title: 'SQL and AI',
        details: 'Cleaning data; exporting a table as CSV; data privacy.',
      },
    ],
  },
];

export const SCHOOL_CURATED_COURSES: CuratedCourseSeed[] = [
  {
    id: 'seed_school_u1',
    classCode: 'A2AIU1',
    title: 'Unit 1: AI Foundations & Generative AI',
    subject: 'AI Foundations',
    academicLevel: 'SCHOOL',
    description:
      '4-hour foundation course covering what AI is, the three AI domains (Data, Computer Vision, NLP), the 6-stage AI Project Cycle, prompt recipes for Generative AI, and Responsible AI ethics.',
    unitTitle: 'Unit 1: AI Foundations (Sessions 1–2)',
    unitDescription: 'Activities 1 & 2: Spot the AI! and Plan It, Prompt It, Pledge It.',
    lessons: [
      {
        title: 'What is AI? & Domains of AI',
        summary: 'Learning from 100 Cat & Dog examples, 6 AI Domains (ML, NLP, CV, Robotics, Expert Systems, GenAI), and 3 Kinds of AI.',
        content:
          'What is Artificial Intelligence (AI)?\nAI enables computers to learn from examples, recognise patterns, and make decisions intelligently — like learning from 100 cat & dog pictures to recognise a new picture.\n\nSix Domains of AI:\n1. Machine Learning (ML)\n2. Natural Language Processing (NLP)\n3. Computer Vision\n4. Robotics\n5. Expert Systems\n6. Generative AI\n\nThree Kinds of AI:\n• Narrow AI (Weak AI) • General AI (Strong AI) • Super AI.',
        simpleAnalogies:
          'Automation follows fixed rules like a train on tracks. Narrow AI is like a skilled specialist (great at one task like Maps or Face Unlock), while ML learns from examples just like students learning from solved sample problems!',
        codeSnippet:
          '# Domain & Kind Quick Reference\ndomains = ["ML", "NLP", "Computer Vision", "Robotics", "Expert Systems", "Generative AI"]\nkinds = ["Narrow AI (Today)", "General AI (Future)", "Super AI (Concept)"]\nprint("Domains:", len(domains), "| Kinds:", len(kinds))',
        activityPrompt:
          'Activity 1 — Spot the AI!: List 6 tools you use (Google Maps, Google Translate, Face Unlock, YouTube, Robot Vacuum, ChatGPT) and match each one to its AI Domain (ML, NLP, Computer Vision, Robotics, or Generative AI).',
        quizQuestion: 'Which Domain of AI helps computers understand, read, and reply in English, Telugu, and Hindi?',
        quizOptions: [
          'Natural Language Processing (NLP)',
          'Expert Systems only',
          'Hardware Printer Drivers',
          'Fixed Automation',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 40,
      },
      {
        title: 'The AI Project Cycle & Applications',
        summary: '5-Stage AI Project Cycle (Leaf Disease Example) + AI in Healthcare, Education, Agriculture, Business, Transport & Daily Life.',
        content:
          '5 Stages of the AI Project Cycle:\n1. Problem Scoping — Identify the problem (e.g., Detecting plant leaf diseases for farmers).\n2. Data Acquisition — Collect healthy and diseased leaf photos.\n3. Data Exploration — Clean, check quality, and group the leaf photos.\n4. Modelling — Train the computer to learn differences between healthy and diseased leaves.\n5. Evaluation — Test on new leaf photos and improve accuracy.\n\nKey Applications:\n• Healthcare • Education • Agriculture • Business & E-commerce • Transport & Navigation • Daily Life & Entertainment.',
        simpleAnalogies:
          'Building an AI project is like preparing for a science exhibition: first decide your problem (Scoping), gather clean materials (Data Acquisition), organise them neatly (Exploration), practise your demo (Modelling), and test it with new questions (Evaluation)!',
        codeSnippet:
          '# 5-Stage Leaf Disease Project Cycle\nstages = [\n  "1. Problem Scoping (Farmer leaf issue)",\n  "2. Data Acquisition (Collect leaf photos)",\n  "3. Data Exploration (Sort healthy vs diseased)",\n  "4. Modelling (Train AI on leaf patterns)",\n  "5. Evaluation (Test on new unseen leaves)"\n]\nfor s in stages:\n    print(s)',
        activityPrompt:
          'Activity 2 (Part A) — Plan It: Pick one real-world AI application (Healthcare, Agriculture, Education, Transport, or Daily Life) and write down the 5 stages of its AI Project Cycle.',
        quizQuestion: 'In the plant leaf disease AI project, what happens during Stage 3 (Data Exploration)?',
        quizOptions: [
          'Collected photos are checked for errors and sorted cleanly into healthy and diseased groups',
          'Farmers throw away all collected pictures',
          'The AI model is skipped completely',
          'Only website colours are changed',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 40,
      },
      {
        title: 'Generative AI, Prompting & Responsible AI Ethics',
        summary: 'Effective Prompt Writing (Clear Instructions, Role/Task/Details/Format) + Fair, Safe, Transparent & Privacy-first Responsible AI.',
        content:
          'Generative AI creates text, images, stories, poems, music, and code from prompts. Writing a clear prompt (Role + Task + Details + Format) produces much better results than vague requests.\n\nResponsible AI Core Principles:\n1. Fairness (no bias or discrimination)\n2. Privacy and Security (protecting personal data)\n3. Transparency (clear how AI works)\n4. Accountability (humans stay responsible)\n5. Safety and Reliability (accurate and harmless)\n6. Human Control and Empathy (assists humans, never replaces kindness).',
        simpleAnalogies:
          'A prompt is like giving instructions to a classmate: "Help me" is vague, whereas "Act as a science teacher and explain the water cycle in 5 simple points for Class 7" gives exact, useful results!',
        codeSnippet:
          '# Clear Prompt Formula\nRole: "Science teacher"\nTask: "Explain the water cycle"\nDetails: "Simple language for a Class 7 student"\nFormat: "5 bullet points"',
        activityPrompt:
          'Activity 2 (Part B) — Prompt It & Pledge It: Rewrite one vague prompt into a clear Role + Task + Details + Format prompt, verify one fact it produces, and write your 3-point Responsible AI Safety Pledge.',
        quizQuestion: 'Why does Responsible AI include Privacy and Fairness?',
        quizOptions: [
          'To protect personal data and treat all people equally without bias',
          'To share private phone numbers online',
          'To skip checking AI mistakes',
          'To let AI make harmful decisions unchecked',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 40,
      },
    ],
  },
  {
    id: 'seed_school_u2',
    classCode: 'A2AIU2',
    title: 'Unit 2: Office Skills (Word, Excel & PowerPoint)',
    subject: 'Office Skills',
    academicLevel: 'SCHOOL',
    description:
      '4-hour practical course on creating structured survey reports in MS Word, analysing tables with Excel formulas & charts, and delivering a crisp 3-slide PowerPoint talk.',
    unitTitle: 'Unit 2: MS Word, MS Excel & MS PowerPoint (Sessions 3–4)',
    unitDescription: 'Activities 3 & 4: Write It in Word and Chart It & Present It.',
    lessons: [
      {
        title: 'MS Word: Documents & Survey Reports',
        summary: 'Ribbon, headings, tables, embedded Excel charts, spell check, and PDF export.',
        content:
          'MS Word helps turn raw findings into clean reports. Master the Ribbon, Tabs, and Ruler, and organize sections using Headings & Styles rather than manual bold text.\n\nKey Report Features:\n• Page Setup: Margins, Portrait/Landscape orientation, Headers, Footers & Page Numbers.\n• Visual Elements: Tables, Pictures, Shapes, and Captions.\n• Linking Data: Paste an Excel chart directly into your report.\n• Finishing: Run Spell Check, Find & Replace, Print Preview, and Export to PDF.',
        simpleAnalogies:
          'Using Heading Styles in Word is like putting labelled dividers in a school binder—you can jump to any chapter immediately.',
        codeSnippet:
          'Report Checklist:\n1. Title + Author Header\n2. Survey Table (5 rows)\n3. Pasted Excel Chart with Caption\n4. Export -> Save as PDF',
        activityPrompt:
          'Activity 3 — Write It in Word: Create a clean 1-page survey report (e.g., "How Students Use AI Tools") with a title heading, a 4-row table, page numbers, and export it to PDF.',
        quizQuestion: 'Which Word feature lets you inspect how every page will look before exporting to PDF?',
        quizOptions: ['Print Preview', 'Format Painter', 'Slide Sorter', 'Fill Handle'],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
      {
        title: 'MS Excel: Worksheets, Formulas & Charts',
        summary: 'Cell addresses, sorting/filtering, SUM/AVERAGE/MIN/MAX/COUNT, IF, and charts.',
        content:
          'An Excel Workbook contains Worksheets arranged in rows (numbers) and columns (letters). Every cell has an address like A1 or C4.\n\nEssential Formulas (always start with =):\n• =A1+B1 (addition)\n• =SUM(B2:B10) (total)\n• =AVERAGE(B2:B10) (mean)\n• =MIN(B2:B10) / =MAX(B2:B10) (lowest / highest)\n• =COUNT(B2:B10) (number of numeric entries)\n• =IF(B2>=40, "Pass", "Review")\n\nUse the Fill Handle to copy formulas quickly, then insert Bar, Line, or Pie charts with clear titles and axis labels.',
        simpleAnalogies:
          'An Excel cell address like B3 is just like a seat number in a movie theatre—Column B, Row 3!',
        codeSnippet:
          '=SUM(B2:B6)\n=AVERAGE(B2:B6)\n=IF(C2>=75, "Distinction", "Keep Going")',
        activityPrompt:
          'Activity 4 (Part A) — Chart It: Enter 5 classmates’ quiz scores in Excel, compute SUM, AVERAGE, MAX, MIN, and an IF pass/fail column, then plot a labeled Bar Chart.',
        quizQuestion: 'Which Excel formula checks if cell B2 is at least 50 and outputs "Pass" or "Retry"?',
        quizOptions: [
          '=IF(B2>=50, "Pass", "Retry")',
          '=SUM(B2>=50, "Pass", "Retry")',
          '=COUNT(B2, 50)',
          '=AVERAGE(B2:50)',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
      {
        title: 'MS PowerPoint: Slides & 3-Minute Presenting',
        summary: 'One idea per slide, 6-line rule, speaker notes, F5 slideshow, and PPTX/PDF export.',
        content:
          'Great presentations tell a clear story without crowding the screen.\n\nDesign Rules:\n• One idea per slide.\n• Maximum 6 short lines per slide with high-contrast readable colours.\n• Add pictures, shapes, or your Excel chart instead of paragraphs.\n• Put full talking points in Speaker Notes.\n• Use Slide Sorter to verify flow and press F5 to enter Slide Show view.',
        simpleAnalogies:
          'Slides are like road signs for your audience—short and readable at a glance, while Speaker Notes are your personal map.',
        codeSnippet:
          '3-Slide Talk Structure:\nSlide 1: Problem & Survey Question\nSlide 2: Excel Chart & Key Finding\nSlide 3: Recommendation & Next Steps',
        activityPrompt:
          'Activity 4 (Part B) — Present It: Build a 3-slide deck with your Excel chart, speaker notes, and practise a 3-minute talk.',
        quizQuestion: 'Which shortcut key starts a PowerPoint Slide Show from the beginning?',
        quizOptions: ['F5', 'Ctrl+Z', 'Alt+F4', 'F2'],
        quizCorrectIndex: 0,
        durationMinutes: 40,
      },
    ],
  },
  {
    id: 'seed_school_u3',
    classCode: 'A2AIU3',
    title: 'Unit 3: Python Programming Basics',
    subject: 'Python Basics',
    academicLevel: 'SCHOOL',
    description:
      '4-hour coding foundation in Python: print(), variables, data types, operators, input(), if/elif/else decisions, for/while loops, lists, functions, and mini AI helper programs.',
    unitTitle: 'Unit 3: Python Basics (Sessions 5–6)',
    unitDescription: 'Activities 5 & 6: Hello, Python! and Smart Helper Programs.',
    lessons: [
      {
        title: 'Variables, Operators & Input/Output',
        summary: 'print(), comments #, int/float/str/bool, type(), arithmetic/comparison/logical ops, input().',
        content:
          'Python is the #1 language for AI because its syntax is clean and readable. In editors like Thonny, # writes comments ignored by Python, and print() displays output.\n\nCore Data Types:\n• int (whole numbers like 15)\n• float (decimals like 92.5)\n• str (text in quotes like "A to AI")\n• bool (True or False)\nCheck any value’s type with type(x).\n\nOperators:\n• Arithmetic: + - * / // (integer division) % (remainder)\n• Comparison: > < == !=\n• Logical: and, or, not\n\nRemember: input() ALWAYS returns text (str), so convert numbers with int() or float()!',
        simpleAnalogies:
          'A variable is like a labelled lunchbox—you can put a sandwich or a number inside, and look up the label whenever you need it.',
        codeSnippet:
          '# Activity 5: Student Profile & Marks Calculator\nname = input("Enter your name: ")\nmath_marks = float(input("Math marks: "))\nsci_marks = float(input("Science marks: "))\navg = (math_marks + sci_marks) / 2\nprint(f"{name}, your average is {avg:.1f}%")',
        activityPrompt:
          'Activity 5 — Hello, Python!: Write a profile maker and 3-subject marks & percentage calculator using input(), float(), and formatted print().',
        quizQuestion: 'What data type does input("Enter your age: ") return before conversion?',
        quizOptions: ['str (string)', 'int (integer)', 'float', 'bool'],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
      {
        title: 'Decisions (if/elif/else) & Loops (for/while)',
        summary: 'Indentation, nested conditions, range(), while loops, break and continue.',
        content:
          'Programs make smart choices using if, elif, and else. Python uses a colon (:) and 4 spaces of indentation to group code inside each branch.\n\nLoops repeat tasks automatically:\n• for i in range(1, 11): repeats a known number of times.\n• while condition: repeats while a rule remains true.\n• break stops a loop early; continue skips to the next turn.\n\nCombining decisions + loops lets us build smart home rules (like an automatic fan controller) and multiplication tables.',
        simpleAnalogies:
          'An if/else decision is a fork in the road with a signpost; a loop is running laps around a track until your coach says stop.',
        codeSnippet:
          '# Activity 6: Smart Fan Controller\ntemp = float(input("Room temp (C): "))\nif temp >= 32:\n    print("Fan Speed: HIGH")\nelif temp >= 25:\n    print("Fan Speed: MEDIUM")\nelse:\n    print("Fan Speed: OFF")',
        activityPrompt:
          'Activity 6 (Part A) — Smart Helper: Build a smart fan / smart study lamp rule program using if/elif/else and a for loop multiplication table.',
        quizQuestion: 'Which keyword is used in Python to check an additional condition after an if fails?',
        quizOptions: ['elif', 'elseif', 'otherwise', 'switch'],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
      {
        title: 'Lists, Strings, Functions & Mini Programs',
        summary: 'List indexing, slicing, append/remove/len/sum/sort, def/return, and quiz mini-app.',
        content:
          'Lists store multiple items in order: scores = [85, 90, 78].\n• Index & Slice: scores[0] is 85, scores[-1] is 78, scores[0:2] is [85, 90].\n• Methods & helpers: append(), remove(), len(), sum(), max(), sort().\n\nStrings support len(), .upper(), .lower(), slicing, and .count("a").\n\nFunctions (def ... return) package reusable steps so you never repeat code.',
        simpleAnalogies:
          'A list is like a numbered train with carriages (0, 1, 2...), and a function is a kitchen blender—put ingredients in, press one button, and get your result back with return!',
        codeSnippet:
          'def average_score(marks):\n    return sum(marks) / len(marks)\n\nscores = [82, 91, 76, 88]\nscores.append(95)\nprint("Highest:", max(scores))\nprint("Average:", average_score(scores))',
        activityPrompt:
          'Activity 6 (Part B) — Mini Program: Write a 3-question Python quiz game using a list of questions and a function that computes and returns the final score.',
        quizQuestion: 'Which Python keyword sends a computed value back from a function?',
        quizOptions: ['return', 'send', 'output', 'break'],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
    ],
  },
  {
    id: 'seed_school_u4',
    classCode: 'A2AIU4',
    title: 'Unit 4: Machine Learning Basics',
    subject: 'Machine Learning',
    academicLevel: 'SCHOOL',
    description:
      '4-hour introduction to how machines learn from data instead of fixed rules: features & labels, supervised/unsupervised/reinforcement learning, nearest neighbour, overfitting, and accuracy.',
    unitTitle: 'Unit 4: Machine Learning Basics (Sessions 7–8)',
    unitDescription: 'Activities 7 & 8: Teach the Machine and Train & Test a Model.',
    lessons: [
      {
        title: 'Rules vs Learning & Kinds of Machine Learning',
        summary: 'Why faces/spam need ML, features & labels, train vs test split, Supervised/Unsupervised/RL.',
        content:
          'Traditional programs use fixed IF-THEN rules. That works for a calculator, but fails for recognizing handwritten digits, faces, speech, or spam—there are too many variations!\n\nIn Machine Learning, we feed Features (clues) and Labels (answers) into a model so it discovers patterns itself.\n• Training set: examples used to learn.\n• Test set: unseen examples used to check real performance.\n\nThree Kinds of ML:\n1. Supervised Learning — learns from labeled examples (Classification = categories; Regression = numbers).\n2. Unsupervised Learning — finds hidden groups/clusters without labels.\n3. Reinforcement Learning — learns by trial, reward, and penalty (like game-playing agents).',
        simpleAnalogies:
          'Supervised learning is studying with flashcards that have answers on the back; Unsupervised learning is sorting a box of mixed buttons by colour and size without instructions.',
        codeSnippet:
          '# Features (clues) -> Label (answer)\nfruits = [\n  {"weight_g": 150, "color": "red", "label": "Apple"},\n  {"weight_g": 120, "color": "yellow", "label": "Banana"}\n]',
        activityPrompt:
          'Activity 7 — Teach the Machine (Human Classification Game): With classmates, define 3 features (e.g., leaves, size, colour) to classify mystery objects, then test how well another person predicts unseen examples.',
        quizQuestion: 'Which type of Machine Learning learns using trial, reward, and penalty?',
        quizOptions: [
          'Reinforcement Learning',
          'Unsupervised Clustering',
          'Linear Regression',
          'SQL Querying',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
      {
        title: 'Training, Evaluating & Real-World ML',
        summary: 'Nearest neighbour, decision trees, accuracy %, confidence, overfitting, real-world limits.',
        content:
          'Models learn by making a prediction, measuring error, and adjusting parameters.\n• Nearest Neighbour checks which known training example looks closest.\n• Decision Trees ask a sequence of yes/no clue questions.\n\nEvaluating a Model:\n• Accuracy (%) = (Correct Predictions / Total Predictions) × 100.\n• Confidence score shows how sure the model is.\n• Overfitting happens when a model memorizes training examples instead of learning general patterns—so it fails on new test data!\n\nReal-world uses: recommendations, spam filters, face unlock, translation, crop & weather prediction—always check fairness and limits.',
        simpleAnalogies:
          'Overfitting is like memorizing the exact order of answers on a practice sheet—if the teacher shuffles the questions on exam day, you get stuck!',
        codeSnippet:
          'correct = 18\ntotal = 20\naccuracy_percent = (correct / total) * 100\nprint(f"Model Accuracy: {accuracy_percent:.1f}%")',
        activityPrompt:
          'Activity 8 — Train and Test a Model: Collect at least 15 samples per class in a no-code image/sound classifier (or sketch a 3-question decision tree), test 5 brand-new samples, and log the accuracy %.',
        quizQuestion: 'What happens when an ML model overfits the training data?',
        quizOptions: [
          'It scores high on training data but poorly on unseen test data',
          'It runs faster on every device',
          'It automatically deletes missing rows',
          'It converts supervised data into SQL',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
    ],
  },
  {
    id: 'seed_school_u5',
    classCode: 'A2AIU5',
    title: 'Unit 5: SQL & Databases Basics',
    subject: 'SQL & Databases',
    academicLevel: 'SCHOOL',
    description:
      '4-hour hands-on SQL course: DBMS concepts, CREATE TABLE with constraints, INSERT INTO rows, SELECT/WHERE/ORDER BY filtering, UPDATE/DELETE, GROUP BY summaries, and CSV data for AI.',
    unitTitle: 'Unit 5: SQL & Databases (Sessions 9–10)',
    unitDescription: 'Activities 9 & 10: Build My Book Table and Ask the Data.',
    lessons: [
      {
        title: 'Databases, CREATE TABLE & INSERT INTO',
        summary: 'DBMS, table/row/column/primary key, DDL/DML/DQL, data types & constraints, INSERT INTO.',
        content:
          'AI systems need clean, structured data stored in a Database Management System (DBMS) like MySQL or SQLite. Data lives in tables made of rows (records) and columns (fields), uniquely identified by a PRIMARY KEY.\n\nSQL Command Groups:\n• DDL (Structure): CREATE DATABASE, USE, CREATE TABLE, DESCRIBE, ALTER TABLE, DROP TABLE\n• DML (Modify rows): INSERT INTO, UPDATE, DELETE\n• DQL (Read): SELECT\n\nCommon data types: INT, FLOAT, CHAR, VARCHAR(n), DATE. Constraints like PRIMARY KEY, NOT NULL, and DEFAULT keep data clean.',
        simpleAnalogies:
          'A database table is like an attendance register: columns are Roll No, Name, Grade; each student is one row; Roll No is the Primary Key so two students never collide.',
        codeSnippet:
          'CREATE TABLE books (\n  book_id INT PRIMARY KEY,\n  title VARCHAR(100) NOT NULL,\n  author VARCHAR(80),\n  rating FLOAT DEFAULT 4.0\n);\n\nINSERT INTO books (book_id, title, author, rating)\nVALUES (1, \'AI for All\', \'Dr. Rao\', 4.8),\n       (2, \'Python Fun\', \'A. Sen\', 4.5);',
        activityPrompt:
          'Activity 9 — Build My Book Table: Write SQL to create a `books` table with a PRIMARY KEY and NOT NULL title, then insert 5 favourite books.',
        quizQuestion: 'Which SQL constraint uniquely identifies every row in a table?',
        quizOptions: ['PRIMARY KEY', 'DEFAULT', 'VARCHAR', 'ORDER BY'],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
      {
        title: 'Reading, Changing & Summarising Data with SQL',
        summary: 'SELECT, WHERE, AND/OR/LIKE/BETWEEN, ORDER BY, LIMIT, UPDATE/DELETE, COUNT/AVG/GROUP BY.',
        content:
          'Once rows are stored, ask questions with SELECT:\n• SELECT title, rating FROM books WHERE rating >= 4.5 ORDER BY rating DESC LIMIT 3;\n• Operators: AND, OR, NOT, BETWEEN, IN, LIKE (\'A%\'), DISTINCT, aliases with AS.\n\nChanging data safely:\n• UPDATE books SET rating = 4.9 WHERE book_id = 1;\n• DELETE FROM books WHERE book_id = 2;\n(Always include WHERE so you don’t change every row!)\n\nSummarising data for AI & analytics:\n• COUNT(*), SUM(), AVG(), MIN(), MAX(), and GROUP BY.\n• Clean missing values and export tables as CSV for Excel, Python, or ML!',
        simpleAnalogies:
          'SELECT ... WHERE is like asking a librarian: "Show me only science books rated above 4 stars, sorted from highest to lowest!"',
        codeSnippet:
          'SELECT author, COUNT(*) AS total_books, AVG(rating) AS avg_rating\nFROM books\nWHERE rating >= 4.0\nGROUP BY author\nORDER BY avg_rating DESC;',
        activityPrompt:
          'Activity 10 — Ask the Data: Query your `books` table to find top-rated titles, update one rating using WHERE, and compute COUNT(*) and AVG(rating).',
        quizQuestion: 'Why must you almost always include a WHERE clause in UPDATE and DELETE statements?',
        quizOptions: [
          'Without WHERE, every row in the table gets updated or deleted',
          'SQL refuses to run without ORDER BY',
          'WHERE automatically creates a backup CSV',
          'WHERE converts INT columns into FLOAT',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
    ],
  },
];

export const UNIVERSITY_CURATED_COURSES: CuratedCourseSeed[] = [
  {
    id: 'seed_uni_ml',
    classCode: 'UNIML1',
    title: 'Applied Machine Learning & Neural Networks',
    subject: 'Machine Learning',
    academicLevel: 'UNIVERSITY',
    description:
      'University-level ML foundations: optimization & gradient descent, bias-variance tradeoff, regularization (L1/L2), neural network backpropagation, and rigorous evaluation metrics.',
    unitTitle: 'Core ML Theory & Optimization',
    unitDescription: 'Mathematical formulation, training dynamics, and evaluation.',
    lessons: [
      {
        title: 'Gradient Descent, Loss Functions & Regularization',
        summary: 'Convex optimization, MSE vs Cross-Entropy, bias-variance decomposition, and L1/L2 penalties.',
        content:
          'Supervised learning minimizes an empirical risk objective L(θ) over parameters θ.\n\n• Regression typically uses Mean Squared Error (MSE): (1/n) Σ (y_i - ŷ_i)².\n• Classification uses Binary/Categorical Cross-Entropy.\n• Gradient Descent updates θ ← θ - η ∇L(θ) with learning rate η.\n\nBias-Variance Tradeoff:\nTotal Error = Bias² + Variance + Irreducible Noise. High variance (overfitting) is mitigated using L2 Ridge (λ||θ||₂²), L1 Lasso (λ||θ||₁), cross-validation, or early stopping.',
        simpleAnalogies:
          'Gradient descent is walking downhill in thick fog by feeling the steepest downward slope under your feet at each step.',
        codeSnippet:
          'import numpy as np\n\ndef gradient_step(w, X, y, lr=0.01):\n    preds = X @ w\n    grad = (2 / len(y)) * (X.T @ (preds - y))\n    return w - lr * grad',
        activityPrompt:
          'Derive the gradient of Ridge Regression L(w) = ||Xw - y||₂² + λ||w||₂² and verify how λ shrinks weights.',
        quizQuestion: 'Which regularization penalty encourages sparse feature weights (driving some weights to exactly zero)?',
        quizOptions: ['L1 (Lasso)', 'L2 (Ridge)', 'Batch Normalization', 'Momentum'],
        quizCorrectIndex: 0,
        durationMinutes: 50,
      },
      {
        title: 'Neural Networks, Backpropagation & Evaluation Metrics',
        summary: 'MLP layers, ReLU/Softmax activations, chain-rule backprop, Precision, Recall, F1, ROC-AUC.',
        content:
          'Multi-Layer Perceptrons compose affine transforms with non-linear activations (ReLU, GELU, Sigmoid, Softmax). Backpropagation applies the chain rule from output loss back through each layer.\n\nFor imbalanced university/real-world datasets, accuracy alone is misleading:\n• Precision = TP / (TP + FP)\n• Recall = TP / (TP + FN)\n• F1-Score = 2 · (Precision · Recall) / (Precision + Recall)\n• ROC-AUC measures ranking quality across all classification thresholds.',
        simpleAnalogies:
          'Backpropagation is like tracing a group project error back to each contributor proportionally so everyone adjusts for the next draft.',
        codeSnippet:
          'def f1_score(tp, fp, fn):\n    p = tp / (tp + fp) if (tp + fp) else 0.0\n    r = tp / (tp + fn) if (tp + fn) else 0.0\n    return (2 * p * r / (p + r)) if (p + r) else 0.0',
        activityPrompt:
          'Compute Precision, Recall, and F1 on a fraud detector confusion matrix with TP=40, FP=10, FN=20, TN=930.',
        quizQuestion: 'When false negatives are very costly (e.g., medical screening), which metric is most critical to maximize?',
        quizOptions: ['Recall', 'Specificity only', 'Training Loss', 'Parameter Count'],
        quizCorrectIndex: 0,
        durationMinutes: 50,
      },
    ],
  },
  {
    id: 'seed_uni_dsa',
    classCode: 'UNIDS2',
    title: 'Data Structures, Algorithms & Python for AI',
    subject: 'Computer Science',
    academicLevel: 'UNIVERSITY',
    description:
      'Asymptotic complexity, vectorized Python, trees/heaps, graph traversal (BFS/DFS/Dijkstra), and dynamic programming applied to AI search and optimization.',
    unitTitle: 'Algorithms & Complexity for AI Systems',
    unitDescription: 'Time/space complexity, graphs, and dynamic programming.',
    lessons: [
      {
        title: 'Complexity Analysis, Graphs & Priority Search',
        summary: 'Big-O analysis, adjacency lists, BFS/DFS, Dijkstra & A* heuristic search.',
        content:
          'Efficient AI pipelines depend on O(n log n) and O(V + E) algorithms rather than naive O(n²) loops.\n\n• Hash maps give O(1) average lookup for tokenization and feature hashing.\n• BFS finds unweighted shortest paths in O(V + E); DFS explores state spaces.\n• Dijkstra’s algorithm uses a min-heap (O((V + E) log V)) for non-negative weighted graphs, while A* adds an admissible heuristic h(n) to guide pathfinding.',
        simpleAnalogies:
          'BFS checks every street 1 block away before 2 blocks away; A* also checks a compass pointing toward the destination.',
        codeSnippet:
          'import heapq\n\ndef dijkstra(graph, start):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist.get(u, float("inf")): continue\n        for v, w in graph[u]:\n            if d + w < dist.get(v, float("inf")):\n                dist[v] = d + w\n                heapq.heappush(pq, (dist[v], v))\n    return dist',
        activityPrompt:
          'Analyze why Dijkstra fails with negative edge weights and implement BFS shortest path on an unweighted graph.',
        quizQuestion: 'What is the time complexity of Dijkstra’s algorithm using a binary min-heap on a graph with V vertices and E edges?',
        quizOptions: ['O((V + E) log V)', 'O(V^3)', 'O(1)', 'O(2^V)'],
        quizCorrectIndex: 0,
        durationMinutes: 50,
      },
    ],
  },
  {
    id: 'seed_uni_db',
    classCode: 'UNIDB3',
    title: 'Database Systems & Analytical SQL Engineering',
    subject: 'Database Engineering',
    academicLevel: 'UNIVERSITY',
    description:
      'Relational design & normalization (1NF–BCNF), joins & window functions, B-Tree indexing, query plans, and clean SQL pipelines for ML feature engineering.',
    unitTitle: 'Relational Theory & Analytical SQL',
    unitDescription: 'Normalization, window functions, indexing, and transactions.',
    lessons: [
      {
        title: 'Normalization, Joins, Window Functions & Indexes',
        summary: 'BCNF decomposition, INNER/LEFT JOIN, OVER (PARTITION BY ...), and B-Tree index selectivity.',
        content:
          'Well-designed schemas eliminate update anomalies via 1NF, 2NF, 3NF, and BCNF.\n\nAnalytical SQL relies on Window Functions without collapsing rows:\n• ROW_NUMBER() OVER (PARTITION BY dept ORDER BY score DESC)\n• Moving averages with ROWS BETWEEN 6 PRECEDING AND CURRENT ROW.\n\nB-Tree indexes turn O(N) full table scans into O(log N) lookups on high-cardinality filter/join keys.',
        simpleAnalogies:
          'A B-Tree index is like a textbook’s back-of-book index—jump straight to page 240 instead of flipping every page from page 1.',
        codeSnippet:
          'SELECT student_id, course_id, score,\n       RANK() OVER (PARTITION BY course_id ORDER BY score DESC) AS class_rank\nFROM exam_attempts\nWHERE status = \'EVALUATED\';',
        activityPrompt:
          'Write an analytical SQL query using a CTE and RANK() OVER (PARTITION BY ...) to retrieve the top 3 performers per course.',
        quizQuestion: 'Unlike GROUP BY, what does a SQL Window Function (OVER) preserve in the query output?',
        quizOptions: [
          'Individual input rows alongside aggregated/ranked values',
          'Only the primary key column',
          'A deleted copy of the table',
          'Only the first row in the database',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 50,
      },
    ],
  },
  {
    id: 'seed_uni_genai',
    classCode: 'UNIAI4',
    title: 'Generative AI, RAG Architecture & AI Ethics',
    subject: 'Generative AI',
    academicLevel: 'UNIVERSITY',
    description:
      'Transformer self-attention, Retrieval-Augmented Generation (RAG) chunking & grounding, structured JSON schema outputs, hallucination mitigation, and AI safety auditing.',
    unitTitle: 'Modern GenAI Systems & Safety',
    unitDescription: 'Transformers, RAG grounding, structured outputs, and governance.',
    lessons: [
      {
        title: 'RAG Grounding, Structured Outputs & Bias Auditing',
        summary: 'Chunk overlap, retrieval scoring, schema-constrained decoding, and responsible deployment.',
        content:
          'Large Language Models predict next tokens via scaled dot-product self-attention: Attention(Q,K,V) = softmax(QKᵀ / √d_k)V.\n\nTo prevent hallucinations in enterprise/academic apps:\n1. Retrieval-Augmented Generation (RAG): split documents into overlapping chunks, retrieve top-k relevant passages, and enforce strict grounding instructions.\n2. Schema-Constrained Decoding: enforce JSON response schemas for reliable downstream parsing.\n3. Safety & Governance: audit training bias, PII leakage, prompt injection, and keep human-in-the-loop review for high-stakes decisions.',
        simpleAnalogies:
          'RAG is an open-book exam for an LLM—instead of guessing from memory, the model reads the exact cited textbook pages before answering.',
        codeSnippet:
          '// Grounded RAG Prompt Pattern\nconst groundedPrompt = `\nContext Excerpts:\n${topKChunks.join("\\n---\\n")}\n\nRule: Answer strictly from excerpts or state it is unavailable.\nQuestion: ${userQuery}\n`;',
        activityPrompt:
          'Design a chunking + top-k retrieval pipeline and test how overlap size affects recall on multi-paragraph lecture notes.',
        quizQuestion: 'What is the primary goal of Retrieval-Augmented Generation (RAG)?',
        quizOptions: [
          'Ground model answers in retrieved external documents to reduce hallucinations',
          'Increase GPU temperature during training',
          'Remove all indexes from a SQL database',
          'Disable authentication checks',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 50,
      },
    ],
  },
];

export const INTERMEDIATE_CURATED_COURSES: CuratedCourseSeed[] = [
  {
    id: 'seed_inter_ai',
    classCode: 'INTAI1',
    title: 'Intermediate AI, Vectors & Python Logic (Classes 11–12)',
    subject: 'Higher Secondary AI',
    academicLevel: 'INTERMEDIATE',
    description:
      'Bridge school AI to higher secondary mathematics: vectors, probability for ML, Python functions & NumPy arrays, and relational SQL queries for board and entrance readiness.',
    unitTitle: 'Higher Secondary AI & Quantitative Computing',
    unitDescription: 'Vectors, probability, Python problem solving, and SQL datasets.',
    lessons: [
      {
        title: 'Vectors, Probability & Python Functions for AI',
        summary: 'Dot products, conditional probability, functions, and clean data structures.',
        content:
          'In Intermediate Classes 11–12, Mathematics and Computer Science unite in AI:\n\n1. Vectors represent features (e.g., [study_hours, attendance, mock_score]). Similarity uses the dot product u · v.\n2. Conditional Probability P(Spam | Words) powers Naive Bayes classifiers.\n3. Python modular functions (def) process lists and dictionaries cleanly before training models.',
        simpleAnalogies:
          'A feature vector is like a student report card row—each subject is a coordinate, and comparing two report cards compares their directions.',
        codeSnippet:
          'def dot_product(u, v):\n    return sum(a * b for a, b in zip(u, v))\n\nprint("Similarity:", dot_product([4, 90], [3, 85]))',
        activityPrompt:
          'Compute the dot product and cosine angle intuition for two student study vectors in Python.',
        quizQuestion: 'What does a feature vector store in Machine Learning?',
        quizOptions: [
          'Numerical attributes describing one data sample',
          'Only font colors',
          'Database passwords',
          'HTML button styles',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
    ],
  },
];

export const DEGREE_CURATED_COURSES: CuratedCourseSeed[] = [
  {
    id: 'seed_degree_ds',
    classCode: 'DEGDS1',
    title: 'Applied Data Science, Statistics & SQL (Degree)',
    subject: 'Data Science',
    academicLevel: 'DEGREE',
    description:
      'Built for B.Sc, BCA, BBA, B.Com & B.A students: descriptive statistics, exploratory data analysis in Python, SQL aggregation, and practical predictive analytics.',
    unitTitle: 'Statistical Analytics & SQL Reporting',
    unitDescription: 'Mean/variance, pandas-style cleaning, SQL GROUP BY, and dashboards.',
    lessons: [
      {
        title: 'Descriptive Statistics, Cleaning & SQL Summaries',
        summary: 'Mean, median, standard deviation, outlier detection, and grouped SQL reports.',
        content:
          'Degree programs apply analytics to business, science, and computing:\n\n• Central Tendency & Spread: Mean vs Median (robust to outliers) and Standard Deviation.\n• Data Cleaning: Handle missing values, duplicate IDs, and inconsistent date formats.\n• Analytical SQL: Combine WHERE filters with GROUP BY, COUNT, SUM, AVG, MIN, and MAX to build decision reports.',
        simpleAnalogies:
          'Median is safer than Mean when checking class income if one billionaire visits the room—one outlier pulls Mean way off center.',
        codeSnippet:
          'SELECT class_grade, COUNT(*) AS students, ROUND(AVG(marks), 1) AS avg_score\nFROM students\nGROUP BY class_grade;',
        activityPrompt:
          'Run the GROUP BY query in the SQL Playground and add an ORDER BY avg_score DESC clause.',
        quizQuestion: 'Which measure of center is least affected by extreme outlier values?',
        quizOptions: ['Median', 'Mean', 'Range', 'Variance'],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
    ],
  },
];

export const RESEARCH_CURATED_COURSES: CuratedCourseSeed[] = [
  {
    id: 'seed_research_ai',
    classCode: 'RESAI1',
    title: 'AI Research Methods, RAG Systems & Experimental Evaluation',
    subject: 'AI Research',
    academicLevel: 'RESEARCH',
    description:
      'Designed for researchers and scholars: hypothesis formulation, reproducible baselines, ablation studies, RAG grounding evaluation, and responsible peer-review standards.',
    unitTitle: 'Empirical AI Research & Benchmarks',
    unitDescription: 'Experimental rigor, ablation design, retrieval metrics, and ethics.',
    lessons: [
      {
        title: 'Designing Reproducible AI Experiments & Ablations',
        summary: 'Baselines, fixed random seeds, Recall@k, Faithfulness, and statistical significance.',
        content:
          'High-impact AI research requires reproducible methodology rather than ad-hoc prompting:\n\n1. Baseline & Hypothesis: State a falsifiable claim against a reproducible baseline.\n2. Controlled Ablations: Vary one architectural or retrieval hyperparameter at a time (e.g., chunk size, top-k, reranker).\n3. Quantitative & Qualitative Evaluation: Report Recall@k, F1/ROC-AUC, hallucination rates, confidence intervals, and failure modes transparently.',
        simpleAnalogies:
          'An ablation study is like testing a recipe by changing only one spice at a time so you know with certainty what improved the dish.',
        codeSnippet:
          '# Reproducible Experiment Config\nexperiment = {\n    "seed": 42,\n    "retriever": "hybrid_bm25_dense",\n    "top_k": 5,\n    "metrics": ["Recall@5", "Faithfulness", "Latency_ms"]\n}\nprint(experiment)',
        activityPrompt:
          'Outline a 2x2 ablation matrix testing chunk size (256 vs 512 tokens) and top-k (3 vs 5) on domain QA accuracy.',
        quizQuestion: 'Why do researchers perform ablation studies when proposing a new AI method?',
        quizOptions: [
          'To isolate how much each individual component contributes to performance',
          'To hide negative baseline results',
          'To avoid splitting train and test sets',
          'To delete experiment logs',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 50,
      },
    ],
  },
];

export const FACULTY_CURATED_COURSES: CuratedCourseSeed[] = [
  {
    id: 'seed_faculty_ai',
    classCode: 'FACAI1',
    title: 'AI, Generative Pedagogy & Coding Labs for Faculty (FDP)',
    subject: 'Faculty AI Development',
    academicLevel: 'FACULTY',
    description:
      'Hands-on Faculty Development Program: LLMs & prompt design for classroom teaching, automated rubric creation, Python data analysis, and ethical AI assessment workflows.',
    unitTitle: 'Modern AI Teaching & Practical Python Workflows',
    unitDescription: 'Structured prompting, RAG lesson prep, Python data scripts, and AI grading safety.',
    lessons: [
      {
        title: 'AI Lesson Design, Prompt Patterns & Student Rubric Automation',
        summary: 'Apply Role-Task-Context-Format prompts, ground lessons in syllabus PDFs, and verify outputs.',
        content:
          'Modern faculty use AI as a structured co-instructor rather than a shortcut:\n\n1. Grounded Curriculum Design: Supply exact syllabus outcomes, target grade level, and misconceptions before generating examples.\n2. Differentiated Assessments: Create multi-tier MCQs, conceptual explanations, and coding rubrics while auditing for hallucinations.\n3. Python & SQL Classroom Labs: Demonstrate live code snippets cleanly and check edge cases before assigning to students.',
        simpleAnalogies:
          'Prompting an AI without a syllabus rubric is like asking a guest lecturer to teach without sharing the course textbook—specificity guarantees classroom alignment.',
        codeSnippet:
          '# Quick classroom marks analyzer for Faculty\nscores = [78, 92, 64, 85, 91, 73]\navg = sum(scores) / len(scores)\nprint(f"Class Average: {avg:.1f} | Pass Count: {sum(s >= 70 for s in scores)}/{len(scores)}")',
        activityPrompt:
          'Write a Python script in the playground to summarize student quiz marks and compute pass percentage.',
        quizQuestion: 'What ensures AI-generated classroom quizzes stay aligned with the official syllabus?',
        quizOptions: [
          'Providing explicit learning outcomes, grade level, and reviewing every generated question',
          'Generating questions with zero context',
          'Skipping answer verification before publishing exams',
          'Using random unrelated prompts',
        ],
        quizCorrectIndex: 0,
        durationMinutes: 45,
      },
    ],
  },
];

export const ALL_CURATED_SEEDS: CuratedCourseSeed[] = [
  ...SCHOOL_CURATED_COURSES,
  ...INTERMEDIATE_CURATED_COURSES,
  ...DEGREE_CURATED_COURSES,
  ...UNIVERSITY_CURATED_COURSES,
  ...FACULTY_CURATED_COURSES,
  ...RESEARCH_CURATED_COURSES,
];

export function seedToPreviewCourse(seed: CuratedCourseSeed): Course {
  return {
    id: seed.id,
    facultyId: 'atoai_official',
    facultyName: 'A to AI Official Curriculum',
    title: seed.title,
    description: seed.description,
    subject: seed.subject,
    academicLevel: seed.academicLevel,
    classCode: seed.classCode,
    published: true,
    requireAllLessons: true,
    requireAssignments: false,
    minQuizScore: 60,
    requireFinalExam: false,
    unitCount: 1,
    lessonCount: seed.lessons.length,
    enrolledCount: 0,
  };
}

export function seedToPreviewDetails(seed: CuratedCourseSeed): {
  units: CourseUnit[];
  lessons: Lesson[];
} {
  const unitId = `${seed.id}_unit1`;
  const unit: CourseUnit = {
    id: unitId,
    courseId: seed.id,
    facultyId: 'atoai_official',
    published: true,
    title: seed.unitTitle,
    description: seed.unitDescription,
    orderIndex: 0,
  };
  const lessons: Lesson[] = seed.lessons.map((l, idx) => ({
    id: `${seed.id}_les_${idx + 1}`,
    courseId: seed.id,
    unitId,
    facultyId: 'atoai_official',
    published: true,
    title: l.title,
    summary: l.summary,
    content: l.content,
    simpleAnalogies: l.simpleAnalogies,
    codeSnippet: l.codeSnippet,
    resourceUrl: '',
    activityPrompt: l.activityPrompt,
    quizQuestion: l.quizQuestion,
    quizOptions: l.quizOptions,
    quizCorrectIndex: l.quizCorrectIndex,
    orderIndex: idx,
    durationMinutes: l.durationMinutes,
  }));
  return { units: [unit], lessons };
}
