export interface AutoFlowStep {
  emoji: string;
  point: string;
  exampleText: string;
}

export interface TopicSimulationAndHunt {
  image: string;
  exampleHeading: string;
  packetLabel: string;
  steps: [AutoFlowStep, AutoFlowStep, AutoFlowStep, AutoFlowStep];
  words: string[];
}

export const TOPIC_IMAGE_MAP: Record<string, string> = {
  'What is AI?': '/images/topics/what-is-ai.jpg',
  'Domains and kinds of AI': '/images/topics/domains-ai.jpg',
  'AI applications': '/images/topics/ai-apps.jpg',
  'The AI Project Cycle': '/images/topics/project-cycle.jpg',
  'Generative AI and prompting': '/images/hero-learning.jpg',
  'Ethics and safety': '/images/topics/ethics-safety.jpg',
  'MS Word: Documents': '/images/topics/office-word.jpg',
  'MS Word: Building a report': '/images/topics/office-word.jpg',
  'MS Excel: Worksheets': '/images/topics/office-ppt.jpg',
  'MS Excel: Formulas and charts': '/images/topics/office-ppt.jpg',
  'MS PowerPoint: Slides': '/images/topics/office-ppt.jpg',
  'MS PowerPoint: Presenting': '/images/topics/office-ppt.jpg',
  'Getting started': '/images/topics/python-vars.jpg',
  'Variables and data types': '/images/topics/python-vars.jpg',
  'Operators and expressions': '/images/topics/python-vars.jpg',
  'Input and output': '/images/topics/python-vars.jpg',
  Decisions: '/images/topics/python-decisions.jpg',
  Loops: '/images/topics/python-decisions.jpg',
  Lists: '/images/topics/python-decisions.jpg',
  'Strings and functions': '/images/topics/python-vars.jpg',
  'Mini programs': '/images/topics/python-decisions.jpg',
  'Rules vs learning': '/images/topics/ml-kinds.jpg',
  'Data for learning': '/images/topics/ml-kinds.jpg',
  'Kinds of Machine Learning': '/images/topics/ml-kinds.jpg',
  'How a model learns': '/images/topics/ml-kinds.jpg',
  'Training a model': '/images/topics/ml-eval.jpg',
  'Evaluating a model': '/images/topics/ml-eval.jpg',
  'ML in the real world': '/images/topics/ml-eval.jpg',
  'Introduction to databases': '/images/topics/sql-tables.jpg',
  'Creating databases and tables': '/images/topics/sql-tables.jpg',
  'Insertion of rows': '/images/topics/sql-tables.jpg',
  'Reading data': '/images/topics/sql-queries.jpg',
  'Changing data': '/images/topics/sql-queries.jpg',
  'Summarising data': '/images/topics/sql-queries.jpg',
  'SQL and AI': '/images/topics/sql-queries.jpg',
};

