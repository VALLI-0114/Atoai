import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Lock,
  Printer,
  Puzzle,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { SmartTrafficSimulator } from '../components/SmartTrafficSimulator';
import {
  OfficeSkillsSimulator,
  PythonBasicsSimulator,
  Unit2InteractiveActivities,
  Unit3InteractiveActivities,
} from '../components/Unit2And3Simulators';
import {
  Unit4InteractiveActivities,
  Unit4Simulator,
  Unit5InteractiveActivities,
  Unit5Simulator,
} from '../components/Unit4And5Simulators';
import {
  UNIT_4_TOPICS,
  UNIT_4_QUIZ,
  UNIT_4_PUZZLE_WORDS,
  UNIT_4_PUZZLE_GRID,
  UNIT_4_WORD_COORDS,
  UNIT_5_TOPICS,
  UNIT_5_QUIZ,
  UNIT_5_PUZZLE_WORDS,
  UNIT_5_PUZZLE_GRID,
  UNIT_5_WORD_COORDS,
  UNIT_4_AND_5_TRANSLATIONS,
} from '../data/unit4And5Data';
import {
  UNIT_2_TOPICS,
  UNIT_2_QUIZ,
  UNIT_2_PUZZLE_WORDS,
  UNIT_2_PUZZLE_GRID,
  UNIT_3_TOPICS,
  UNIT_3_QUIZ,
  UNIT_3_PUZZLE_WORDS,
  UNIT_3_PUZZLE_GRID,
  UNIT_2_AND_3_TRANSLATIONS,
} from '../data/unit2And3Data';
import { SoftCard } from '../components/Common';
import { upsertSupabaseRow } from '../lib/supabaseClient';
import type { UserProfile } from '../types/models';

type BookStep = 'concepts' | 'activity' | 'quiz' | 'puzzle' | 'simulation' | 'certificate';

const UNIT_1_TOPICS = [
  {
    id: 'what-is-ai',
    title: '1. What is AI?',
    image: '/images/topics/what-is-ai.jpg',
    summary:
      'Definition of AI; AI vs automation (fixed steps vs learning); AI around us (maps, voice assistants, video suggestions, spam filters); AI, Machine Learning and Generative AI as circles inside circles.',
    points: [
      'Artificial = made by humans, not natural. Intelligence = ability to learn, understand and solve problems.',
      'Automation follows fixed steps written by a human (e.g. washing machine, fixed-timer traffic light). It does not learn.',
      'AI learns patterns from data and improves with more examples (e.g. Google Maps, voice assistants, YouTube suggestions, spam filters).',
      'Circles inside circles: AI (outer) ⊃ Machine Learning (middle) ⊃ Generative AI (inner).',
    ],
  },
  {
    id: 'domains-and-kinds',
    title: '2. Domains and kinds of AI',
    image: '/images/topics/domains-ai.jpg',
    summary:
      'Three domains: data, computer vision, language (NLP); narrow AI vs general AI; a short history of AI; Input, Process, Output.',
    points: [
      'Data (Statistical Data): works with numbers & records to find patterns and predict (e.g. house prices, bank fraud detection).',
      'Computer Vision (CV): works with pictures & videos so machines can "see" (e.g. face unlock, reading X-rays).',
      'Natural Language Processing (NLP): works with human text & speech (e.g. chatbots, translation, voice assistants).',
      'Narrow AI (today): good at one task (spam filter, chess). General AI (future, not yet real): any human thinking task.',
      'Short History: 1950 Alan Turing Test → 1956 AI named at Dartmouth → 1966 ELIZA → 1997 Deep Blue → 2011 Watson & Siri → 2016 AlphaGo → 2020s Generative AI.',
      'Every system follows Input → Process → Output (e.g. Voice command → Understands words → Plays a song).',
    ],
  },
  {
    id: 'ai-applications',
    title: '3. AI applications',
    image: '/images/topics/ai-apps.jpg',
    summary:
      'Healthcare, agriculture, education, transport, environment, smart homes; benefits and limits of each.',
    points: [
      'Healthcare: reading X-rays & scans early. Limit: can make mistakes; a doctor must decide & protect privacy.',
      'Agriculture: crop-disease detection from leaf photos, weather & smart watering. Limit: needs internet & equipment.',
      'Education: personalised learning & language tools. Limit: students might copy; AI cannot replace a caring teacher.',
      'Transport: navigation, smart traffic lights & self-driving cars. Limit: rare failures in unusual situations.',
      'Environment: flood/cyclone prediction & tracking deforestation. Limit: AI uses a lot of electricity.',
      'Smart Homes: voice-controlled lights & security cameras. Limit: privacy & hacking risks.',
    ],
  },
  {
    id: 'project-cycle',
    title: '4. The AI Project Cycle',
    image: '/images/topics/project-cycle.jpg',
    summary:
      'Six stages: problem scoping, data acquisition, data exploration, modelling, evaluation, deployment; writing a problem statement; Garbage In, Garbage Out.',
    points: [
      '1. Problem Scoping — decide who has the problem, what, where/when, and how AI helps.',
      '2. Data Acquisition — collect reliable photos, numbers, sounds or text.',
      '3. Data Exploration — clean mistakes, remove blurry items, spot patterns.',
      '4. Modelling — train the AI "brain" on labelled examples.',
      '5. Evaluation — test on new unseen data (e.g. 92 right out of 100 = 92% accuracy).',
      '6. Deployment — put the model into real use and keep improving it.',
      'Garbage In, Garbage Out (GIGO): bad or unfair data produces bad AI results.',
    ],
  },
  {
    id: 'genai-prompting',
    title: '5. Generative AI and prompting',
    image: '/images/topics/domains-ai.jpg',
    summary:
      'Text, image, music and code generators and how they differ from normal AI; the prompt recipe (task, context, requirements, format); hallucination and fact-checking; working with AI as a partner (Think, Ask, Check, Improve, Tell).',
    points: [
      'Normal AI sorts/predicts ("Is this email spam?"). Generative AI creates new content: text, images, music, and code.',
      'T-C-R-F Prompt Recipe: Task (what to do) + Context (background) + Requirements (rules/limits) + Format (how to show it).',
      'Hallucination: when AI sounds sure but gives a wrong or made-up answer. Always fact-check with 2 trusted sources!',
      'AI Partner Habit: THINK → ASK → CHECK → IMPROVE → TELL (always say when you used AI).',
    ],
  },
  {
    id: 'ethics-safety',
    title: '6. Ethics and safety',
    image: '/images/topics/ethics-safety.jpg',
    summary:
      'Bias and fairness; privacy and personal data; deepfakes and fake news; copyright and honesty; AI and jobs; human in the loop; a Responsible AI pledge.',
    points: [
      'Bias & Fairness: unfair data makes AI unfair. Use varied data and test on different groups.',
      'Privacy: never share passwords, address, phone number, school details or private photos with AI tools.',
      'Deepfakes & Fake News: fake AI photos/videos/voices. Rule: Stop – Think – Check – Then share.',
      'Copyright & Honesty: never copy-paste AI answers as your own. Give credit and tell your teacher.',
      'Human in the Loop: a human checks and controls important AI decisions (e.g. a doctor confirms a scan).',
      'AI & Jobs: routine tasks change, new jobs appear. Creativity, kindness & critical thinking stay important.',
    ],
  },
];

