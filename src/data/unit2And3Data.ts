export const UNIT_2_TOPICS = [
  {
    id: 'word-documents',
    title: '1. MS Word: Documents',
    image: '/images/topics/office-word.jpg',
    summary:
      'Screen parts (ribbon, tabs, ruler); typing, saving and file names; fonts, size, colour, alignment; headings and styles; bullets and numbering; page margins, orientation; header, footer, page numbers.',
    points: [
      'Screen parts: Ribbon, Tabs (Home, Insert, Layout), and Ruler help you format text cleanly.',
      'Formatting: choose readable Fonts, Font Size, Colour, Alignment, Headings, and Bullets/Numbering.',
      'Page Setup: set Margins, Orientation (Portrait/Landscape), Headers, Footers, and Page Numbers.',
    ],
  },
  {
    id: 'word-report',
    title: '2. MS Word: Building a report',
    image: '/images/topics/office-word.jpg',
    summary:
      'Insert table, picture, shapes and caption; paste an Excel chart; spell check; find and replace; print preview; export to PDF.',
    points: [
      'Insert Tables, Pictures, Shapes, and Captions to make survey reports clear and visual.',
      'Paste Excel charts directly into your Word report and run Spell Check & Find/Replace.',
      'Always check Print Preview before exporting your final report to PDF.',
    ],
  },
  {
    id: 'excel-worksheets',
    title: '3. MS Excel: Worksheets',
    image: '/images/topics/office-ppt.jpg',
    summary:
      'Workbook, sheet, row, column, cell and cell address; entering and editing data; formatting numbers, borders, fill; insert and delete rows and columns; sorting and filtering.',
    points: [
      'A Workbook contains Worksheets made of Rows (1, 2, 3...) and Columns (A, B, C...) forming Cells (e.g. B2).',
      'Format numbers, borders, and cell fill colours to make tables easy to read.',
      'Use Sorting (A–Z, smallest–largest) and Filtering to quickly find specific records.',
    ],
  },
  {
    id: 'excel-formulas',
    title: '4. MS Excel: Formulas and charts',
    image: '/images/topics/office-ppt.jpg',
    summary:
      'Formula basics (=A1+B1); SUM, AVERAGE, MIN, MAX, COUNT; cell references; IF function; fill handle; bar, line and pie charts; chart title and labels.',
    points: [
      'Every formula starts with = (e.g. =SUM(B2:B6), =AVERAGE(B2:B6), =MIN, =MAX, =COUNT).',
      'Use the IF function for decisions (e.g. =IF(C2>=35,"Pass","Try Again")) and Fill Handle to copy formulas.',
      'Create Bar, Line, and Pie charts with clear Chart Titles and Axis Labels.',
    ],
  },
  {
    id: 'ppt-slides',
    title: '5. MS PowerPoint: Slides',
    image: '/images/topics/office-ppt.jpg',
    summary:
      'Slide layouts and themes; adding text, pictures, shapes and charts; one idea per slide; transitions and simple animation; speaker notes.',
    points: [
      'Pick a clean Slide Layout and Theme; follow the "one idea per slide" rule.',
      'Add text, pictures, shapes, and Excel charts; use subtle Transitions and Animations.',
      'Write Speaker Notes below each slide to guide your talk without crowding the screen.',
    ],
  },
  {
    id: 'ppt-presenting',
    title: '6. MS PowerPoint: Presenting',
    image: '/images/topics/office-ppt.jpg',
    summary:
      'Slide sorter and slide show view (F5); design rules (6 lines, readable colours); practising a 3-minute talk; saving as PPTX and PDF.',
    points: [
      'Use Slide Sorter to reorder slides and press F5 to start Slide Show View.',
      'Follow the 6-line guideline and use high-contrast, readable colours.',
      'Practise a clear 3-minute talk and save your deck as both PPTX and PDF.',
    ],
  },
];

