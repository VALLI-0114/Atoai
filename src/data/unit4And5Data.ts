export const UNIT_4_TOPICS = [
  {
    id: 'ml-rules-vs-learning',
    title: '1. Rules vs learning',
    image: '/images/topics/ml-kinds.jpg',
    summary:
      'Programs with fixed rules vs a model that learns from examples; why some problems (faces, speech, spam) are too hard for fixed rules.',
    points: [
      'Traditional programs follow fixed if-then rules written by humans; ML models learn patterns from examples.',
      'Problems like face recognition, speech understanding, and spam filtering have too many variations for fixed rules.',
    ],
  },
  {
    id: 'ml-data-for-learning',
    title: '2. Data for learning',
    image: '/images/topics/ml-kinds.jpg',
    summary:
      'Features (clues) and labels (answers); training examples; training set vs test set; quality vs quantity; missing and unfair data.',
    points: [
      'Features are the input clues (e.g. leaf colour, spots), and Labels are the answers (Healthy / Diseased).',
      'We split data into a Training Set (to learn) and a Test Set (to check accuracy on unseen examples).',
      'Quality matters: missing, blurry, or unfair/biased data leads to wrong predictions.',
    ],
  },
  {
    id: 'ml-kinds',
    title: '3. Kinds of Machine Learning',
    image: '/images/topics/ml-kinds.jpg',
    summary:
      'Supervised learning (classification and regression); unsupervised learning (clustering, finding groups); reinforcement learning (trial, reward and penalty).',
    points: [
      'Supervised Learning: learns from labelled data — Classification (cat/dog) and Regression (predicting marks/price).',
      'Unsupervised Learning: finds hidden groups (Clustering) in unlabelled data.',
      'Reinforcement Learning: learns by trial and error using rewards and penalties (like game-playing AI).',
    ],
  },
  {
    id: 'ml-how-model-learns',
    title: '4. How a model learns',
    image: '/images/topics/ml-eval.jpg',
    summary:
      'Model, prediction and error; learning by adjusting; simple ideas of nearest neighbour and decision tree; human classification game.',
    points: [
      'A model makes a prediction, compares it to the true answer (error), and adjusts itself to reduce error.',
      'Nearest Neighbour classifies a new item by looking at its closest labelled examples; Decision Trees ask yes/no questions.',
    ],
  },
  {
    id: 'ml-training-model',
    title: '5. Training a model',
    image: '/images/topics/ml-eval.jpg',
    summary:
      'No-code image or sound classifier: collect samples, train, test, improve. Optional extension: a tiny classifier in Python.',
    points: [
      'Workflow: Collect balanced samples → Train the model → Test with new items → Improve weak classes.',
      'More varied, clear samples help the classifier generalise better.',
    ],
  },
  {
    id: 'ml-evaluating-model',
    title: '6. Evaluating a model',
    image: '/images/topics/ml-eval.jpg',
    summary:
      'Accuracy as a percent; right and wrong predictions; confidence score; overfitting in simple words; testing with new data.',
    points: [
      'Accuracy = (Correct Predictions / Total Predictions) × 100%.',
      'Confidence score shows how sure the model is (e.g. 92% confident).',
      'Overfitting happens when a model memorises training examples instead of learning general patterns.',
    ],
  },
  {
    id: 'ml-real-world',
    title: '7. ML in the real world',
    image: '/images/topics/ml-eval.jpg',
    summary:
      'Recommendation, spam filter, face unlock, translation, crop and weather prediction; limits and risks.',
    points: [
      'Used in YouTube recommendations, Gmail spam filters, Face Unlock, Google Translate, and crop/weather forecasts.',
      'Limits & risks: bias, privacy concerns, and mistakes on unusual inputs — humans must stay in the loop.',
    ],
  },
];