const TOPIC_TRANSLATIONS: Record<
  string,
  Record<'te' | 'hi', { title: string; summary: string; points: string[] }>
> = {
  'what-is-ai': {
    te: {
      title: '1. AI అంటే ఏమిటి?',
      summary:
        'AI నిర్వచనం; AI vs ఆటోమేషన్ (స్థిర నియమాలు vs నేర్చుకోవడం); మన చుట్టూ AI (మ్యాప్స్, వాయిస్ అసిస్టెంట్స్, వీడియో సూచనలు, స్పామ్ ఫిల్టర్లు); AI ⊃ ML ⊃ Generative AI.',
      points: [
        'Artificial = మనుషులు తయారు చేసినది. Intelligence = నేర్చుకునే, అర్థం చేసుకునే మరియు సమస్యలను పరిష్కరించే శక్తి.',
        'Automation అంటే మనిషి రాసిన స్థిరమైన దశలను మాత్రమే అనుసరించడం (ఉదా: వాషింగ్ మెషిన్). ఇది కొత్తగా నేర్చుకోదు.',
        'AI డేటా నుండి నమూనాలను నేర్చుకుని మెరుగుపడుతుంది (ఉదా: Google Maps, YouTube సూచనలు, స్పామ్ ఫిల్టర్లు).',
        'వృత్తాల్లో వృత్తాలు: AI (బయటి వృత్తం) ⊃ Machine Learning (మధ్య వృత్తం) ⊃ Generative AI (లోపలి వృత్తం).',
      ],
    },
    hi: {
      title: '1. AI क्या है?',
      summary:
        'AI की परिभाषा; AI बनाम ऑटोमेशन (तय कदम बनाम सीखना); हमारे आसपास AI (मैप्स, वॉयस असिस्टेंट, वीडियो सुझाव, स्पैम फ़िल्टर); AI ⊃ ML ⊃ Generative AI।',
      points: [
        'Artificial = मानव निर्मित। Intelligence = सीखने, समझने और समस्याएं हल करने की क्षमता।',
        'Automation केवल तय नियमों का पालन करता है (जैसे वाशिंग मशीन)। यह अपने आप नहीं सीखता।',
        'AI डेटा से पैटर्न सीखता है और बेहतर होता जाता है (जैसे Google Maps, YouTube सुझाव)।',
        'घेरे के अंदर घेरे: AI ⊃ Machine Learning ⊃ Generative AI।',
      ],
    },
  },
  'domains-and-kinds': {
    te: {
      title: '2. AI డొమైన్‌లు మరియు రకాలు',
      summary:
        'మూడు డొమైన్‌లు: డేటా, కంప్యూటర్ విజన్, భాష (NLP); Narrow AI vs General AI; AI సంక్షిప్త చరిత్ర; Input → Process → Output.',
      points: [
        'Data: సంఖ్యలు మరియు రికార్డులతో నమూనాలను కనుగొంటుంది (ఉదా: ఇంటి ధరలు, బ్యాంక్ మోసాల గుర్తింపు).',
        'Computer Vision (CV): చిత్రాలు మరియు వీడియోలను చూసి గుర్తిస్తుంది (ఉదా: ఫేస్ అన్‌లాక్, X-రే స్కాన్).',
        'NLP: మనుషుల భాషను అర్థం చేసుకుంటుంది (ఉదా: చాట్‌బాట్‌లు, అనువాదం, వాయిస్ అసిస్టెంట్స్).',
        'Narrow AI (ప్రస్తుతం): ఒకే పనిలో నిపుణత. General AI (భవిష్యత్తు): మనిషిలా అన్ని పనులు చేయగలగడం.',
      ],
    },
    hi: {
      title: '2. AI के क्षेत्र और प्रकार',
      summary:
        'तीन क्षेत्र: डेटा, कंप्यूटर विज़न, भाषा (NLP); Narrow AI बनाम General AI; AI का संक्षिप्त इतिहास; Input → Process → Output।',
      points: [
        'Data: संख्याओं और रिकॉर्ड से पैटर्न खोजता है (जैसे बैंक धोखाधड़ी की पहचान)।',
        'Computer Vision: तस्वीरों और वीडियो को समझता है (जैसे फेस अनलॉक, X-रे)।',
        'NLP: मानव भाषा को समझता है (जैसे चैटबॉट, अनुवाद, वॉयस असिस्टेंट)।',
        'Narrow AI (आज): एक काम में माहिर। General AI (भविष्य): इंसान की तरह हर काम।',
      ],
    },
  },
  'ai-applications': {
    te: {
      title: '3. AI ఉపయోగాలు',
      summary:
        'ఆరోగ్యం, వ్యవసాయం, విద్య, రవాణా, పర్యావరణం, స్మార్ట్ హోమ్‌లు; ప్రతి రంగంలో లాభాలు మరియు పరిమితులు.',
      points: [
        'ఆరోగ్యం: X-రేలు చదివి వ్యాధులను త్వరగా గుర్తించడం. పరిమితి: డాక్టర్ తుది నిర్ణయం తీసుకోవాలి.',
        'వ్యవసాయం: ఆకుల ఫోటోతో పంట వ్యాధులను గుర్తించడం. పరిమితి: ఇంటర్నెట్ మరియు పరికరాలు అవసరం.',
        'విద్య: విద్యార్థి స్థాయికి తగిన అభ్యాసం. పరిమితి: AI ఉపాధ్యాయుల స్థానాన్ని భర్తీ చేయలేదు.',
        'రవాణా & స్మార్ట్ హోమ్‌లు: నావిగేషన్, స్మార్ట్ లైట్లు. పరిమితి: గోప్యత మరియు భద్రతా నియమాలు అవసరం.',
      ],
    },
    hi: {
      title: '3. AI के उपयोग',
      summary:
        'स्वास्थ्य, कृषि, शिक्षा, परिवहन, पर्यावरण, स्मार्ट होम; प्रत्येक क्षेत्र के लाभ और सीमाएं।',
      points: [
        'स्वास्थ्य: X-रे देखकर बीमारी जल्दी पहचानना। सीमा: अंतिम निर्णय डॉक्टर का होना चाहिए।',
        'कृषि: पत्तियों की फोटो से फसल रोग पहचानना। सीमा: इंटरनेट और उपकरण की आवश्यकता।',
        'शिक्षा: व्यक्तिगत सीखने में मदद। सीमा: AI शिक्षक की जगह नहीं ले सकता।',
        'परिवहन और स्मार्ट होम: नेविगेशन और वॉयस लाइट्स। सीमा: गोपनीयता और सुरक्षा।',
      ],
    },
  },
  'project-cycle': {
    te: {
      title: '4. AI ప్రాజెక్ట్ సైకిల్',
      summary:
        'ఆరు దశలు: Problem Scoping, Data Acquisition, Data Exploration, Modelling, Evaluation, Deployment; Garbage In, Garbage Out.',
      points: [
        '1. Problem Scoping — సమస్య ఏమిటో స్పష్టంగా నిర్ణయించడం.',
        '2. Data Acquisition — అవసరమైన ఫోటోలు, సంఖ్యలు లేదా సమాచారం సేకరించడం.',
        '3. Data Exploration — తప్పులను తొలగించి డేటాను శుభ్రం చేయడం.',
        '4. Modelling & Evaluation — AI మోడల్‌కు శిక్షణ ఇచ్చి కొత్త డేటాతో పరీక్షించడం.',
        '5. Deployment & GIGO — నిజ జీవితంలో ఉపయోగించడం. చెడు డేటా ఇస్తే చెడు ఫలితాలే వస్తాయి.',
      ],
    },
    hi: {
      title: '4. AI प्रोजेक्ट साइकिल',
      summary:
        'छह चरण: Problem Scoping, Data Acquisition, Data Exploration, Modelling, Evaluation, Deployment; Garbage In, Garbage Out।',
      points: [
        '1. Problem Scoping — समस्या को स्पष्ट रूप से समझना।',
        '2. Data Acquisition — सही डेटा (तस्वीरें, नंबर, टेक्स्ट) इकट्ठा करना।',
        '3. Data Exploration — डेटा की सफाई और जांच करना।',
        '4. Modelling & Evaluation — मॉडल को प्रशिक्षित करना और नए डेटा पर जांचना।',
        '5. Deployment & GIGO — उपयोग में लाना। खराब डेटा से खराब परिणाम आते हैं।',
      ],
    },
  },
  'genai-prompting': {
    te: {
      title: '5. Generative AI మరియు ప్రాంప్టింగ్',
      summary:
        'టెక్స్ట్, చిత్రాలు, సంగీతం మరియు కోడ్ సృష్టించే AI; T-C-R-F ప్రాంప్ట్ రెసిపీ; Hallucination & Fact-checking; Think-Ask-Check-Improve-Tell.',
      points: [
        'సాధారణ AI వర్గీకరిస్తుంది; Generative AI కొత్త కథలు, చిత్రాలు, సంగీతం మరియు కోడ్‌ను సృష్టిస్తుంది.',
        'T-C-R-F రెసిపీ: Task (పని) + Context (నేపథ్యం) + Requirements (నియమాలు) + Format (రూపం).',
        'Hallucination: AI నమ్మకంగా తప్పు సమాధానం ఇవ్వడం. ఎల్లప్పుడూ రెండు విశ్వసనీయ వనరులతో సరిచూసుకోండి.',
        'AI భాగస్వామి: THINK → ASK → CHECK → IMPROVE → TELL.',
      ],
    },
    hi: {
      title: '5. जनरेटिव AI और प्रॉम्प्टिंग',
      summary:
        'टेक्स्ट, इमेज, म्यूजिक और कोड जनरेटर; T-C-R-F प्रॉम्प्ट रेसिपी; Hallucination और तथ्य-जांच; Think-Ask-Check-Improve-Tell।',
      points: [
        'सामान्य AI वर्गीकरण करता है; Generative AI नई कहानियां, चित्र, संगीत और कोड बनाता है।',
        'T-C-R-F रेसिपी: Task (कार्य) + Context (संदर्भ) + Requirements (नियम) + Format (प्रारूप)।',
        'Hallucination: जब AI गलत जानकारी को आत्मविश्वास से बताता है। हमेशा तथ्य जांचें।',
        'AI पार्टनर: THINK → ASK → CHECK → IMPROVE → TELL।',
      ],
    },
  },
  'ethics-safety': {
    te: {
      title: '6. నీతి మరియు భద్రత (Ethics & Safety)',
      summary:
        'పక్షపాతం మరియు న్యాయం; గోప్యత; డీప్‌ఫేక్‌లు మరియు నకిలీ వార్తలు; కాపీరైట్ మరియు నిజాయితీ; Human in the loop; బాధ్యతాయుత AI ప్రతిజ్ఞ.',
      points: [
        'Bias & Fairness: అసమాన డేటా AIని పక్షపాతంగా మారుస్తుంది. అందరికీ న్యాయంగా ఉండాలి.',
        'Privacy: పాస్‌వర్డ్‌లు, ఫోన్ నంబర్లు, చిరునామాలు లేదా వ్యక్తిగత ఫోటోలను AIతో పంచుకోకండి.',
        'Deepfakes & Fake News: నకిలీ ఫోటోలు/వీడియోలు. నియమం: Stop – Think – Check – Then share.',
        'Human in the Loop: ముఖ్యమైన AI నిర్ణయాలను మనిషి తప్పనిసరిగా తనిఖీ చేయాలి.',
      ],
    },
    hi: {
      title: '6. नैतिकता और सुरक्षा (Ethics & Safety)',
      summary:
        'पक्षपात और निष्पक्षता; गोपनीयता; डीपफेक और फर्जी खबरें; कॉपीराइट और ईमानदारी; Human in the loop; जिम्मेदार AI प्रतिज्ञा।',
      points: [
        'Bias & Fairness: गलत डेटा से AI पक्षपाती हो सकता है। सभी के साथ समान व्यवहार जरूरी है।',
        'Privacy: पासवर्ड, पता, फोन नंबर या निजी फोटो AI टूल्स में न डालें।',
        'Deepfakes & Fake News: नकली वीडियो या खबरें। नियम: Stop – Think – Check – Then share।',
        'Human in the Loop: महत्वपूर्ण AI निर्णयों की जांच इंसान को करनी चाहिए।',
      ],
    },
  },
};