export const UNIT_2_QUIZ = [
  {
    q: '1. Which MS Word feature lets you check the page layout before printing or exporting to PDF?',
    options: ['Find and Replace', 'Print Preview', 'Bullets', 'Font Colour'],
    answer: 1,
  },
  {
    q: '2. In MS Excel, what symbol must every formula start with?',
    options: ['#', '@', '=', '$'],
    answer: 2,
  },
  {
    q: '3. Which Excel function calculates the average of a range of cells?',
    options: ['=SUM()', '=COUNT()', '=AVERAGE()', '=MAX()'],
    answer: 2,
  },
  {
    q: '4. What is the keyboard shortcut to start Slide Show View in MS PowerPoint?',
    options: ['F1', 'F5', 'Ctrl+S', 'Esc'],
    answer: 1,
  },
  {
    q: '5. What is a good PowerPoint slide design rule?',
    options: [
      'Put 20 lines of text on every slide',
      'One idea per slide with at most 6 lines',
      'Use yellow text on a white background',
      'Never use charts or pictures',
    ],
    answer: 1,
  },
];

export const UNIT_2_PUZZLE_WORDS = ['RIBBON', 'TABLE', 'EXCEL', 'CHART', 'SLIDE', 'CELL', 'PDF', 'SUM'];

export const UNIT_2_PUZZLE_GRID = [
  ['R', 'I', 'B', 'B', 'O', 'N', 'X', 'P'],
  ['T', 'A', 'B', 'L', 'E', 'Q', 'S', 'D'],
  ['E', 'X', 'C', 'E', 'L', 'W', 'U', 'F'],
  ['C', 'H', 'A', 'R', 'T', 'Z', 'M', 'K'],
  ['S', 'L', 'I', 'D', 'E', 'J', 'V', 'N'],
  ['C', 'E', 'L', 'L', 'M', 'P', 'R', 'T'],
];

export const UNIT_3_TOPICS = [
  {
    id: 'python-getting-started',
    title: '1. Getting started',
    image: '/images/topics/python-vars.jpg',
    summary:
      'What a program is; why Python is used for AI; Thonny or IDE editor; first program with print(); comments with #; syntax errors and debugging.',
    points: [
      'A program is a step-by-step set of instructions for a computer. Python is popular for AI because it is simple and readable.',
      'Use print("Hello!") to display output and # to write helpful comments.',
      'Syntax errors happen when code breaks Python rules; debugging means finding and fixing them.',
    ],
  },
  {
    id: 'python-variables',
    title: '2. Variables and data types',
    image: '/images/topics/python-vars.jpg',
    summary:
      'Naming rules; assigning values; int, float, str, bool; checking a type with type().',
    points: [
      'Variables store data (e.g. name = "Asha", age = 14). Names cannot start with a number or have spaces.',
      'Four core types: int (whole numbers), float (decimals), str (text in quotes), bool (True/False).',
      'Use type(x) to check what data type a variable holds.',
    ],
  },
  {
    id: 'python-operators',
    title: '3. Operators and expressions',
    image: '/images/topics/python-vars.jpg',
    summary:
      'Arithmetic + - * / // % ; comparison > < == !=; logical and, or, not; order of operations.',
    points: [
      'Arithmetic: + - * / (division), // (floor division), % (remainder).',
      'Comparison: > < == != return True or False.',
      'Logical: and, or, not combine conditions; Python follows BODMAS/PEMDAS order of operations.',
    ],
  },
  {
    id: 'python-io',
    title: '4. Input and output',
    image: '/images/topics/python-vars.jpg',
    summary:
      'input() always gives text; type conversion with int() and float(); formatted messages; a profile or marks calculator program.',
    points: [
      'input() always returns text (str), even if the user types a number.',
      'Convert input using int(input()) or float(input()) before doing math.',
      'Use formatted messages (f-strings) to build a Profile Maker or Marks Calculator.',
    ],
  },
  {
    id: 'python-decisions',
    title: '5. Decisions',
    image: '/images/topics/python-decisions.jpg',
    summary:
      'if, elif, else; indentation and the colon; nested conditions; turning IF-THEN rules into code.',
    points: [
      'Use if, elif, and else to make your program choose different actions.',
      'Always put a colon (:) at the end of if/elif/else and indent the code inside (4 spaces).',
      'Nested conditions (an if inside another if) let you turn real-life IF-THEN rules into code.',
    ],
  },
  {
    id: 'python-loops',
    title: '6. Loops',
    image: '/images/topics/python-decisions.jpg',
    summary:
      'for with range(); while; break and continue; counters and totals; multiplication tables.',
    points: [
      'Use for i in range(n): to repeat a fixed number of times, and while for condition-based loops.',
      'break exits a loop early; continue skips to the next iteration.',
      'Use counters and totals in loops to print multiplication tables and running sums.',
    ],
  },
  {
    id: 'python-lists',
    title: '7. Lists',
    image: '/images/topics/python-decisions.jpg',
    summary:
      'Creating a list; index and slicing; append, remove, len, sum, sort; looping through a list; finding the largest and the average.',
    points: [
      'Create a list with square brackets: marks = [85, 90, 78]. Access items by index (marks[0]) or slicing (marks[0:2]).',
      'Modify lists with append() and remove(); analyse them with len(), sum(), max(), and sort().',
      'Loop through a list with for m in marks: to find the largest value and calculate the average.',
    ],
  },
  {
    id: 'python-strings-functions',
    title: '8. Strings and functions',
    image: '/images/topics/python-decisions.jpg',
    summary:
      'String length, upper, lower, slicing, counting letters; writing a function with def and return; why functions save repeating code.',
    points: [
      'Strings support len(s), s.upper(), s.lower(), slicing s[0:3], and s.count("a").',
      'Define reusable functions with def my_func(x): and send back results using return.',
      'Functions save you from repeating the same code and keep programs clean and easy to test.',
    ],
  },
  {
    id: 'python-mini-programs',
    title: '9. Mini programs',
    image: '/images/topics/python-decisions.jpg',
    summary: 'Quiz game, programs on Aggregation functions.',
    points: [
      'Combine variables, input(), if/else, loops, and lists to build an interactive Quiz Game.',
      'Use aggregation functions (sum, len, min, max, average) to summarise student marks or survey scores.',
    ],
  },
];