export const UNIT_4_QUIZ = [
  {
    q: '1. In Machine Learning, what are the input clues (like height, weight, or leaf colour) called?',
    options: ['Labels', 'Features', 'Errors', 'Rules'],
    answer: 1,
  },
  {
    q: '2. Which type of ML learns from labelled examples (like Spam vs Not Spam)?',
    options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Fixed Rules'],
    answer: 0,
  },
  {
    q: '3. Which type of ML learns by trial and error using rewards and penalties?',
    options: ['Classification', 'Clustering', 'Reinforcement Learning', 'Regression'],
    answer: 2,
  },
  {
    q: '4. What is "Overfitting" in simple words?',
    options: [
      'The model has too few features',
      'The model memorises training data and fails on new data',
      'The model runs too fast',
      'The dataset has 100% accuracy on new data',
    ],
    answer: 1,
  },
  {
    q: '5. If a model gets 45 out of 50 test images right, what is its accuracy?',
    options: ['45%', '50%', '90%', '95%'],
    answer: 2,
  },
];

export const UNIT_4_PUZZLE_WORDS = ['MODEL', 'LABEL', 'TRAIN', 'TEST', 'BIAS', 'TREE', 'DATA', 'ML'];
export const UNIT_4_PUZZLE_GRID = [
  ['M', 'O', 'D', 'E', 'L', 'X', 'B', 'M'],
  ['L', 'A', 'B', 'E', 'L', 'Q', 'I', 'L'],
  ['T', 'R', 'A', 'I', 'N', 'Z', 'A', 'K'],
  ['T', 'E', 'S', 'T', 'W', 'V', 'S', 'P'],
  ['T', 'R', 'E', 'E', 'J', 'R', 'N', 'U'],
  ['D', 'A', 'T', 'A', 'C', 'F', 'G', 'H'],
];
export const UNIT_4_WORD_COORDS: Record<string, string[]> = {
  MODEL: ['0-0', '0-1', '0-2', '0-3', '0-4'],
  LABEL: ['1-0', '1-1', '1-2', '1-3', '1-4'],
  TRAIN: ['2-0', '2-1', '2-2', '2-3', '2-4'],
  TEST: ['3-0', '3-1', '3-2', '3-3'],
  TREE: ['4-0', '4-1', '4-2', '4-3'],
  DATA: ['5-0', '5-1', '5-2', '5-3'],
  BIAS: ['0-6', '1-6', '2-6', '3-6'],
  ML: ['0-7', '1-7'],
};