const SPOT_AI_ITEMS = [
  { id: 'maps', name: 'Google Maps finding fastest route', correctType: 'AI', correctDomain: 'Data' },
  { id: 'timer', name: 'Kitchen timer ringing after 10 minutes', correctType: 'Fixed', correctDomain: 'None' },
  { id: 'face', name: 'Phone Face Unlock', correctType: 'AI', correctDomain: 'Vision' },
  { id: 'door', name: 'Automatic door sensor', correctType: 'Fixed', correctDomain: 'None' },
  { id: 'voice', name: 'Voice assistant answering questions', correctType: 'AI', correctDomain: 'Language' },
  { id: 'spam', name: 'Spam filter in email', correctType: 'AI', correctDomain: 'Language' },
];

const UNIT_1_QUIZ = [
  {
    q: '1. AI that does only one specific task (like a spam filter) is called ______ AI.',
    options: ['General', 'Narrow', 'Super', 'Fixed'],
    answer: 1,
  },
  {
    q: '2. What are the three main domains of AI?',
    options: [
      'Data, Computer Vision, and Language (NLP)',
      'Word, Excel, and PowerPoint',
      'Red, Green, and Blue',
      'Input, Save, and Print',
    ],
    answer: 0,
  },
  {
    q: '3. What is the final (6th) stage of the AI Project Cycle?',
    options: ['Problem Scoping', 'Data Exploration', 'Modelling', 'Deployment'],
    answer: 3,
  },
  {
    q: '4. When an AI gives a confident answer that is wrong or made up, it is called ______.',
    options: ['Automation', 'Hallucination', 'Deployment', 'Prompting'],
    answer: 1,
  },
  {
    q: '5. Which statement is TRUE about AI safety?',
    options: [
      'It is safe to share passwords with AI chatbots.',
      'AI answers never need to be fact-checked.',
      'A human should check AI decisions in important matters.',
      'Automation can learn from data by itself.',
    ],
    answer: 2,
  },
];

