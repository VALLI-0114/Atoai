export const UNIT_2_TOPICS = [
  {
    id: 'word-documents',
    title: '1. MS Word: Documents',
    image: '/images/topics/ms-word-documents.jpg',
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
    image: '/images/topics/ms-word-report.jpg',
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
    image: '/images/topics/ms-excel-worksheets.jpg',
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
    image: '/images/topics/ms-excel-formulas.jpg',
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
    image: '/images/topics/ms-ppt-slides.jpg',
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
    image: '/images/topics/ms-ppt-presenting.jpg',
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
    opts: ['Find and Replace', 'Print Preview', 'Bullets', 'Font Colour'],
    ans: 1,
  },
  {
    q: '2. In MS Excel, what symbol must every formula start with?',
    opts: ['#', '@', '=', '$'],
    ans: 2,
  },
  {
    q: '3. Which Excel function calculates the average of a range of cells?',
    opts: ['=SUM()', '=COUNT()', '=AVERAGE()', '=MAX()'],
    ans: 2,
  },
  {
    q: '4. What is the keyboard shortcut to start Slide Show View in MS PowerPoint?',
    opts: ['F1', 'F5', 'Ctrl+S', 'Esc'],
    ans: 1,
  },
  {
    q: '5. What is a good PowerPoint slide design rule?',
    opts: [
      'Put 20 lines of text on every slide',
      'One idea per slide with at most 6 lines',
      'Use yellow text on a white background',
      'Never use charts or pictures',
    ],
    ans: 1,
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
    image: '/images/topics/python-getting-started.jpg',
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
    image: '/images/topics/python-variables.jpg',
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
    image: '/images/topics/python-operators.jpg',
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
    image: '/images/topics/python-io.jpg',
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
    image: '/images/topics/python-loops.jpg',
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
    image: '/images/topics/python-lists.jpg',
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
    image: '/images/topics/python-strings.jpg',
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
    image: '/images/topics/python-mini.jpg',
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
    opts: ['input()', 'print()', 'type()', 'int()'],
    ans: 1,
  },
  {
    q: '2. What data type does input() ALWAYS return?',
    opts: ['int', 'float', 'str (text)', 'bool'],
    ans: 2,
  },
  {
    q: '3. Which symbol is used to write a comment in Python?',
    opts: ['//', '/*', '#', '--'],
    ans: 2,
  },
  {
    q: '4. Which keyword checks a second condition if the first "if" is False?',
    opts: ['else if', 'elif', 'then', 'when'],
    ans: 1,
  },
  {
    q: '5. What is 10 % 3 in Python?',
    opts: ['3', '1', '3.33', '0'],
    ans: 1,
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