export const UNIT_5_TOPICS = [
  {
    id: 'sql-intro',
    title: '1. Introduction to databases',
    image: '/images/topics/sql-tables.jpg',
    summary:
      'Why AI needs stored data; DBMS (MySQL, SQLite); table, row (record), column (field), primary key; SQL command groups (DDL, DML, DQL).',
    points: [
      'AI systems need organised, stored data. A DBMS (like MySQL or SQLite) manages tables of rows (records) and columns (fields).',
      'A Primary Key uniquely identifies each row. SQL commands are grouped into DDL (structure), DML (insert/update/delete), and DQL (SELECT).',
    ],
  },
  {
    id: 'sql-create',
    title: '2. Creating a database and tables',
    image: '/images/topics/sql-tables.jpg',
    summary:
      'CREATE DATABASE, USE, CREATE TABLE syntax; data types INT, FLOAT, CHAR, VARCHAR(n), DATE; constraints PRIMARY KEY, NOT NULL, DEFAULT; DESCRIBE, DROP TABLE.',
    points: [
      'Use CREATE DATABASE school; USE school; and CREATE TABLE students (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL, marks INT);.',
      'Common types: INT, FLOAT, CHAR, VARCHAR(n), DATE. Use DESCRIBE table_name to inspect columns and DROP TABLE to remove a table.',
    ],
  },
  {
    id: 'sql-insert',
    title: '3. Insertion of rows',
    image: '/images/topics/sql-tables.jpg',
    summary:
      'INSERT INTO ... VALUES; inserting into chosen columns; inserting many rows; text and date values in quotes; NULL for missing data; common errors.',
    points: [
      'Add rows with INSERT INTO students VALUES (1, "Asha", 92);. Text and DATE values must be in quotes.',
      'Use NULL for missing values; avoid missing commas, wrong data types, or duplicate Primary Keys.',
    ],
  },
  {
    id: 'sql-select',
    title: '4. Reading data',
    image: '/images/topics/sql-queries.jpg',
    summary:
      'SELECT *; selecting columns; WHERE with AND, OR, NOT, BETWEEN, IN, LIKE; ORDER BY, DISTINCT, LIMIT; aliases with AS.',
    points: [
      'SELECT * FROM students; reads all columns; use SELECT name, marks FROM students WHERE marks >= 80; to filter.',
      'Use ORDER BY marks DESC LIMIT 5 to get top 5, DISTINCT for unique values, and AS for column aliases.',
    ],
  },
  {
    id: 'sql-update-delete',
    title: '5. Changing data',
    image: '/images/topics/sql-queries.jpg',
    summary: 'UPDATE, DELETE; why WHERE is needed; ALTER TABLE to add a column.',
    points: [
      'UPDATE students SET marks = 95 WHERE id = 1; and DELETE FROM students WHERE id = 2;.',
      'Always include WHERE in UPDATE/DELETE — otherwise every row in the table is changed or deleted! Use ALTER TABLE to add a new column.',
    ],
  },
  {
    id: 'sql-summarise',
    title: '6. Summarising data',
    image: '/images/topics/sql-queries.jpg',
    summary: 'COUNT, SUM, AVG, MIN, MAX, GROUP BY.',
    points: [
      'Aggregate functions: COUNT(*), SUM(marks), AVG(marks), MIN(marks), MAX(marks).',
      'Use GROUP BY class to calculate averages or counts separately for each class.',
    ],
  },
  {
    id: 'sql-ai',
    title: '7. SQL and AI',
    image: '/images/topics/sql-queries.jpg',
    summary: 'Cleaning data; exporting a table as CSV; data privacy.',
    points: [
      'SQL helps clean missing/duplicate rows and export clean tables as CSV files for Machine Learning.',
      'Always protect personal data (privacy) by removing sensitive fields before sharing datasets.',
    ],
  },
];

export const UNIT_5_QUIZ = [
  {
    q: '1. Which SQL key uniquely identifies every row in a table?',
    options: ['Foreign Key', 'Primary Key', 'NULL', 'Alias'],
    answer: 1,
  },
  {
    q: '2. Which SQL command is used to read data from a table?',
    options: ['INSERT', 'UPDATE', 'SELECT', 'CREATE'],
    answer: 2,
  },
  {
    q: '3. Why is the WHERE clause important in UPDATE and DELETE commands?',
    options: [
      'It makes the query run slower',
      'Without WHERE, all rows in the table are updated or deleted',
      'It creates a new database',
      'It sorts the table alphabetically',
    ],
    answer: 1,
  },
  {
    q: '4. Which SQL function calculates the average value of a numeric column?',
    options: ['COUNT()', 'SUM()', 'AVG()', 'MAX()'],
    answer: 2,
  },
  {
    q: '5. Which file format is commonly exported from SQL tables to train AI/ML models?',
    options: ['CSV', 'MP3', 'EXE', 'PPTX'],
    answer: 0,
  },
];