const PUZZLE_WORDS = ['DATA', 'NLP', 'GIGO', 'BIAS', 'MODEL', 'PROMPT', 'ETHICS', 'VISION'];
const PUZZLE_GRID = [
  ['P', 'R', 'O', 'M', 'P', 'T', 'X', 'B'],
  ['D', 'A', 'T', 'A', 'Q', 'N', 'L', 'I'],
  ['V', 'I', 'S', 'I', 'O', 'N', 'P', 'A'],
  ['M', 'O', 'D', 'E', 'L', 'R', 'K', 'S'],
  ['G', 'I', 'G', 'O', 'Z', 'T', 'W', 'J'],
  ['E', 'T', 'H', 'I', 'C', 'S', 'Y', 'M'],
];

export function SyllabusBookPage({ profile, unitNumber = 1 }: { profile: UserProfile; unitNumber?: number }) {
  const activeTopics =
    unitNumber === 2
      ? UNIT_2_TOPICS
      : unitNumber === 3
        ? UNIT_3_TOPICS
        : unitNumber === 4
          ? UNIT_4_TOPICS
          : unitNumber === 5
            ? UNIT_5_TOPICS
            : UNIT_1_TOPICS;
  const activeQuiz =
    unitNumber === 2
      ? UNIT_2_QUIZ
      : unitNumber === 3
        ? UNIT_3_QUIZ
        : unitNumber === 4
          ? UNIT_4_QUIZ
          : unitNumber === 5
            ? UNIT_5_QUIZ
            : UNIT_1_QUIZ;
  const activePuzzleWords =
    unitNumber === 2
      ? UNIT_2_PUZZLE_WORDS
      : unitNumber === 3
        ? UNIT_3_PUZZLE_WORDS
        : unitNumber === 4
          ? UNIT_4_PUZZLE_WORDS
          : unitNumber === 5
            ? UNIT_5_PUZZLE_WORDS
            : PUZZLE_WORDS;
  const activePuzzleGrid =
    unitNumber === 2
      ? UNIT_2_PUZZLE_GRID
      : unitNumber === 3
        ? UNIT_3_PUZZLE_GRID
        : unitNumber === 4
          ? UNIT_4_PUZZLE_GRID
          : unitNumber === 5
            ? UNIT_5_PUZZLE_GRID
            : PUZZLE_GRID;
  const unitTitle =
    unitNumber === 2
      ? 'Office Skills — MS Word, Excel & PowerPoint'
      : unitNumber === 3
        ? 'Python Basics — Programming & Logic'
        : unitNumber === 4
          ? 'Machine Learning Basics — Data, Models & Accuracy'
          : unitNumber === 5
            ? 'SQL & Databases — Tables, Queries & AI Data'
            : 'AI Foundations — My AI Journey Book';
  const [step, setStep] = useState<BookStep>('concepts');
  const [readTopics, setReadTopics] = useState<Record<string, boolean>>({});
  const [lang, setLang] = useState<'te' | 'en' | 'hi'>('en');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const ttsSessionRef = React.useRef(0);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stopVoice = () => {
    ttsSessionRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      try {
        audioRef.current.currentTime = 0;
      } catch {
        // ignore
      }
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
      audioRef.current = null;
    }
    setSpeakingId(null);
  };

  const speakText = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === id) {
      stopVoice();
      return;
    }
    window.speechSynthesis.cancel();
    const playViaApiChunks = (tl: string, fullText: string, onApiFail?: () => void) => {
      const session = ++ttsSessionRef.current;
      const chunks: string[] = [];
      let remaining = fullText.trim();
      while (remaining.length > 0) {
        if (remaining.length <= 170) {
          chunks.push(remaining);
          break;
        }
        let cut = remaining.lastIndexOf(' ', 170);
        if (cut < 60) cut = 170;
        chunks.push(remaining.slice(0, cut).trim());
        remaining = remaining.slice(cut).trim();
      }
      setSpeakingId(id);
      let idx = 0;
      const playNext = () => {
        if (ttsSessionRef.current !== session || idx >= chunks.length) {
          if (ttsSessionRef.current === session) {
            audioRef.current = null;
            setSpeakingId(null);
          }
          return;
        }
        const audio = new Audio(`/api/tts?tl=${tl}&q=${encodeURIComponent(chunks[idx])}`);
        audioRef.current = audio;
        audio.onended = () => {
          idx += 1;
          playNext();
        };
        audio.onerror = () => {
          audioRef.current = null;
          if (ttsSessionRef.current === session) {
            if (onApiFail && idx === 0) onApiFail();
            else setSpeakingId(null);
          }
        };
        void audio
          .play()
          .then(() => {
            if (ttsSessionRef.current !== session) {
              audio.pause();
              audio.removeAttribute('src');
              audio.load();
            }
          })
          .catch(() => {
            audioRef.current = null;
            if (ttsSessionRef.current === session) setSpeakingId(null);
          });
      };
      playNext();
    };

    const doSpeak = () => {
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const targetLang = lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
      utter.lang = targetLang;
      const isFemaleVoice = (v: SpeechSynthesisVoice) =>
        /female|woman|girl|heera|neerja|veena|raveena|priya|kavya|aditi|zira|samantha|victoria|karen|susan|hazel|asha|swara|shruti/i.test(
          v.name,
        );
      let chosenVoice: SpeechSynthesisVoice | undefined;
      if (lang === 'en') {
        playViaApiChunks('en-IN', text, () => {
          chosenVoice =
            voices.find((v) => v.lang.toLowerCase() === 'en-in' && isFemaleVoice(v)) ||
            voices.find((v) => v.lang.toLowerCase().startsWith('en') && isFemaleVoice(v)) ||
            voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
            voices.find((v) => v.lang.toLowerCase().startsWith('en'));
          utter.rate = 0.92;
          utter.pitch = 1.08;
          if (chosenVoice) utter.voice = chosenVoice;
          utter.onend = () => setSpeakingId(null);
          utter.onerror = () => setSpeakingId(null);
          window.speechSynthesis.speak(utter);
        });
        return;
      } else if (lang === 'te') {
        chosenVoice =
          voices.find((v) => v.lang.toLowerCase() === 'te-in') ||
          voices.find((v) => v.lang.toLowerCase().startsWith('te'));
        if (!chosenVoice) {
          playViaApiChunks('te', text);
          return;
        }
        utter.rate = 0.85;
      } else {
        chosenVoice =
          voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(lang) && v.lang.toLowerCase().includes('in')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(lang)) ||
          voices.find((v) => v.lang.toLowerCase() === 'en-in' || v.name.toLowerCase().includes('india'));
        utter.rate = 0.95;
      }
      if (chosenVoice) {
        utter.voice = chosenVoice;
      }
      utter.onend = () => setSpeakingId(null);
      utter.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utter);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        doSpeak();
      };
    }
    doSpeak();
  };

  // Activity state (Spot the AI + Plan It, Prompt It, Pledge It)
  const [spotAnswers, setSpotAnswers] = useState<Record<string, string>>({});
  const [selectedProblem, setSelectedProblem] = useState('');
  const [selectedPromptChoice, setSelectedPromptChoice] = useState<'weak' | 'strong' | ''>('');
  const [pledgeName, setPledgeName] = useState(profile.fullName);
  const [pledgeChecked, setPledgeChecked] = useState(false);
  const [activityDone, setActivityDone] = useState(false);
  const [activityMsg, setActivityMsg] = useState('');

  // Quiz state
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Puzzle state
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<string[]>([]);
  // Simulation state
  const [simDone, setSimDone] = useState(false);

  const allConceptsRead = activeTopics.every((t) => readTopics[t.id]);
  const quizPassed = quizScore !== null && quizScore >= 3;
  const puzzleDone = foundWords.length >= 4;
  const certificateUnlocked = allConceptsRead && activityDone && quizPassed && puzzleDone && simDone;

  const progressCount = useMemo(() => {
    let done = 0;
    if (allConceptsRead) done += 1;
    if (activityDone) done += 1;
    if (quizPassed) done += 1;
    if (puzzleDone) done += 1;
    if (simDone) done += 1;
    return done;
  }, [allConceptsRead, activityDone, quizPassed, puzzleDone, simDone]);

  const toggleCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    setSelectedCells((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      const nextSet = new Set(next);

      const wordCoords: Record<string, string[]> =
        unitNumber === 2
          ? {
              RIBBON: ['0-0', '0-1', '0-2', '0-3', '0-4', '0-5'],
              TABLE: ['1-0', '1-1', '1-2', '1-3', '1-4'],
              EXCEL: ['2-0', '2-1', '2-2', '2-3', '2-4'],
              CHART: ['3-0', '3-1', '3-2', '3-3', '3-4'],
              SLIDE: ['4-0', '4-1', '4-2', '4-3', '4-4'],
              CELL: ['5-0', '5-1', '5-2', '5-3'],
              PDF: ['0-7', '1-7', '2-7'],
              SUM: ['1-6', '2-6', '3-6'],
            }
          : unitNumber === 3
            ? {
                PRINT: ['0-0', '0-1', '0-2', '0-3', '0-4'],
                INPUT: ['1-0', '1-1', '1-2', '1-3', '1-4'],
                FLOAT: ['2-0', '2-1', '2-2', '2-3', '2-4'],
                ELIF: ['3-0', '3-1', '3-2', '3-3'],
                ELSE: ['4-0', '4-1', '4-2', '4-3'],
                TYPE: ['5-0', '5-1', '5-2', '5-3'],
                BOOL: ['0-6', '1-6', '2-6', '3-6'],
                CODE: ['0-7', '1-7', '2-7', '3-7'],
              }
            : unitNumber === 4
            ? UNIT_4_WORD_COORDS
            : unitNumber === 5
              ? UNIT_5_WORD_COORDS
              : {
                PROMPT: ['0-0', '0-1', '0-2', '0-3', '0-4', '0-5'],
                DATA: ['1-0', '1-1', '1-2', '1-3'],
                VISION: ['2-0', '2-1', '2-2', '2-3', '2-4', '2-5'],
                MODEL: ['3-0', '3-1', '3-2', '3-3', '3-4'],
                GIGO: ['4-0', '4-1', '4-2', '4-3'],
                ETHICS: ['5-0', '5-1', '5-2', '5-3', '5-4', '5-5'],
                NLP: ['1-5', '1-6', '2-6'],
                BIAS: ['0-7', '1-7', '2-7', '3-7'],
              };

      const newlyFound = Object.entries(wordCoords)
        .filter(([, coords]) => coords.every((coord) => nextSet.has(coord)))
        .map(([w]) => w);

      setFoundWords((old) => Array.from(new Set([...old, ...newlyFound])));
      return next;
    });
  };

  const submitActivity = () => {
    const correctCount = SPOT_AI_ITEMS.filter(
      (item) => spotAnswers[item.id] === item.correctType
    ).length;
    if (correctCount < 4) {
      setActivityMsg(`You got ${correctCount}/6 right in Spot the AI! Try matching at least 4 correctly.`);
      return;
    }
    if (!selectedProblem) {
      setActivityMsg('Please pick a school problem in Part B.');
      return;
    }
    if (selectedPromptChoice !== 'strong') {
      setActivityMsg('In Part B, please choose the Strong T-C-R-F Prompt (it has Task, Context, Requirements, and Format).');
      return;
    }
    if (!pledgeChecked || !pledgeName.trim()) {
      setActivityMsg('Please tick the Responsible AI Pledge checkbox and confirm your name.');
      return;
    }
    setActivityDone(true);
    setActivityMsg(`Great work! Spot the AI score: ${correctCount}/6. Unit 1 Activity completed!`);
  };

  const submitQuiz = () => {
    const score = activeQuiz.reduce(
      (sum, q, i) => (quizChoice[i] === q.answer ? sum + 1 : sum),
      0
    );
    setQuizScore(score);
  };

  const tabs: { id: BookStep; label: string; icon: React.ReactNode; done: boolean }[] = [
    { id: 'concepts', label: '1. Concepts', icon: <BookOpen className="w-4 h-4" />, done: allConceptsRead },
    { id: 'activity', label: '2. Activity', icon: <ClipboardCheck className="w-4 h-4" />, done: activityDone },
    { id: 'quiz', label: '3. Quiz', icon: <HelpCircle className="w-4 h-4" />, done: quizPassed },
    { id: 'puzzle', label: '4. Puzzle', icon: <Puzzle className="w-4 h-4" />, done: puzzleDone },
    { id: 'simulation', label: '5. Simulation', icon: <Sparkles className="w-4 h-4" />, done: simDone },
    {
      id: 'certificate',
      label: '6. Certificate',
      icon: certificateUnlocked ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4" />,
      done: certificateUnlocked,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <SoftCard className="bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-white border border-[#F3CFD9]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#F2B5CA] text-[#BE185D] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Official Syllabus Book · Unit {unitNumber} (4 Hours)
            </span>
            <h1 className="font-kibco-serif text-2xl sm:text-3xl font-black text-[#4A142C]">
              {unitTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[#5B384A]">
              Read all {activeTopics.length} topics → Complete Activity → Pass Quiz → Finish Puzzle → Earn Unit {unitNumber} Certificate!
            </p>
          </div>
          <div className="shrink-0 bg-white border border-[#F2B5CA] rounded-2xl px-4 py-3 text-center">
            <div className="text-xl font-black text-[#C2185B]">{progressCount} / 5</div>
            <div className="text-[11px] font-bold text-[#5B384A]">Steps Done</div>
          </div>
        </div>
      </SoftCard>

      {/* Step Flow Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
        {tabs.map((t) => {
          const active = step === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setStep(t.id)}
              className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl border text-xs font-bold transition ${
                active
                  ? 'bg-[#C2185B] border-[#C2185B] text-white shadow-sm'
                  : t.done
                    ? 'bg-[#FCE7EF] border-[#F2B5CA] text-[#9D174D]'
                    : 'bg-white border-[#F3CFD9] text-[#4A142C] hover:bg-[#FFF0F5]'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
              {t.done && !active && <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />}
            </button>
          );
        })}
      </div>

      {/* STEP 1: UNIT 1 CONCEPTS */}
      {step === 'concepts' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h2 className="font-kibco-serif text-lg font-bold text-[#4A142C]">
              Unit {unitNumber} Topics ({activeTopics.length} Chapters from My AI Journey Book)
            </h2>
            <div className="flex items-center gap-2 flex-wrap">
              {(
                [
                  { id: 'te', label: 'తెలుగు (Indian)' },
                  { id: 'en', label: 'Indian English' },
                  { id: 'hi', label: 'हिन्दी (Indian)' },
                ] as const
              ).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    stopVoice();
                    setLang(l.id);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                    lang === l.id
                      ? 'bg-[#C2185B] border-[#C2185B] text-white'
                      : 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FFF0F5]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  const allDone: Record<string, boolean> = {};
                  activeTopics.forEach((t) => {
                    allDone[t.id] = true;
                  });
                  setReadTopics(allDone);
                }}
                className="px-3.5 py-1.5 rounded-full bg-[#FFF0F5] border border-[#F2B5CA] text-xs font-bold text-[#C2185B] hover:bg-[#FCE7EF]"
              >
                Mark All Read
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {activeTopics.map((topic) => {
              const isRead = Boolean(readTopics[topic.id]);
              const tr =
                lang === 'en'
                  ? null
                  : TOPIC_TRANSLATIONS[topic.id]?.[lang] ||
                    UNIT_2_AND_3_TRANSLATIONS[topic.id]?.[lang] ||
                    UNIT_4_AND_5_TRANSLATIONS[topic.id]?.[lang];
              const displayTitle = tr?.title || topic.title;
              const displaySummary = tr?.summary || topic.summary;
              const displayPoints = tr?.points || topic.points;
              return (
                <SoftCard key={topic.id} className="space-y-3 border-[#F3CFD9]">
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="font-kibco-serif text-base sm:text-lg font-bold text-[#4A142C]">
                          {displayTitle}
                        </h3>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              speakText(
                                topic.id,
                                `${displayTitle}. ${displaySummary}. ${displayPoints.join('. ')}`
                              )
                            }
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border transition ${
                              speakingId === topic.id
                                ? 'bg-[#C2185B] border-[#C2185B] text-white'
                                : 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FFF0F5]'
                            }`}
                          >
                            {speakingId === topic.id ? (
                              <>
                                <Square className="w-3 h-3 fill-current" /> Stop Voice
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" /> Speak
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setReadTopics((prev) => ({ ...prev, [topic.id]: !prev[topic.id] }))
                            }
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border transition ${
                              isRead
                                ? 'bg-[#CCFBF1] border-[#99F6E4] text-[#0D9488]'
                                : 'bg-[#FFF0F5] border-[#F2B5CA] text-[#C2185B] hover:bg-[#FCE7EF]'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> {isRead ? 'Read' : 'Mark as Read'}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#5B384A] bg-[#FFF7F9] border border-[#F5C6D6] rounded-xl p-3">
                        {displaySummary}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#4A142C]">
                        {displayPoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C2185B] shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Small side illustration */}
                    <div className="w-24 sm:w-28 h-20 sm:h-24 rounded-2xl overflow-hidden border border-[#F2B5CA] bg-[#FFF5F8] shrink-0">
                      <img
                        src={topic.image}
                        alt={topic.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </SoftCard>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep('activity')}
              className="px-6 py-3 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shadow-sm transition"
            >
              Next: Unit {unitNumber} Activity →
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: UNIT ACTIVITY */}
      {step === 'activity' && unitNumber !== 1 && (
        <SoftCard className="space-y-5 border-[#F3CFD9]">
          <div className="space-y-1">
            <h2 className="font-kibco-serif text-xl font-bold text-[#4A142C]">
              {unitNumber === 2
                ? 'Unit 2 Activities — Write It in Word & Chart It and Present It'
                : unitNumber === 3
                  ? 'Unit 3 Activities — Hello, Python! & Smart Helper Programs'
                  : unitNumber === 4
                    ? 'Unit 4 Activities — Train Classifier & Evaluate Accuracy'
                    : 'Unit 5 Activities — SQL Query Lab & Database Summarisation'}
            </h2>
            <p className="text-xs text-[#5B384A]">
              Complete the hands-on tasks below, then mark this activity complete to unlock your Quiz &amp; Certificate.
            </p>
          </div>
          {unitNumber === 2 ? (
            <Unit2InteractiveActivities />
          ) : unitNumber === 3 ? (
            <Unit3InteractiveActivities />
          ) : unitNumber === 4 ? (
            <Unit4InteractiveActivities />
          ) : (
            <Unit5InteractiveActivities />
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setActivityDone(true);
                setActivityMsg(`Unit ${unitNumber} Activity completed!`);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#F28B82] hover:bg-[#E15B64] text-white text-xs font-bold shadow-xs"
            >
              {activityDone ? '✓ Activity Completed' : `Complete Unit ${unitNumber} Activity`}
            </button>
            {activityDone && (
              <button
                type="button"
                onClick={() => setStep('quiz')}
                className="px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-xs font-bold"
              >
                Next: Unit {unitNumber} Quiz →
              </button>
            )}
          </div>
        </SoftCard>
      )}
      {step === 'activity' && unitNumber === 1 && (
        <SoftCard className="space-y-6 border-[#F3CFD9]">
          <div className="space-y-1">
            <h2 className="font-kibco-serif text-xl font-bold text-[#4A142C]">
              Unit 1 Activities — Spot the AI! &amp; Plan It, Prompt It, Pledge It
            </h2>
            <p className="text-xs text-[#5B384A]">
              Complete all three parts below on this page to unlock your Quiz &amp; Certificate progress.
            </p>
          </div>

          {/* Part A: Spot the AI */}
          <div className="space-y-3 p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9]">
            <h3 className="text-sm font-extrabold text-[#4A142C]">
              Part A · Activity 1 — Spot the AI! (AI vs Fixed Steps)
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {SPOT_AI_ITEMS.map((item) => {
                const val = spotAnswers[item.id] || '';
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-white border border-[#F5C6D6] flex flex-col gap-2"
                  >
                    <span className="text-xs font-bold text-[#4A142C]">{item.name}</span>
                    <div className="flex gap-2">
                      {(['AI', 'Fixed'] as const).map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() =>
                            setSpotAnswers((prev) => ({ ...prev, [item.id]: choice }))
                          }
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition ${
                            val === choice
                              ? 'bg-[#C2185B] border-[#C2185B] text-white'
                              : 'bg-[#FFF5F8] border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
                          }`}
                        >
                          {choice === 'AI' ? 'AI (Learns)' : 'Fixed Steps'}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part B: Plan It & Prompt It (Easy 2-Step Builder) */}
          <div className="space-y-3 p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9]">
            <h3 className="text-sm font-extrabold text-[#4A142C]">
              Part B · Activity 2 — Plan It &amp; Prompt It (Easy Builder)
            </h3>
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#5B384A]">
                1. Pick a School Problem for your AI Helper:
              </div>
              <div className="grid sm:grid-cols-3 gap-2">
                {[
                  'Students carry heavy bags — AI predicts daily books',
                  'Farmers miss plant diseases — AI checks leaf photos',
                  'Students lose umbrellas — AI reminds on rainy days',
                ].map((prob) => (
                  <button
                    key={prob}
                    type="button"
                    onClick={() => setSelectedProblem(prob)}
                    className={`p-3 rounded-xl text-left text-xs font-bold border transition ${
                      selectedProblem === prob
                        ? 'bg-[#C2185B] border-[#C2185B] text-white'
                        : 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
                    }`}
                  >
                    {prob}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#5B384A]">
                2. Which is the Strong T-C-R-F Prompt (Task + Context + Requirements + Format)?
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedPromptChoice('weak')}
                  className={`p-3 rounded-xl text-left text-xs font-semibold border transition ${
                    selectedPromptChoice === 'weak'
                      ? 'bg-[#FEE2E2] border-[#DC2626] text-[#DC2626]'
                      : 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
                  }`}
                >
                  &ldquo;Tell me about water.&rdquo; (Too short, no details)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPromptChoice('strong')}
                  className={`p-3 rounded-xl text-left text-xs font-semibold border transition ${
                    selectedPromptChoice === 'strong'
                      ? 'bg-[#CCFBF1] border-[#0D9488] text-[#0D9488]'
                      : 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
                  }`}
                >
                  &ldquo;Write a short poem for my science fair about the water cycle in 8 simple lines with a title.&rdquo;
                </button>
              </div>
            </div>
          </div>

          {/* Part C: Responsible AI Pledge */}
          <div className="space-y-3 p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9]">
            <h3 className="text-sm font-extrabold text-[#4A142C]">
              Part C · My Responsible AI Pledge
            </h3>
            <ul className="text-xs text-[#5B384A] space-y-1 list-disc list-inside">
              <li>I will use AI to learn, not to cheat.</li>
              <li>I will check facts before I believe or share them.</li>
              <li>I will protect my personal data and respect others&apos; privacy.</li>
              <li>I will give credit and tell when I used AI.</li>
            </ul>
            <label className="flex items-center gap-2 text-xs font-bold text-[#4A142C] cursor-pointer">
              <input
                type="checkbox"
                checked={pledgeChecked}
                onChange={(e) => setPledgeChecked(e.target.checked)}
                className="w-4 h-4 accent-[#C2185B]"
              />
              I promise to follow the Responsible AI Pledge.
            </label>
            <input
              type="text"
              value={pledgeName}
              onChange={(e) => setPledgeName(e.target.value)}
              placeholder="Your full name"
              className="w-full sm:w-80 px-3 py-2 rounded-xl border border-[#F2B5CA] bg-white text-xs font-semibold text-[#4A142C]"
            />
          </div>

          {activityMsg && (
            <div
              className={`p-3 rounded-xl text-xs font-bold ${
                activityDone
                  ? 'bg-[#CCFBF1] text-[#0D9488]'
                  : 'bg-[#FFF0F5] text-[#C2185B] border border-[#F2B5CA]'
              }`}
            >
              {activityMsg}
            </div>
          )}

          <div className="flex justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={submitActivity}
              className="px-5 py-2.5 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold transition"
            >
              Save &amp; Complete Activity
            </button>
            <button
              type="button"
              onClick={() => setStep('quiz')}
              className="px-5 py-2.5 rounded-xl bg-white border border-[#F2B5CA] text-[#4A142C] text-sm font-bold hover:bg-[#FFF0F5]"
            >
              Next: Unit 1 Quiz →
            </button>
          </div>
        </SoftCard>
      )}

      {/* STEP 3: UNIT 1 QUIZ */}
      {step === 'quiz' && (
        <SoftCard className="space-y-5 border-[#F3CFD9]">
          <div>
            <h2 className="font-kibco-serif text-xl font-bold text-[#4A142C]">
              Unit {unitNumber} Quiz (5 Questions)
            </h2>
            <p className="text-xs text-[#5B384A]">Score at least 3 / 5 to complete the quiz step.</p>
          </div>

          <div className="space-y-4">
            {activeQuiz.map((item, qIdx) => (
              <div key={qIdx} className="p-4 rounded-2xl bg-[#FFF7F9] border border-[#F3CFD9] space-y-2.5">
                <p className="text-sm font-bold text-[#4A142C]">{item.q}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {item.options.map((opt, oIdx) => {
                    const picked = quizChoice[qIdx] === oIdx;
                    const submitted = quizScore !== null;
                    const isCorrectOpt = oIdx === item.answer;
                    let btnClass = 'bg-white border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]';
                    if (submitted) {
                      if (isCorrectOpt) {
                        btnClass = 'bg-[#CCFBF1] border-[#0D9488] text-[#0D9488] font-bold';
                      } else if (picked) {
                        btnClass = 'bg-[#FEE2E2] border-[#DC2626] text-[#DC2626] font-bold';
                      }
                    } else if (picked) {
                      btnClass = 'bg-[#C2185B] border-[#C2185B] text-white';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          setQuizScore(null);
                          setQuizChoice((prev) => ({ ...prev, [qIdx]: oIdx }));
                        }}
                        className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition flex items-center justify-between gap-2 ${btnClass}`}
                      >
                        <span>{opt}</span>
                        {submitted && isCorrectOpt && <span>✓</span>}
                        {submitted && picked && !isCorrectOpt && <span>✗</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {quizScore !== null && (
            <div
              className={`p-3.5 rounded-xl text-sm font-bold ${
                quizPassed ? 'bg-[#CCFBF1] text-[#0D9488]' : 'bg-[#FFF0F5] text-[#C2185B]'
              }`}
            >
              Your Score: {quizScore} / {activeQuiz.length}{' '}
              {quizPassed ? '— Passed! Great job!' : '— Try again to score at least 3 / 5.'}
            </div>
          )}

          <div className="flex justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={submitQuiz}
              className="px-5 py-2.5 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold transition"
            >
              Submit Quiz
            </button>
            <button
              type="button"
              onClick={() => setStep('puzzle')}
              className="px-5 py-2.5 rounded-xl bg-white border border-[#F2B5CA] text-[#4A142C] text-sm font-bold hover:bg-[#FFF0F5]"
            >
              Next: Word-Hunt Puzzle →
            </button>
          </div>
        </SoftCard>
      )}

      {/* STEP 4: UNIT 1 WORD-HUNT PUZZLE */}
      {step === 'puzzle' && (
        <SoftCard className="space-y-5 border-[#F3CFD9]">
          <div>
            <h2 className="font-kibco-serif text-xl font-bold text-[#4A142C]">
              Unit {unitNumber} Word-Hunt Puzzle
            </h2>
            <p className="text-xs text-[#5B384A]">
              Spot each word in the grid below, highlight the letters, and tap the word chip when you find it! Find at least 4 words to complete this step.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div className="grid grid-cols-8 gap-1.5 max-w-sm">
              {activePuzzleGrid.map((row, r) =>
                row.map((letter, c) => {
                  const key = `${r}-${c}`;
                  const active = selectedCells.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleCell(r, c)}
                      className={`aspect-square rounded-lg border text-sm font-black transition ${
                        active
                          ? 'bg-[#C2185B] border-[#C2185B] text-white'
                          : 'bg-[#FFF7F9] border-[#F2B5CA] text-[#4A142C] hover:bg-[#FCE7EF]'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })
              )}
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-[#4A142C]">
                Highlight the letters in the grid to find words ({foundWords.length} / {activePuzzleWords.length}):
              </div>
              <div className="flex flex-wrap gap-2">
                {activePuzzleWords.map((word) => {
                  const found = foundWords.includes(word);
                  return (
                    <span
                      key={word}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold border transition ${
                        found
                          ? 'bg-[#CCFBF1] border-[#99F6E4] text-[#0D9488] line-through'
                          : 'bg-white border-[#F2B5CA] text-[#4A142C]'
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </div>
              {puzzleDone && (
                <div className="p-3 rounded-xl bg-[#CCFBF1] text-[#0D9488] text-xs font-bold">
                  Awesome! You completed the Unit {unitNumber} Word-Hunt Puzzle!
                </div>
              )}
              <button
                type="button"
                onClick={() => setStep('simulation')}
                className="mt-2 px-5 py-2.5 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold transition"
              >
                Next: Smart Traffic AI Simulation →
              </button>
            </div>
          </div>
        </SoftCard>
      )}

      {/* STEP 5: SMART TRAFFIC AI SIMULATION */}
      {step === 'simulation' && (
        <div className="space-y-4">
          {unitNumber === 2 ? (
            <OfficeSkillsSimulator />
          ) : unitNumber === 3 ? (
            <PythonBasicsSimulator />
          ) : unitNumber === 4 ? (
            <Unit4Simulator />
          ) : unitNumber === 5 ? (
            <Unit5Simulator />
          ) : (
            <SmartTrafficSimulator onComplete={() => setSimDone(true)} />
          )}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setSimDone(true);
                setStep('certificate');
              }}
              className="px-6 py-3 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shadow-sm transition"
            >
              Complete Simulation &amp; View Certificate →
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: UNIT 1 COMPLETION CERTIFICATE */}
      {step === 'certificate' && (
        <SoftCard className="space-y-5 border-[#F3CFD9]">
          {!certificateUnlocked ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF0F5] text-[#C2185B] flex items-center justify-center mx-auto border border-[#F2B5CA]">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="font-kibco-serif text-xl font-bold text-[#4A142C]">
                Complete All 4 Steps to Unlock Your Certificate
              </h2>
              <p className="text-xs sm:text-sm text-[#5B384A] max-w-md mx-auto">
                Finish reading the 6 concepts, submit the Unit 1 Activity, pass the Quiz (3/5+), and find at least 4 words in the Puzzle.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${allConceptsRead ? 'bg-[#CCFBF1] text-[#0D9488]' : 'bg-[#FFF0F5] text-[#C2185B]'}`}>
                  Concepts: {allConceptsRead ? 'Done' : 'Pending'}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${activityDone ? 'bg-[#CCFBF1] text-[#0D9488]' : 'bg-[#FFF0F5] text-[#C2185B]'}`}>
                  Activity: {activityDone ? 'Done' : 'Pending'}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${quizPassed ? 'bg-[#CCFBF1] text-[#0D9488]' : 'bg-[#FFF0F5] text-[#C2185B]'}`}>
                  Quiz: {quizPassed ? 'Passed' : 'Pending'}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${puzzleDone ? 'bg-[#CCFBF1] text-[#0D9488]' : 'bg-[#FFF0F5] text-[#C2185B]'}`}>
                  Puzzle: {puzzleDone ? 'Done' : 'Pending'}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="border-4 border-[#C2185B] rounded-3xl p-8 bg-gradient-to-br from-[#FFF7F9] via-white to-[#FCE7EF] text-center space-y-4 shadow-md">
                <div className="flex items-center justify-center gap-4">
                  <img src="/images/jntugv-logo.png" alt="JNTU-GV" className="h-14 w-14 object-contain" />
                  <img src="/images/a2ai-logo.png" alt="A to AI" className="h-12 w-auto object-contain" />
                </div>
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#BE185D]">
                  Jawaharlal Nehru Technological University Gurajada Vizianagaram
                </div>
                <h2 className="font-kibco-serif text-3xl font-black text-[#4A142C]">
                  Certificate of Appreciation
                </h2>
                <p className="text-sm text-[#5B384A]">This is to certify that</p>
                <div className="font-kibco-serif text-2xl sm:text-3xl font-bold text-[#C2185B] underline decoration-[#F2B5CA] underline-offset-8">
                  {profile.fullName}
                </div>
                <p className="text-sm text-[#4A142C]">
                  of <strong>{profile.academicLevel || 'School'}</strong> ·{' '}
                  <strong>{profile.institution || 'KGBV Partner School'}</strong>
                </p>
                <p className="text-sm text-[#5B384A] max-w-xl mx-auto leading-relaxed">
                  has successfully completed <strong>Unit {unitNumber}: {unitTitle.split(' — ')[0]}</strong> from{' '}
                  <em>&ldquo;AI Fundamentals: My AI Journey Book&rdquo;</em> including all 6 topics, hands-on activities, quiz, and puzzle.
                </p>
                <div className="pt-4 flex items-center justify-between text-xs text-[#5B384A] max-w-md mx-auto border-t border-[#F2B5CA]">
                  <span>Date: {new Date().toLocaleDateString()}</span>
                  <span className="font-bold text-[#4A142C]">A to AI · JNTU-GV</span>
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C2185B] hover:bg-[#9D174D] text-white text-sm font-bold shadow-sm transition"
                >
                  <Printer className="w-4 h-4" /> Print / Download Certificate
                </button>
              </div>
            </div>
          )}
        </SoftCard>
      )}
    </div>
  );
}