export const UNIT_3_QUIZ = [
  {
    q: '1. Which Python function displays text on the screen?',
    options: ['input()', 'print()', 'type()', 'int()'],
    answer: 1,
  },
  {
    q: '2. What data type does input() ALWAYS return?',
    options: ['int', 'float', 'str (text)', 'bool'],
    answer: 2,
  },
  {
    q: '3. Which symbol is used to write a comment in Python?',
    options: ['//', '/*', '#', '--'],
    answer: 2,
  },
  {
    q: '4. Which keyword checks a second condition if the first "if" is False?',
    options: ['else if', 'elif', 'then', 'when'],
    answer: 1,
  },
  {
    q: '5. What is 10 % 3 in Python?',
    options: ['3', '1', '3.33', '0'],
    answer: 1,
  },
];

export const UNIT_3_PUZZLE_WORDS = ['PRINT', 'INPUT', 'FLOAT', 'BOOL', 'ELIF', 'ELSE', 'TYPE', 'CODE'];

export const UNIT_3_PUZZLE_GRID = [
  ['P', 'R', 'I', 'N', 'T', 'X', 'B', 'C'],
  ['I', 'N', 'P', 'U', 'T', 'Q', 'O', 'O'],
  ['F', 'L', 'O', 'A', 'T', 'Z', 'O', 'D'],
  ['E', 'L', 'I', 'F', 'W', 'K', 'L', 'E'],
  ['E', 'L', 'S', 'E', 'J', 'M', 'V', 'N'],
  ['T', 'Y', 'P', 'E', 'R', 'S', 'T', 'U'],
];

export const UNIT_2_AND_3_TRANSLATIONS: Record<
  string,
  { te: { title: string; points: string[] }; hi: { title: string; points: string[] } }