export const SIM_AND_HUNT_BY_KEY: Record<string, Omit<TopicSimulationAndHunt, 'image'>> = {
  'What is AI?': {
    exampleHeading: 'Live Example: Teaching a Computer to Recognise Cats & Dogs',
    packetLabel: '100 Cat & Dog Pics',
    steps: [
      { emoji: '🖼️', point: '1. Show 100 Photos', exampleText: 'Teacher shows 50 Cat & 50 Dog pictures' },
      { emoji: '👀', point: '2. Observes Features', exampleText: 'Studies shapes, ears & faces in photos' },
      { emoji: '📷', point: '3. New Picture Shown', exampleText: 'Shows 1 unseen puppy photo to AI' },
      { emoji: '🐶', point: '4. AI Identifies: Dog!', exampleText: 'Recognises Cat vs Dog intelligently!' },
    ],
    words: ['CATS', 'DOGS', 'EARS', 'LEARN', 'MAPS'],
  },
  'Domains and kinds of AI': {
    exampleHeading: 'Live Example: Tomato Leaf Doctor App',
    packetLabel: 'Leaf Pic',
    steps: [
      { emoji: '📸', point: '1. Camera Input', exampleText: 'Photo of yellow leaf spot' },
      { emoji: '👁️', point: '2. Computer Vision', exampleText: 'Scans spot texture & shade' },
      { emoji: '💬', point: '3. Telugu NLP', exampleText: 'Converts diagnosis to Telugu' },
      { emoji: '🌱', point: '4. Helpful Reply', exampleText: '"Early blight — water roots"' },
    ],
    words: ['VISION', 'DATA', 'NLP', 'NARROW', 'INPUT'],
  },
  'AI applications': {
    exampleHeading: 'Live Example: Rice Paddy Smart Care',
    packetLabel: 'Field Data',
    steps: [
      { emoji: '🌾', point: '1. Sensor Input', exampleText: 'Soil moisture drops to 18%' },
      { emoji: '☁️', point: '2. Weather Check', exampleText: 'Forecast: 0mm rain today' },
      { emoji: '🤖', point: '3. AI Decision', exampleText: 'Needs 15 mins drip watering' },
      { emoji: '💧', point: '4. Action Taken', exampleText: 'Pump starts & saves 40% water' },
    ],
    words: ['HEALTH', 'FARM', 'SCHOOL', 'HOME', 'SMART'],
  },
  'The AI Project Cycle': {
    exampleHeading: 'Live Example: Detecting Plant Leaf Diseases in 5 Stages',
    packetLabel: 'Leaf Project',
    steps: [
      { emoji: '🎯', point: '1. Scope & Acquire', exampleText: 'Gathers healthy & diseased leaf photos' },
      { emoji: '🗂️', point: '2. Explore Data', exampleText: 'Sorts clear pics into 2 clean groups' },
      { emoji: '🧠', point: '3. Modelling', exampleText: 'AI learns healthy vs diseased patterns' },
      { emoji: '✅', point: '4. Evaluate Leaf', exampleText: 'Tests new leaves & checks right answers!' },
    ],
    words: ['SCOPE', 'DATA', 'EXPLORE', 'MODEL', 'EVAL'],
  },
  'Generative AI and prompting': {
    exampleHeading: 'Live Example: Crafting a 4-Part Prompt (Science Teacher)',
    packetLabel: 'Good Prompt',
    steps: [
      { emoji: '🎭', point: '1. Role + Task', exampleText: '"Act as teacher: explain water cycle"' },
      { emoji: '📋', point: '2. Details + Format', exampleText: '"4 stages, simple short bullet points"' },
      { emoji: '✨', point: '3. GenAI Writes', exampleText: 'Creates clean 4-stage explanation' },
      { emoji: '🔎', point: '4. Student Verifies', exampleText: 'Checks facts & writes in own words!' },
    ],
    words: ['PROMPT', 'ROLE', 'TASK', 'FORMAT', 'GEMINI'],
  },
  'Ethics and safety': {
    exampleHeading: 'Live Example: Fair, Honest & Safe Science Project Check',
    packetLabel: 'Safety Check',
    steps: [
      { emoji: '📚', point: '1. Uses AI to Learn', exampleText: 'Asks AI about solar energy calmly' },
      { emoji: '🔒', point: '2. Protects Privacy', exampleText: 'Keeps phone, home address & PIN secret' },
      { emoji: '✍️', point: '3. Writes Honestly', exampleText: 'Checks facts with teacher & writes own words' },
      { emoji: '⚖️', point: '4. Fair & Trusted', exampleText: 'Safe, ethical, bias-free work!' },
    ],
    words: ['ETHICS', 'FAIR', 'PRIVACY', 'HONEST', 'SAFETY'],
  },
  'MS Word: Documents': {
    exampleHeading: 'Live Example: Formatting a Clean School Title Page',
    packetLabel: 'Draft Doc',
    steps: [
      { emoji: '⌨️', point: '1. Raw Text', exampleText: '"school water survey notes"' },
      { emoji: '🔤', point: '2. Heading Style', exampleText: 'Applies Bold 18pt Title + Margin' },
      { emoji: '📌', point: '3. Bullets Added', exampleText: '3 neat numbered findings' },
      { emoji: '📄', point: '4. Page Footer', exampleText: 'Page 1 number centered cleanly' },
    ],
    words: ['RIBBON', 'FONT', 'MARGIN', 'HEADER', 'BULLET'],
  },
  'MS Word: Building a report': {
    exampleHeading: 'Live Example: Turning Draft Notes into PDF Report',
    packetLabel: 'Report File',
    steps: [
      { emoji: '📊', point: '1. Chart Pasted', exampleText: 'Excel survey chart added' },
      { emoji: '🏷️', point: '2. Caption Typed', exampleText: '"Fig 1: Class 9 Reading Survey"' },
      { emoji: '✔️', point: '3. Spell Check', exampleText: 'Fixes "sciense" -> "science"' },
      { emoji: '📥', point: '4. PDF Exported', exampleText: 'Saved as Report_Class9.pdf' },
    ],
    words: ['TABLE', 'CHART', 'SPELL', 'REPORT', 'EXPORT'],
  },
  'MS Excel: Worksheets': {
    exampleHeading: 'Live Example: Organizing Class 9 Sports Points',
    packetLabel: 'Cell Row',
    steps: [
      { emoji: '📥', point: '1. Enter in B2', exampleText: 'Aarav = 84, Sita = 96, Kiran = 72' },
      { emoji: '🎨', point: '2. Format Borders', exampleText: 'Bold header + neat table borders' },
      { emoji: '🔽', point: '3. Sort High→Low', exampleText: 'Sita moves smoothly to Row 2' },
      { emoji: '🔎', point: '4. Filter >= 80', exampleText: 'Shows only Sita (96) & Aarav (84)' },
    ],
    words: ['CELL', 'SHEET', 'ROW', 'COLUMN', 'FILTER'],
  },
  'MS Excel: Formulas and charts': {
    exampleHeading: 'Live Example: Auto-Adding Cricket & Quiz Marks',
    packetLabel: '=SUM()',
    steps: [
      { emoji: '🔢', point: '1. Marks Ready', exampleText: 'B2=80, B3=90, B4=85' },
      { emoji: '➗', point: '2. =SUM & =AVG', exampleText: 'Total jumps to 255 · Avg = 85' },
      { emoji: '📈', point: '3. Bar Chart Grows', exampleText: 'Blue & coral bars animate up' },
      { emoji: '🏆', point: '4. =IF Grade Runs', exampleText: 'Prints "PASS ✓" automatically' },
    ],
    words: ['SUM', 'MAX', 'MIN', 'AVERAGE', 'CHART'],
  },
  'MS PowerPoint: Slides': {
    exampleHeading: 'Live Example: Building a 3-Slide Science Deck',
    packetLabel: 'Slide Card',
    steps: [
      { emoji: '🖼️', point: '1. Theme Picked', exampleText: 'Clean coral + white slide theme' },
      { emoji: '📝', point: '2. Slide 1 Title', exampleText: '"Clean Energy by Class 9"' },
      { emoji: '📊', point: '3. Slide 2 Visual', exampleText: 'Solar savings bar chart placed' },
      { emoji: '🗒️', point: '4. Speaker Notes', exampleText: '3 speaking cues saved privately' },
    ],
    words: ['SLIDE', 'THEME', 'NOTES', 'FADE', 'LAYOUT'],
  },
  'MS PowerPoint: Presenting': {
    exampleHeading: 'Live Example: Delivering a Crisp 3-Minute Talk',
    packetLabel: 'Deck F5',
    steps: [
      { emoji: '📑', point: '1. Slide Sorter', exampleText: 'Checks order: Slide 1 → 2 → 3' },
      { emoji: '🖥️', point: '2. Press F5 Key', exampleText: 'Opens crisp Full-Screen show' },
      { emoji: '🗣️', point: '3. 6-Line Slide', exampleText: 'Audience reads clearly in 5 secs' },
      { emoji: '⏱️', point: '4. On-Time Finish', exampleText: 'Ends in 2m 50s · Saved PDF' },
    ],
    words: ['SORTER', 'SHOW', 'COLOUR', 'VOICE', 'EXPORT'],
  },
  'Getting started': {
    exampleHeading: 'Live Example: Fixing & Running Hello World in Python',
    packetLabel: 'Code Line',
    steps: [
      { emoji: '📝', point: '1. Write Code', exampleText: 'print("Namaste A2AI!")' },
      { emoji: '🔎', point: '2. Debug Check', exampleText: 'No missing quotes — Syntax OK!' },
      { emoji: '⚡', point: '3. Python Runs', exampleText: 'Executes top to bottom' },
      { emoji: '🖥️', point: '4. Console Prints', exampleText: 'Output: Namaste A2AI!' },
    ],
    words: ['PYTHON', 'PRINT', 'DEBUG', 'SYNTAX', 'EDITOR'],
  },
  'Variables and data types': {
    exampleHeading: 'Live Example: Packing Student Details into Labelled Boxes',
    packetLabel: 'Value Box',
    steps: [
      { emoji: '📦', point: '1. Text Box (str)', exampleText: 'name = "Aarav"' },
      { emoji: '🔢', point: '2. Int Box (int)', exampleText: 'roll = 101' },
      { emoji: '🌡️', point: '3. Float Box', exampleText: 'score = 92.5' },
      { emoji: '🏷️', point: '4. type() Check', exampleText: '<class str>, <class int>, <class float>' },
    ],
    words: ['STRING', 'FLOAT', 'INT', 'BOOL', 'TYPE'],
  },
  'Operators and expressions': {
    exampleHeading: 'Live Example: Splitting 17 Chocolates Among 5 Friends',
    packetLabel: '17 % 5',
    steps: [
      { emoji: '🍫', point: '1. Inputs Loaded', exampleText: 'chocolates = 17, friends = 5' },
      { emoji: '➗', point: '2. Integer Divide //', exampleText: '17 // 5 = 3 chocolates each' },
      { emoji: '🧮', point: '3. Remainder %', exampleText: '17 % 5 = 2 chocolates left over' },
      { emoji: '✔️', point: '4. Compare Check', exampleText: 'each == 3 returns True!' },
    ],
    words: ['PLUS', 'MOD', 'EQUAL', 'LOGIC', 'MATH'],
  },
  'Input and output': {
    exampleHeading: 'Live Example: Interactive Marks Calculator',
    packetLabel: 'Input "84"',
    steps: [
      { emoji: '⌨️', point: '1. Keyboard Reads', exampleText: 'input("Marks: ") gives "84" (text)' },
      { emoji: '🔄', point: '2. int() Converts', exampleText: 'int("84") turns into number 84' },
      { emoji: '➕', point: '3. Bonus Added', exampleText: '84 + 6 = 90 (proper math!)' },
      { emoji: '💬', point: '4. Printed Clean', exampleText: '"Total Score = 90"' },
    ],
    words: ['INPUT', 'PRINT', 'INT', 'FLOAT', 'TEXT'],
  },
  Decisions: {
    exampleHeading: 'Live Example: Smart Ceiling Fan Controller (34°C)',
    packetLabel: 'temp = 34°C',
    steps: [
      { emoji: '🌡️', point: '1. Sensor Reads', exampleText: 'Room temperature = 34°C' },
      { emoji: '❓', point: '2. Checks if >= 32', exampleText: '34 >= 32 is TRUE!' },
      { emoji: '⏭️', point: '3. Skips elif/else', exampleText: 'Jumps straight to HIGH branch' },
      { emoji: '🌀', point: '4. Fan Turns HIGH', exampleText: 'Prints "Fan Speed: HIGH"' },
    ],
    words: ['IF', 'ELIF', 'ELSE', 'COLON', 'INDENT'],
  },
  Loops: {
    exampleHeading: 'Live Example: Adding 4 Test Scores with a for Loop',
    packetLabel: 'Loop Step',
    steps: [
      { emoji: '1️⃣', point: '1. Round 1 (80)', exampleText: 'total becomes 0 + 80 = 80' },
      { emoji: '2️⃣', point: '2. Round 2 (90)', exampleText: 'total becomes 80 + 90 = 170' },
      { emoji: '3️⃣', point: '3. Round 3 (85)', exampleText: 'total becomes 170 + 85 = 255' },
      { emoji: '🏁', point: '4. Loop Finishes', exampleText: 'Final Total = 255 in 1ms!' },
    ],
    words: ['LOOP', 'FOR', 'WHILE', 'RANGE', 'BREAK'],
  },
  Lists: {
    exampleHeading: 'Live Example: Updating Top Scores List',
    packetLabel: 'marks[]',
    steps: [
      { emoji: '📋', point: '1. List Created', exampleText: 'marks = [75, 92, 84]' },
      { emoji: '➕', point: '2. append(98)', exampleText: 'Now [75, 92, 84, 98]' },
      { emoji: '🔀', point: '3. sort() List', exampleText: 'Ordered -> [75, 84, 92, 98]' },
      { emoji: '📊', point: '4. sum / len', exampleText: 'Average = 87.25!' },
    ],
    words: ['LIST', 'INDEX', 'APPEND', 'SORT', 'SUM'],
  },
  'Strings and functions': {
    exampleHeading: 'Live Example: Reusable Name Greeting Function',
    packetLabel: 'greet("sita")',
    steps: [
      { emoji: '📨', point: '1. Passes "sita"', exampleText: 'Enters def make_badge(name):' },
      { emoji: '🔠', point: '2. .upper() Runs', exampleText: '"sita".upper() -> "SITA"' },
      { emoji: '↩️', point: '3. return Value', exampleText: 'Returns "HI SITA!" cleanly' },
      { emoji: '🔁', point: '4. Reused Anytime', exampleText: 'Works for 100 students!' },
    ],
    words: ['DEF', 'RETURN', 'UPPER', 'LOWER', 'SLICE'],
  },
  'Mini programs': {
    exampleHeading: 'Live Example: Mini Science Quiz App Run',
    packetLabel: 'Quiz Score',
    steps: [
      { emoji: '❓', point: '1. Asks Question', exampleText: '"2 + 2 * 3 = ?"' },
      { emoji: '⌨️', point: '2. Student Enters 8', exampleText: 'int(input()) gets 8' },
      { emoji: '🎯', point: '3. Function Checks', exampleText: '8 == 8 -> score += 1' },
      { emoji: '🏆', point: '4. Final Summary', exampleText: 'Prints "5/5 — Great Job!"' },
    ],
    words: ['QUIZ', 'GAME', 'SCORE', 'LOOP', 'DEF'],
  },
  'Rules vs learning': {
    exampleHeading: 'Live Example: Sorting Apples vs Mangoes Without Rules',
    packetLabel: 'Fruit Photo',
    steps: [
      { emoji: '📸', point: '1. Photo Input', exampleText: 'Golden oval fruit photo' },
      { emoji: '📐', point: '2. Rigid Code Fails', exampleText: 'Strict circle rule fails on oval!' },
      { emoji: '🧠', point: '3. ML Learns Curves', exampleText: 'Studied 500 mango pics before' },
      { emoji: '🥭', point: '4. Correct Label', exampleText: 'Predicts "Mango (96%)"!' },
    ],
    words: ['RULES', 'LEARN', 'MODEL', 'FACES', 'SPAM'],
  },
  'Data for learning': {
    exampleHeading: 'Live Example: Splitting Fruit Dataset 80% Train / 20% Test',
    packetLabel: 'Row Sample',
    steps: [
      { emoji: '🎨', point: '1. Collect Features', exampleText: 'Colour=Yellow, Length=16cm' },
      { emoji: '🏷️', point: '2. Attach Label', exampleText: 'Label = Banana' },
      { emoji: '📚', point: '3. 80% Train Box', exampleText: 'Model studies 80 rows' },
      { emoji: '📝', point: '4. 20% Test Exam', exampleText: 'Checked on 20 unseen fruits' },
    ],
    words: ['TRAIN', 'TEST', 'LABEL', 'DATA', 'CLEAN'],
  },
  'Kinds of Machine Learning': {
    exampleHeading: 'Live Example: Game Bot Learning to Jump Spikes (Reward)',
    packetLabel: 'Bot Action',
    steps: [
      { emoji: '🏃', point: '1. Bot Runs', exampleText: 'Approaches stone hurdle' },
      { emoji: '💥', point: '2. Hits Stone (-5)', exampleText: 'Gets penalty -5 points' },
      { emoji: '🦘', point: '3. Jumps Early (+10)', exampleText: 'Gets reward +10 points!' },
      { emoji: '🏅', point: '4. Mastered Jump', exampleText: 'Clears level effortlessly!' },
    ],
    words: ['REWARD', 'GROUP', 'LABEL', 'ROBOT', 'GAME'],
  },
  'How a model learns': {
    exampleHeading: 'Live Example: Nearest Neighbour Guessing Mystery Fruit',
    packetLabel: 'Mystery Dot',
    steps: [
      { emoji: '🔵', point: '1. Plot New Fruit', exampleText: 'Weight=180g, Sweetness=8/10' },
      { emoji: '📏', point: '2. Measure Neighbours', exampleText: 'Checks 3 closest plotted dots' },
      { emoji: '🗳️', point: '3. Neighbours Vote', exampleText: '2 Apple dots vs 1 Pear dot' },
      { emoji: '🍎', point: '4. Wins Vote!', exampleText: 'Predicts Mystery Fruit = Apple!' },
    ],
    words: ['ERROR', 'MODEL', 'TREE', 'DOTS', 'VOTE'],
  },
  'Training a model': {
    exampleHeading: 'Live Example: Rock-Paper-Scissors Webcam Trainer',
    packetLabel: 'Hand Sample',
    steps: [
      { emoji: '✋', point: '1. 25 Samples Each', exampleText: 'Captured Rock, Paper & Scissors' },
      { emoji: '⚙️', point: '2. Train Clicked', exampleText: 'Adjusts weights in 2 seconds' },
      { emoji: '✌️', point: '3. Holds Scissors', exampleText: 'Tests fresh hand in evening light' },
      { emoji: '🎯', point: '4. High Confidence', exampleText: 'Detects Scissors at 97%!' },
    ],
    words: ['CLASS', 'TRAIN', 'SAMPLE', 'AUDIO', 'IMAGE'],
  },
  'Evaluating a model': {
    exampleHeading: 'Live Example: Catching an Overfitted Student Model',
    packetLabel: 'Test Batch',
    steps: [
      { emoji: '📖', point: '1. Train Score: 100%', exampleText: 'Memorized exact 50 practice pics' },
      { emoji: '🆕', point: '2. New Test: 54%', exampleText: 'Fails on tilted camera angle!' },
      { emoji: '🔄', point: '3. Add Varied Angles', exampleText: 'Retrained with 100 varied pics' },
      { emoji: '📈', point: '4. Test Rises: 93%', exampleText: 'Generalized cleanly on new pics!' },
    ],
    words: ['SCORE', 'TEST', 'ACCURACY', 'OVERFIT', 'FRESH'],
  },
  'ML in the real world': {
    exampleHeading: 'Live Example: Movie Night Recommendation Engine',
    packetLabel: 'Watch Event',
    steps: [
      { emoji: '🎬', point: '1. Finished Rocket Clip', exampleText: 'Watched 100% of Mars Rover clip' },
      { emoji: '⏭️', point: '2. Skipped Horror Clip', exampleText: 'Closed after 4 seconds' },
      { emoji: '🤖', point: '3. ML Updates Taste', exampleText: 'Boosts Space & Science score' },
      { emoji: '🚀', point: '4. Home Feed Ready', exampleText: 'Suggests "ISRO Chandrayaan 3"!' },
    ],
    words: ['CROP', 'VOICE', 'FACE', 'WEATHER', 'FILTER'],
  },
  'Introduction to databases': {
    exampleHeading: 'Live Example: Storing Class 9 Library Books Properly',
    packetLabel: 'Book Record',
    steps: [
      { emoji: '📚', point: '1. Messy Notepad', exampleText: 'Hard to search 500 loose lines' },
      { emoji: '🗂️', point: '2. Define Columns', exampleText: 'book_id | title | author' },
      { emoji: '🔑', point: '3. Set Primary Key', exampleText: 'book_id=101 is unique forever' },
      { emoji: '✅', point: '4. Clean Table Live', exampleText: 'Finds Book #101 in 1 millisecond!' },
    ],
    words: ['TABLE', 'ROW', 'COLUMN', 'KEY', 'DBMS'],
  },
  'Creating databases and tables': {
    exampleHeading: 'Live Example: Running CREATE TABLE students (...)',
    packetLabel: 'Schema Blueprint',
    steps: [
      { emoji: '🏗️', point: '1. CREATE DATABASE', exampleText: 'CREATE DATABASE school_db;' },
      { emoji: '📋', point: '2. Set Column Types', exampleText: 'id INT, name VARCHAR(60), marks INT' },
      { emoji: '🔒', point: '3. Add NOT NULL', exampleText: 'Blocks blank student names' },
      { emoji: '📐', point: '4. DESCRIBE Ready', exampleText: 'Empty structured table created!' },
    ],
    words: ['CREATE', 'VARCHAR', 'INT', 'DATE', 'KEY'],
  },
  'Insertion of rows': {
    exampleHeading: 'Live Example: Adding New Student Diya to Table',
    packetLabel: 'New Row',
    steps: [
      { emoji: '📝', point: '1. Write INSERT', exampleText: "VALUES (105, 'Diya', 95)" },
      { emoji: '🔤', point: '2. Quote Check', exampleText: "'Diya' quoted, 95 unquoted" },
      { emoji: '🔑', point: '3. Unique ID 105 OK', exampleText: 'No duplicate primary key!' },
      { emoji: '✅', point: '4. Row Saved!', exampleText: 'students table now has 5 rows!' },
    ],
    words: ['INSERT', 'VALUES', 'INTO', 'NULL', 'ROWS'],
  },
  'Reading data': {
    exampleHeading: 'Live Example: Finding Top 2 Class 9 Scorers (> 85)',
    packetLabel: 'Query Filter',
    steps: [
      { emoji: '📑', point: '1. 4 Rows Scanned', exampleText: 'Aarav(94), Sita(88), Kiran(76), Divya(97)' },
      { emoji: '🔍', point: '2. WHERE marks > 85', exampleText: 'Drops Kiran(76); keeps 3 scorers' },
      { emoji: '⬇️', point: '3. ORDER BY DESC', exampleText: 'Puts Divya(97) at Row #1' },
      { emoji: '🏆', point: '4. LIMIT 2 Output', exampleText: 'Returns Divya(97) & Aarav(94)!' },
    ],
    words: ['SELECT', 'WHERE', 'ORDER', 'LIMIT', 'LIKE'],
  },
  'Changing data': {
    exampleHeading: 'Live Example: Updating Kiran’s Re-Exam Score Safely',
    packetLabel: 'UPDATE Query',
    steps: [
      { emoji: '🔎', point: '1. Locate ID = 103', exampleText: 'Finds row (103, Kiran, 76)' },
      { emoji: '🛡️', point: '2. WHERE Guard Checked', exampleText: 'Confirms ONLY row 103 selected' },
      { emoji: '✏️', point: '3. SET marks = 89', exampleText: '76 smoothly updates to 89!' },
      { emoji: '✅', point: '4. Other Rows Safe', exampleText: 'Aarav, Sita & Divya untouched' },
    ],
    words: ['UPDATE', 'DELETE', 'ALTER', 'WHERE', 'SET'],
  },
  'Summarising data': {
    exampleHeading: 'Live Example: Computing Class 9 vs Class 8 Averages',
    packetLabel: 'Aggregator',
    steps: [
      { emoji: '📥', point: '1. Read All Marks', exampleText: 'C9: [94, 88], C8: [76], C10: [97]' },
      { emoji: '📦', point: '2. GROUP BY Class', exampleText: 'Buckets rows by class_grade' },
      { emoji: '➗', point: '3. AVG & COUNT', exampleText: 'Class 9: 2 students -> Avg 91.0' },
      { emoji: '📊', point: '4. Summary Table', exampleText: 'Class 9: 91 | Class 8: 76 | Class 10: 97' },
    ],
    words: ['COUNT', 'SUM', 'AVG', 'GROUP', 'MAX'],
  },
  'SQL and AI': {
    exampleHeading: 'Live Example: Exporting Clean SQL Table into ML Predictor',
    packetLabel: 'Clean CSV',
    steps: [
      { emoji: '🧹', point: '1. Filter Bad Rows', exampleText: 'WHERE marks IS NOT NULL' },
      { emoji: '🔒', point: '2. Hide Private Info', exampleText: 'Drops names/phones for privacy' },
      { emoji: '📤', point: '3. Export students.csv', exampleText: 'Clean table exported as CSV' },
      { emoji: '🤖', point: '4. Trains ML Model', exampleText: 'Python ML hits 95% accuracy!' },
    ],
    words: ['CSV', 'CLEAN', 'EXPORT', 'PRIVACY', 'DATA'],
  },
};

export function getSimAndHunt(topicKey: string): TopicSimulationAndHunt {
  const base = SIM_AND_HUNT_BY_KEY[topicKey] || SIM_AND_HUNT_BY_KEY['What is AI?'];
  return {
    ...base,
    image: TOPIC_IMAGE_MAP[topicKey] || '/images/topics/what-is-ai.jpg',
  };
}