export const UNIT_5_PUZZLE_WORDS = ['SELECT', 'WHERE', 'TABLE', 'INSERT', 'COUNT', 'GROUP', 'CSV', 'SQL'];
export const UNIT_5_PUZZLE_GRID = [
  ['S', 'E', 'L', 'E', 'C', 'T', 'C', 'S'],
  ['W', 'H', 'E', 'R', 'E', 'Q', 'S', 'Q'],
  ['T', 'A', 'B', 'L', 'E', 'Z', 'V', 'L'],
  ['I', 'N', 'S', 'E', 'R', 'T', 'K', 'P'],
  ['C', 'O', 'U', 'N', 'T', 'W', 'M', 'N'],
  ['G', 'R', 'O', 'U', 'P', 'J', 'R', 'U'],
];
export const UNIT_5_WORD_COORDS: Record<string, string[]> = {
  SELECT: ['0-0', '0-1', '0-2', '0-3', '0-4', '0-5'],
  WHERE: ['1-0', '1-1', '1-2', '1-3', '1-4'],
  TABLE: ['2-0', '2-1', '2-2', '2-3', '2-4'],
  INSERT: ['3-0', '3-1', '3-2', '3-3', '3-4', '3-5'],
  COUNT: ['4-0', '4-1', '4-2', '4-3', '4-4'],
  GROUP: ['5-0', '5-1', '5-2', '5-3', '5-4'],
  CSV: ['0-6', '1-6', '2-6'],
  SQL: ['0-7', '1-7', '2-7'],
};

export const UNIT_4_AND_5_TRANSLATIONS: Record<
  string,
  { te: { title: string; points: string[] }; hi: { title: string; points: string[] } }