> = {
  'word-documents': {
    te: {
      title: '1. MS Word: డాక్యుమెంట్లు',
      points: [
        'రిబ్బన్, ట్యాబ్‌లు మరియు రూలర్ టెక్స్ట్‌ను శుభ్రంగా ఫార్మాట్ చేయడానికి సహాయపడతాయి.',
        'ఫాంట్‌లు, పరిమాణం, రంగు, అలైన్‌మెంట్, హెడ్డింగ్‌లు మరియు బుల్లెట్‌లను ఎంచుకోండి.',
        'మార్జిన్‌లు, ఓరియంటేషన్, హెడర్, ఫుటర్ మరియు పేజీ నంబర్లను సెట్ చేయండి.',
      ],
    },
    hi: {
      title: '1. MS Word: दस्तावेज़',
      points: [
        'रिबन, टैब और रूलर टेक्स्ट को साफ-सुथरा फ़ॉर्मेट करने में मदद करते हैं।',
        'फ़ॉन्ट, आकार, रंग, अलाइनमेंट, हेडिंग और बुलेट्स चुनें।',
        'मार्जिन, ओरिएंटेशन, हेडर, फुटर और पेज नंबर सेट करें।',
      ],
    },
  },
  'word-report': {
    te: {
      title: '2. MS Word: రిపోర్ట్ తయారీ',
      points: [
        'టేబుల్స్, చిత్రాలు, ఆకారాలు మరియు క్యాప్షన్‌లను చొప్పించండి.',
        'Excel చార్ట్‌లను Word రిపోర్ట్‌లో పేస్ట్ చేసి Spell Check ఉపయోగించండి.',
        'PDF గా ఎగుమతి చేసే ముందు Print Preview తనిఖీ చేయండి.',
      ],
    },
    hi: {
      title: '2. MS Word: रिपोर्ट बनाना',
      points: [
        'टेबल, चित्र, आकार और कैप्शन जोड़ें।',
        'Excel चार्ट को Word रिपोर्ट में पेस्ट करें और Spell Check चलाएं।',
        'PDF में एक्सपोर्ट करने से पहले Print Preview देखें।',
      ],
    },
  },
  'excel-worksheets': {
    te: {
      title: '3. MS Excel: వర్క్‌షీట్లు',
      points: [
        'వర్క్‌బుక్‌లో వరుసలు (Rows) మరియు నిలువు వరుసలు (Columns) కలిపి సెల్‌లు (Cells) ఏర్పడతాయి.',
        'సంఖ్యలు, బోర్డర్‌లు మరియు సెల్ రంగులను ఫార్మాట్ చేయండి.',
        'డేటాను త్వరగా కనుగొనడానికి Sorting మరియు Filtering ఉపయోగించండి.',
      ],
    },
    hi: {
      title: '3. MS Excel: वर्कशीट',
      points: [
        'वर्कबुक में पंक्तियाँ (Rows) और स्तंभ (Columns) मिलकर सेल (Cells) बनाते हैं।',
        'संख्याओं, बॉर्डर और सेल रंग को फ़ॉर्मेट करें।',
        'डेटा जल्दी खोजने के लिए Sorting और Filtering का उपयोग करें।',
      ],
    },
  },
  'excel-formulas': {
    te: {
      title: '4. MS Excel: ఫార్ములాలు మరియు చార్ట్‌లు',
      points: [
        'ప్రతి ఫార్ములా = తో ప్రారంభమవుతుంది (ఉదా: =SUM(B2:B6), =AVERAGE(B2:B6)).',
        'నిర్ణయాల కోసం IF ఫంక్షన్ మరియు ఫార్ములా కాపీ చేయడానికి Fill Handle ఉపయోగించండి.',
        'శీర్షికలతో Bar, Line మరియు Pie చార్ట్‌లను రూపొందించండి.',
      ],
    },
    hi: {
      title: '4. MS Excel: फ़ॉर्मूले और चार्ट',
      points: [
        'हर फ़ॉर्मूला = से शुरू होता है (जैसे =SUM(B2:B6), =AVERAGE(B2:B6))।',
        'निर्णयों के लिए IF फ़ंक्शन और कॉपी करने के लिए Fill Handle उपयोग करें।',
        'शीर्षक के साथ Bar, Line और Pie चार्ट बनाएं।',
      ],
    },
  },
  'ppt-slides': {
    te: {
      title: '5. MS PowerPoint: స్లైడ్‌లు',
      points: [
        'శుభ్రమైన Slide Layout మరియు Theme ఎంచుకోండి; ఒక స్లైడ్‌కు ఒక ఆలోచన ఉంచండి.',
        'టెక్స్ట్, చిత్రాలు, ఆకారాలు మరియు Excel చార్ట్‌లను జోడించండి.',
        'ప్రతి స్లైడ్ కింద Speaker Notes రాయండి.',
      ],
    },
    hi: {
      title: '5. MS PowerPoint: स्लाइड्स',
      points: [
        'साफ Slide Layout और Theme चुनें; प्रति स्लाइड एक विचार रखें।',
        'टेक्स्ट, चित्र, आकार और Excel चार्ट जोड़ें।',
        'हर स्लाइड के नीचे Speaker Notes लिखें।',
      ],
    },
  },
  'ppt-presenting': {
    te: {
      title: '6. MS PowerPoint: ప్రజెంటింగ్',
      points: [
        'స్లైడ్‌లను క్రమబద్ధీకరించడానికి Slide Sorter మరియు ప్రజెంట్ చేయడానికి F5 ఉపయోగించండి.',
        '6-లైన్ నియమం మరియు చదవగలిగే రంగులను అనుసరించండి.',
        '3 నిమిషాల ప్రసంగాన్ని ప్రాక్టీస్ చేసి PPTX మరియు PDF గా సేవ్ చేయండి.',
      ],
    },
    hi: {
      title: '6. MS PowerPoint: प्रस्तुति',
      points: [
        'स्लाइड क्रम बदलने के लिए Slide Sorter और शो के लिए F5 दबाएं।',
        '6-लाइन नियम और पठनीय रंगों का पालन करें।',
        '3 मिनट की प्रस्तुति का अभ्यास करें और PPTX व PDF में सहेजें।',
      ],
    },
  },
  'python-getting-started': {
    te: {
      title: '1. Python: ప్రారంభం',
      points: [
        'ప్రోగ్రామ్ అంటే కంప్యూటర్‌కు ఇచ్చే సూచనల సమితి. AI కోసం Python సులభమైనది.',
        'అవుట్‌పుట్ కోసం print() మరియు వ్యాఖ్యల కోసం # ఉపయోగించండి.',
        'సింటాక్స్ లోపాలను కనుగొని సరిదిద్దడాన్ని డీబగ్గింగ్ అంటారు.',
      ],
    },
    hi: {
      title: '1. Python: शुरुआत',
      points: [
        'प्रोग्राम कंप्यूटर के लिए निर्देशों का समूह है। AI के लिए Python सरल है।',
        'आउटपुट के लिए print() और टिप्पणी के लिए # उपयोग करें।',
        'सिंटैक्स त्रुटियों को ढूंढकर ठीक करने को डिबगिंग कहते हैं।',
      ],
    },
  },
  'python-variables': {
    te: {
      title: '2. వేరియబుల్స్ మరియు డేటా రకాలు',
      points: [
        'వేరియబుల్స్ డేటాను నిల్వ చేస్తాయి (ఉదా: name = "Asha", age = 14).',
        'నాలుగు ప్రధాన రకాలు: int, float, str, bool.',
        'డేటా రకాన్ని తనిఖీ చేయడానికి type() ఉపయోగించండి.',
      ],
    },
    hi: {
      title: '2. वेरिएबल्स और डेटा प्रकार',
      points: [
        'वेरिएबल्स डेटा संग्रहीत करते हैं (जैसे name = "Asha", age = 14)।',
        'चार मुख्य प्रकार: int, float, str, bool।',
        'डेटा प्रकार जांचने के लिए type() का उपयोग करें।',
      ],
    },
  },
  'python-operators': {
    te: {
      title: '3. ఆపరేటర్లు మరియు ఎక్స్‌ప్రెషన్లు',
      points: [
        'అంకగణితం: + - * / // %.',
        'పోలిక: > < == != True లేదా False ఇస్తాయి.',
        'లాజికల్: and, or, not షరతులను కలుపుతాయి.',
      ],
    },
    hi: {
      title: '3. ऑपरेटर्स और एक्सप्रेशन',
      points: [
        'अंकगणित: + - * / // %।',
        'तुलना: > < == != True या False देते हैं।',
        'लॉजिकल: and, or, not शर्तों को जोड़ते हैं।',
      ],
    },
  },
  'python-io': {
    te: {
      title: '4. ఇన్‌పుట్ మరియు అవుట్‌పుట్',
      points: [
        'input() ఎల్లప్పుడూ టెక్స్ట్ (str) ఇస్తుంది.',
        'గణితం చేయడానికి int(input()) లేదా float(input()) తో మార్చండి.',
        'Profile Maker మరియు Marks Calculator తయారు చేయండి.',
      ],
    },
    hi: {
      title: '4. इनपुट और आउटपुट',
      points: [
        'input() हमेशा टेक्स्ट (str) लौटाता है।',
        'गणना के लिए int(input()) या float(input()) से बदलें।',
        'Profile Maker और Marks Calculator बनाएं।',
      ],
    },
  },
  'python-decisions': {
    te: {
      title: '5. నిర్ణయాలు (if / elif / else)',
      points: [
        'వివిధ చర్యలను ఎంచుకోవడానికి if, elif, else ఉపయోగించండి.',
        'ప్రతి if/elif/else చివర కోలన్ (:) మరియు లోపల ఇండెంటేషన్ ఉంచండి.',
        'నిజ జీవిత IF-THEN నియమాలను కోడ్‌గా మార్చండి.',
      ],
    },
    hi: {
      title: '5. निर्णय (if / elif / else)',
      points: [
        'अलग-अलग कार्य चुनने के लिए if, elif, else उपयोग करें।',
        'अंत में कोलन (:) और अंदर इंडेंटेशन रखें।',
        'IF-THEN नियमों को कोड में बदलें।',
      ],
    },
  },
  'python-loops': {
    te: {
      title: '6. లూప్‌లు (for / while)',
      points: [
        'for i in range(n): మరియు while లూప్‌లతో పనులను పునరావృతం చేయండి.',
        'break లూప్‌ను ఆపుతుంది; continue తదుపరి దశకు వెళుతుంది.',
        'గుణకార పట్టికలు మరియు మొత్తాలను లెక్కించండి.',
      ],
    },
    hi: {
      title: '6. लूप्स (for / while)',
      points: [
        'for i in range(n): और while से कार्यों को दोहराएं।',
        'break लूप रोकता है; continue अगले चरण पर जाता है।',
        'पहाड़े और कुल योग की गणना करें।',
      ],
    },
  },
  'python-lists': {
    te: {
      title: '7. జాబితాలు (Lists)',
      points: [
        'marks = [85, 90, 78] వంటి జాబితాలను సృష్టించండి.',
        'append(), remove(), len(), sum(), sort() ఉపయోగించండి.',
        'లూప్ ద్వారా అతిపెద్ద విలువ మరియు సగటును కనుగొనండి.',
      ],
    },
    hi: {
      title: '7. सूचियाँ (Lists)',
      points: [
        'marks = [85, 90, 78] जैसी सूचियाँ बनाएं।',
        'append(), remove(), len(), sum(), sort() उपयोग करें।',
        'लूप से सबसे बड़ा मान और औसत निकालें।',
      ],
    },
  },
  'python-strings-functions': {
    te: {
      title: '8. స్ట్రింగ్స్ మరియు ఫంక్షన్లు',
      points: [
        'len(), upper(), lower(), slicing మరియు count() ఉపయోగించండి.',
        'def మరియు return తో పునర్వినియోగ ఫంక్షన్లను రాయండి.',
        'ఫంక్షన్లు కోడ్ పునరావృతం కాకుండా కాపాడతాయి.',
      ],
    },
    hi: {
      title: '8. स्ट्रिंग्स और फ़ंक्शन',
      points: [
        'len(), upper(), lower(), slicing और count() उपयोग करें।',
        'def और return से पुन: प्रयोज्य फ़ंक्शन लिखें।',
        'फ़ंक्शन कोड को दोहराने से बचाते हैं।',
      ],
    },
  },
  'python-mini-programs': {
    te: {
      title: '9. మినీ ప్రోగ్రామ్‌లు',
      points: [
        'వేరియబుల్స్, లూప్‌లు మరియు జాబితాలతో Quiz Game తయారు చేయండి.',
        'సగటు మరియు మొత్తాల కోసం Aggregation ఫంక్షన్లను ఉపయోగించండి.',
      ],
    },
    hi: {
      title: '9. मिनी प्रोग्राम',
      points: [
        'वेरिएबल्स, लूप्स और लिस्ट से Quiz Game बनाएं।',
        'औसत और कुल के लिए Aggregation फ़ंक्शन उपयोग करें।',
      ],
    },
  },
};