> = {
  'ml-rules-vs-learning': {
    te: {
      title: '1. నియమాలు vs అభ్యాసం',
      points: [
        'సాధారణ ప్రోగ్రామ్‌లు స్థిర నియమాలను పాటిస్తాయి; ML మోడల్‌లు ఉదాహరణల నుండి నేర్చుకుంటాయి.',
        'ముఖ గుర్తింపు, స్పీచ్ మరియు స్పామ్ ఫిల్టర్‌ల వంటి సమస్యలకు స్థిర నియమాలు సరిపోవు.',
      ],
    },
    hi: {
      title: '1. नियम बनाम सीखना',
      points: [
        'सामान्य प्रोग्राम निश्चित नियमों का पालन करते हैं; ML मॉडल उदाहरणों से सीखते हैं।',
        'चेहरा पहचान, आवाज़ और स्पैम फ़िल्टर जैसी समस्याओं के लिए निश्चित नियम काफी नहीं हैं।',
      ],
    },
  },
  'ml-data-for-learning': {
    te: {
      title: '2. అభ్యాసం కోసం డేటా',
      points: [
        'Features అంటే ఇన్‌పుట్ ఆధారాలు మరియు Labels అంటే సమాధానాలు.',
        'డేటాను Training Set మరియు Test Set గా విభజిస్తాము.',
      ],
    },
    hi: {
      title: '2. सीखने के लिए डेटा',
      points: [
        'Features इनपुट संकेत हैं और Labels सही उत्तर हैं।',
        'डेटा को Training Set और Test Set में बांटा जाता है।',
      ],
    },
  },
  'ml-kinds': {
    te: {
      title: '3. మెషిన్ లెర్నింగ్ రకాలు',
      points: [
        'Supervised Learning: లేబుల్ చేసిన డేటా నుండి నేర్చుకుంటుంది (Classification, Regression).',
        'Unsupervised Learning: సమూహాలను (Clustering) కనుగొంటుంది; Reinforcement Learning: బహుమతి/శిక్ష ద్వారా నేర్చుకుంటుంది.',
      ],
    },
    hi: {
      title: '3. मशीन लर्निंग के प्रकार',
      points: [
        'Supervised Learning: लेबल किए गए डेटा से सीखता है (Classification, Regression)।',
        'Unsupervised Learning: समूह (Clustering) खोजता है; Reinforcement Learning: इनाम/दंड से सीखता है।',
      ],
    },
  },
  'ml-how-model-learns': {
    te: {
      title: '4. మోడల్ ఎలా నేర్చుకుంటుంది',
      points: [
        'మోడల్ అంచనా వేసి, తప్పును (Error) తగ్గించుకోవడానికి సర్దుబాటు చేసుకుంటుంది.',
        'Nearest Neighbour మరియు Decision Tree సాధారణ అభ్యాస పద్ధతులు.',
      ],
    },
    hi: {
      title: '4. मॉडल कैसे सीखता है',
      points: [
        'मॉडल अनुमान लगाता है और त्रुटि (Error) कम करने के लिए खुद को सुधारता है।',
        'Nearest Neighbour और Decision Tree सरल सीखने के तरीके हैं।',
      ],
    },
  },
  'ml-training-model': {
    te: {
      title: '5. మోడల్‌కు శిక్షణ ఇవ్వడం',
      points: [
        'నమూనాలను సేకరించండి → మోడల్‌కు శిక్షణ ఇవ్వండి → పరీక్షించండి → మెరుగుపరచండి.',
        'విభిన్నమైన మరియు స్పష్టమైన నమూనాలు మెరుగైన ఫలితాలను ఇస్తాయి.',
      ],
    },
    hi: {
      title: '5. मॉडल को प्रशिक्षित करना',
      points: [
        'नमूने इकट्ठा करें → मॉडल को ट्रेन करें → टेस्ट करें → सुधारें।',
        'विविध और स्पष्ट नमूने बेहतर परिणाम देते हैं।',
      ],
    },
  },
  'ml-evaluating-model': {
    te: {
      title: '6. మోడల్‌ను అంచనా వేయడం',
      points: [
        'Accuracy = (సరైన అంచనాలు / మొత్తం అంచనాలు) × 100%.',
        'Overfitting అంటే మోడల్ కొత్త డేటాపై కాకుండా పాత డేటాను మాత్రమే గుర్తుంచుకోవడం.',
      ],
    },
    hi: {
      title: '6. मॉडल का मूल्यांकन',
      points: [
        'Accuracy = (सही अनुमान / कुल अनुमान) × 100%।',
        'Overfitting तब होता है जब मॉडल नए डेटा के बजाय केवल पुराने डेटा को रट लेता है।',
      ],
    },
  },
  'ml-real-world': {
    te: {
      title: '7. నిజ జీవితంలో ML',
      points: [
        'YouTube సిఫార్సులు, స్పామ్ ఫిల్టర్‌లు, ఫేస్ అన్‌లాక్ మరియు పంట అంచనాలలో ఉపయోగిస్తారు.',
        'పక్షపాతం మరియు గోప్యతను నివారించడానికి మనిషి పర్యవేక్షణ అవసరం.',
      ],
    },
    hi: {
      title: '7. वास्तविक जीवन में ML',
      points: [
        'YouTube सुझाव, स्पैम फ़िल्टर, फेस अनलॉक और फसल पूर्वानुमान में उपयोग होता है।',
        'पक्षपात और गोपनीयता से बचने के लिए मानव निगरानी ज़रूरी है।',
      ],
    },
  },
  'sql-intro': {
    te: {
      title: '1. డేటాబేస్ పరిచయం',
      points: [
        'AI కి నిల్వ చేసిన డేటా అవసరం. DBMS (MySQL, SQLite) టేబుల్స్, రోలు మరియు కాలమ్‌లను నిర్వహిస్తుంది.',
        'Primary Key ప్రతి రోను ప్రత్యేకంగా గుర్తిస్తుంది.',
      ],
    },
    hi: {
      title: '1. डेटाबेस का परिचय',
      points: [
        'AI को संग्रहीत डेटा की ज़रूरत होती है। DBMS (MySQL, SQLite) टेबल, रो और कॉलम प्रबंधित करता है।',
        'Primary Key हर पंक्ति को विशिष्ट रूप से पहचानती है।',
      ],
    },
  },
  'sql-create': {
    te: {
      title: '2. డేటాబేస్ మరియు టేబుల్స్ సృష్టించడం',
      points: [
        'CREATE DATABASE, USE మరియు CREATE TABLE తో టేబుల్స్ నిర్మిస్తాము.',
        'INT, FLOAT, VARCHAR(n), DATE డేటా రకాలు మరియు PRIMARY KEY, NOT NULL నియమాలు ఉపయోగిస్తాము.',
      ],
    },
    hi: {
      title: '2. डेटाबेस और टेबल बनाना',
      points: [
        'CREATE DATABASE, USE और CREATE TABLE से टेबल बनाते हैं।',
        'INT, FLOAT, VARCHAR(n), DATE और PRIMARY KEY, NOT NULL का उपयोग करते हैं।',
      ],
    },
  },
  'sql-insert': {
    te: {
      title: '3. రోలను చేర్చడం (INSERT INTO)',
      points: [
        'INSERT INTO ... VALUES తో కొత్త డేటాను టేబుల్‌లో చేర్చుతాము.',
        'టెక్స్ట్ మరియు తేదీలను కోట్‌లలో ఉంచాలి; లేని విలువలకు NULL ఉపయోగిస్తాము.',
      ],
    },
    hi: {
      title: '3. पंक्तियाँ जोड़ना (INSERT INTO)',
      points: [
        'INSERT INTO ... VALUES से टेबल में डेटा जोड़ते हैं।',
        'टेक्स्ट और तारीख को कोट्स में रखें; खाली मान के लिए NULL लिखें।',
      ],
    },
  },
  'sql-select': {
    te: {
      title: '4. డేటాను చదవడం (SELECT)',
      points: [
        'SELECT * FROM table; మొత్తం డేటాను చూపుతుంది; WHERE ఫిల్టర్ చేస్తుంది.',
        'ORDER BY, DISTINCT, LIMIT మరియు AS ఉపయోగిస్తాము.',
      ],
    },
    hi: {
      title: '4. डेटा पढ़ना (SELECT)',
      points: [
        'SELECT * FROM table; पूरा डेटा दिखाता है; WHERE फ़िल्टर करता है।',
        'ORDER BY, DISTINCT, LIMIT और AS का उपयोग करते हैं।',
      ],
    },
  },
  'sql-update-delete': {
    te: {
      title: '5. డేటాను మార్చడం (UPDATE / DELETE)',
      points: [
        'UPDATE మరియు DELETE లలో ఎల్లప్పుడూ WHERE ఉపయోగించాలి, లేకపోతే అన్ని రోలు మారతాయి.',
        'కొత్త కాలమ్ జోడించడానికి ALTER TABLE ఉపయోగిస్తాము.',
      ],
    },
    hi: {
      title: '5. डेटा बदलना (UPDATE / DELETE)',
      points: [
        'UPDATE और DELETE में हमेशा WHERE लगाएं, वरना सभी पंक्तियाँ बदल जाएँगी।',
        'नया कॉलम जोड़ने के लिए ALTER TABLE का उपयोग करें।',
      ],
    },
  },
  'sql-summarise': {
    te: {
      title: '6. డేటా సారాంశం (COUNT, SUM, AVG)',
      points: [
        'COUNT, SUM, AVG, MIN, MAX ఫంక్షన్లతో గణనలు చేస్తాము.',
        'GROUP BY తో వర్గాల వారీగా సారాంశం పొందుతాము.',
      ],
    },
    hi: {
      title: '6. डेटा सारांश (COUNT, SUM, AVG)',
      points: [
        'COUNT, SUM, AVG, MIN, MAX से गणना करते हैं।',
        'GROUP BY से समूहवार सारांश निकालते हैं।',
      ],
    },
  },
  'sql-ai': {
    te: {
      title: '7. SQL మరియు AI',
      points: [
        'SQL డేటాను శుభ్రం చేసి ML కోసం CSV గా ఎగుమతి చేయడానికి సహాయపడుతుంది.',
        'వ్యక్తిగత డేటా గోప్యతను ఎల్లప్పుడూ కాపాడాలి.',
      ],
    },
    hi: {
      title: '7. SQL और AI',
      points: [
        'SQL डेटा साफ करके ML के लिए CSV में एक्सपोर्ट करने में मदद करता है।',
        'व्यक्तिगत डेटा की गोपनीयता हमेशा सुरक्षित रखें।',
      ],
    },
  },
};
