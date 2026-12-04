export type IndianLanguageCode = 'te-IN' | 'en-IN' | 'hi-IN';

export interface TopicQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicPuzzlePair {
  clue: string;
  match: string;
}

export interface TopicExperience {
  topicKey: string;
  unitNumber: number;
  title: string;
  simType:
    | 'ai-vs-calc'
    | 'domains'
    | 'ai-apps'
    | 'project-cycle'
    | 'prompt-recipe'
    | 'ethics'
    | 'word-doc'
    | 'excel-formulas'
    | 'ppt-slides'
    | 'python-vars'
    | 'python-if'
    | 'python-loops'
    | 'ml-features'
    | 'ml-kinds'
    | 'ml-eval'
    | 'sql-table'
    | 'sql-where'
    | 'sql-groupby';
  explanation: Record<IndianLanguageCode, string>;
  puzzleTitle: string;
  puzzlePrompt: string;
  puzzlePairs: TopicPuzzlePair[];
  quizQuestions: TopicQuizQuestion[];
}

export const TOPIC_EXPERIENCES: TopicExperience[] = [
  // ===================== UNIT 1 =====================
  {
    topicKey: 'What is AI?',
    unitNumber: 1,
    title: 'What is AI?',
    simType: 'ai-vs-calc',
    explanation: {
      'te-IN': `AI (ఆర్టిఫిషియల్ ఇంటెలిజెన్స్) అంటే ఏమిటి?
AI అంటే ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ (కృత్రిమ మేధస్సు). ఇది కంప్యూటర్లు మరియు యంత్రాలు ఉదాహరణల నుండి నేర్చుకుని, సమాచారాన్ని అర్థం చేసుకుని, నమూనాలను గుర్తించి, సాధారణంగా మానవ తెలివితేటలు అవసరమైన పనులను చేయడానికి నిర్ణయాలు తీసుకునే టెక్నాలజీ. సరళంగా చెప్పాలంటే, AI కంప్యూటర్లను సమాచారం నుండి నేర్చుకుని సమస్యలను పరిష్కరించడంలో మనకు సహాయపడేంత తెలివైనవిగా చేస్తుంది.

ఉదాహరణ: కంప్యూటర్‌కు పిల్లులు మరియు కుక్కలను గుర్తించడం నేర్పించడం

కంప్యూటర్‌కు 100 పిల్లులు మరియు కుక్కల ఫోటోలను చూపిస్తున్నామని ఊహించుకోండి. ముందుగా, మనం పిల్లులు మరియు కుక్కల వివిధ ఫోటోలను చూపించి కంప్యూటర్‌కు నేర్పిస్తాము. అది వాటి ఆకారాలు, చెవులు, ముఖాలు మరియు ఇతర లక్షణాలను గమనిస్తుంది. ఈ ఫోటోల నుండి నేర్చుకున్న తర్వాత, మనం ఒక కొత్త ఫోటోను చూపించినప్పుడు, అది పిల్లి లేక కుక్క అని గుర్తించగలదు. కంప్యూటర్ ఉదాహరణల నుండి నేర్చుకుని కొత్తదాన్ని గుర్తించడానికి ఆ అభ్యాసాన్ని ఉపయోగించడం వల్ల ఇది ఆర్టిఫిషియల్ ఇంటెలిజెన్స్‌కు ఉదాహరణ.

నిజ జీవిత ఉదాహరణలు: YouTube మీకు నచ్చే వీడియోలను సూచించినప్పుడు, Google Maps ఉత్తమ దారిని కనుగొన్నప్పుడు, లేదా Google Assistant మీ ప్రశ్నలకు సమాధానం ఇచ్చినప్పుడు, తెర వెనుక AI పనిచేస్తూ ఉంటుంది.

గుర్తుంచుకోండి: AI అంటే ఉదాహరణల నుండి నేర్చుకుని పనులను తెలివిగా చేసేలా కంప్యూటర్‌కు నేర్పించడం లాంటిది!`,
      'en-IN': `What is Artificial Intelligence (AI)?
AI stands for Artificial Intelligence. It is a technology that enables computers and machines to learn from examples, understand information, recognise patterns, and make decisions to perform tasks that usually require human intelligence. In simple words, AI makes computers smart enough to learn from information and help us solve problems.

Example: Teaching a Computer to Recognise Cats and Dogs

Imagine showing a computer 100 pictures of cats and dogs. First, we teach the computer by showing it different pictures of cats and dogs. It observes their shapes, ears, faces, and other features. After learning from these pictures, when we show it a new picture, it can identify whether it is a cat or a dog. This is an example of Artificial Intelligence because the computer learns from examples and uses that learning to identify something new.

Real-life examples: When YouTube suggests videos you may like, Google Maps finds the best route, or Google Assistant answers your questions, AI is working behind the scenes.

Remember: AI is like teaching a computer to learn from examples and perform tasks intelligently!`,
      'hi-IN': `आर्टिफिशियल इंटेलिजेंस (AI) क्या है?
AI का पूरा नाम Artificial Intelligence है। यह एक ऐसी तकनीक है जो कंप्यूटर और मशीनों को उदाहरणों से सीखने, जानकारी समझने, पैटर्न पहचानने और इंसान जैसी समझदारी से निर्णय लेकर काम करने में सक्षम बनाती है। सरल शब्दों में, AI कंप्यूटर को जानकारी से सीखने और हमारी समस्याएँ हल करने लायक स्मार्ट बनाता है।

उदाहरण: कंप्यूटर को बिल्ली और कुत्ते पहचानना सिखाना

कल्पना कीजिए कि हम कंप्यूटर को बिल्लियों और कुत्तों की 100 तस्वीरें दिखाते हैं। पहले हम अलग-अलग तस्वीरें दिखाकर कंप्यूटर को सिखाते हैं। वह उनके आकार, कान, चेहरे और अन्य विशेषताएँ ध्यान से देखता है। इन तस्वीरों से सीखने के बाद, जब हम एक नई तस्वीर दिखाते हैं, तो वह पहचान लेता है कि वह बिल्ली है या कुत्ता। यह AI का उदाहरण है क्योंकि कंप्यूटर उदाहरणों से सीखकर नई चीज़ पहचानता है।

वास्तविक जीवन के उदाहरण: जब YouTube आपको पसंद आने वाले वीडियो सुझाता है, Google Maps सबसे अच्छा रास्ता ढूँढता है, या Google Assistant आपके सवालों का जवाब देता है, तो पर्दे के पीछे AI काम कर रहा होता है।

याद रखें: AI कंप्यूटर को उदाहरणों से सीखकर समझदारी से काम करना सिखाने जैसा है!`,
    },
    puzzleTitle: 'Match What AI Learns',
    puzzlePrompt: 'Match each clue to the Cats & Dogs + Real-life AI example:',
    puzzlePairs: [
      { clue: '100 pictures of cats & dogs', match: 'Training Examples shown to AI' },
      { clue: 'Shapes, ears & faces noticed', match: 'Patterns AI learns' },
      { clue: 'Brand-new puppy photo test', match: 'AI identifies new picture cleanly' },
      { clue: 'YouTube, Maps & Google Assistant', match: 'AI working behind the scenes' },
    ],
    quizQuestions: [
      {
        question: '1. What does AI stand for?',
        options: [
          'Artificial Intelligence',
          'Automated Internet',
          'Audio Interface',
          'Animal Index',
        ],
        correctIndex: 0,
        explanation: 'AI stands for Artificial Intelligence.',
      },
      {
        question: '2. In the Cats & Dogs example, how does the computer learn to tell them apart?',
        options: [
          'By observing shapes, ears, and faces across 100 example pictures',
          'By guessing randomly without seeing any pictures',
          'By deleting files',
          'Only by multiplying numbers',
        ],
        correctIndex: 0,
        explanation: 'AI learns patterns like ear shapes and faces from many examples.',
      },
      {
        question: '3. After learning from 100 pictures, what can the AI do with a NEW picture?',
        options: [
          'Identify whether the new picture is a cat or a dog',
          'Nothing until programmed again',
          'Erase the camera',
          'Print blank pages',
        ],
        correctIndex: 0,
        explanation: 'AI applies learned patterns to identify brand-new examples.',
      },
      {
        question: '4. Which everyday tools use AI behind the scenes?',
        options: [
          'YouTube suggestions, Google Maps, and Google Assistant',
          'A wooden pencil',
          'A rubber eraser',
          'A steel ruler',
        ],
        correctIndex: 0,
        explanation: 'YouTube, Google Maps, and Google Assistant rely on AI daily.',
      },
      {
        question: '5. In simple words, AI is best described as:',
        options: [
          'Teaching a computer to learn from examples and perform tasks intelligently',
          'Connecting two copper wires',
          'Changing wall paint colours',
          'Typing faster on paper',
        ],
        correctIndex: 0,
        explanation: 'AI teaches computers to learn from examples and solve problems intelligently.',
      },
    ],
  },
  {
    topicKey: 'Domains and kinds of AI',
    unitNumber: 1,
    title: 'Domains and kinds of AI',
    simType: 'domains',
    explanation: {
      'te-IN': `AI రంగాలు మరియు రకాలు (Domains and Kinds of AI)

1. ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ రంగాలు (Domains of AI)
AI కి వేర్వేరు రంగాలు ఉన్నాయి, అంటే డేటా నుండి నేర్చుకోవడం, భాషను అర్థం చేసుకోవడం, చిత్రాలను గుర్తించడం లేదా కొత్త కంటెంట్ సృష్టించడం వంటి స్మార్ట్ పనులు చేయడానికి AI ఉపయోగపడే వేర్వేరు విభాగాలు.

1.1 మెషిన్ లెర్నింగ్ (ML): ప్రతి పనికి ప్రత్యేక సూచనలు ఇవ్వకుండానే ఉదాహరణలు మరియు డేటా నుండి కంప్యూటర్లు నేర్చుకుని అంచనాలు వేయడానికి సహాయపడుతుంది. ఉదాహరణకు YouTube మనం చూసే వీడియోల ఆధారంగా కొత్త వీడియోలను సూచిస్తుంది.

1.2 నాచురల్ లాంగ్వేజ్ ప్రాసెసింగ్ (NLP): ఇంగ్లీష్, తెలుగు, హిందీ వంటి మానవ భాషలను కంప్యూటర్లు అర్థం చేసుకుని స్పందించడానికి సహాయపడుతుంది. ఉదాహరణకు Google Translate మరియు వాయిస్ అసిస్టెంట్లు.

1.3 కంప్యూటర్ విజన్ (Computer Vision): ఫోటోలు మరియు వీడియోలలోని వస్తువులు, జంతువులు, ముఖాలను గుర్తించడానికి ఉపయోగపడుతుంది. ఉదాహరణకు ఫోన్ Face Unlock.

1.4 రోబోటిక్స్ (Robotics): AI ను రోబోలతో కలిపి పనులు చేయించడం. ఉదాహరణకు అడ్డంకులను తప్పించుకుంటూ ఇల్లు శుభ్రం చేసే రోబోటిక్ వాక్యూమ్ క్లీనర్.

1.5 ఎక్స్‌పర్ట్ సిస్టమ్స్ (Expert Systems): నిల్వ చేసిన జ్ఞానం మరియు నియమాల ఆధారంగా వైద్యులు వ్యాధి లక్షణాలను విశ్లేషించడంలో సహాయపడే AI నిపుణుల ప్రోగ్రామ్‌లు.

1.6 జనరేటివ్ AI (Generative AI): మనం ఇచ్చే ప్రాంప్ట్ ఆధారంగా కొత్త కథలు, కవితలు, చిత్రాలు మరియు సంగీతాన్ని సృష్టిస్తుంది (ఉదా: ChatGPT).

2. AI రకాలు (Kinds of AI)
2.1 నారో AI (Narrow / Weak AI): ఒక నిర్దిష్ట పనిని మాత్రమే అద్భుతంగా చేయడానికి రూపొందించబడింది. నేడు మనం వాడే Google Assistant, Face Recognition అన్నీ ఈ రకమే.

2.2 జనరల్ AI (General / Strong AI): మనిషి లాగా పాఠాలు చెప్పడం, వంట చేయడం, లెక్కలు చేయడం అన్నీ నేర్చుకోగల ఊహాత్మక AI — ఇది ఇంకా సాధ్యం కాలేదు.

2.3 సూపర్ AI (Super AI): జ్ఞానం మరియు సృజనాత్మకతలో మనిషిని మించిపోయే భవిష్యత్ సైద్ధాంతిక AI — ఇది ప్రస్తుతం ఉనికిలో లేదు.`,
      'en-IN': `Domains and Kinds of Artificial Intelligence (AI)

1. Domains of Artificial Intelligence
AI has different domains, which means different areas where Artificial Intelligence is used to make computers and machines perform smart tasks. Each domain focuses on a particular ability, such as learning from data, understanding languages, recognising pictures, or creating new content.

1.1 Machine Learning (ML)
Machine Learning is a domain of AI that helps computers learn from examples and information (data) without giving them instructions for every single task. Computers identify patterns in the data and use what they have learned to make predictions or decisions. For example, when YouTube recommends videos based on the videos we watch, it uses Machine Learning to understand our interests and suggest similar videos.

1.2 Natural Language Processing (NLP)
Natural Language Processing is a domain of AI that helps computers understand, read, and respond to human languages such as English, Telugu, and Hindi. It allows people to communicate with computers using their own language instead of only typing computer commands. For example, Google Translate uses NLP to translate sentences from one language into another, and voice assistants use it to understand our questions.

1.3 Computer Vision
Computer Vision is a domain of AI that helps computers understand and recognise information from pictures and videos. It allows machines to identify objects, animals, faces, and other things by analysing images. For example, when we unlock our smartphones using face recognition, the phone uses Computer Vision to identify our face.

1.4 Robotics
Robotics is an area that combines AI with robots and machines to help them perform different tasks. AI-powered robots can recognise objects, move around, follow instructions, and sometimes make decisions based on their surroundings. For example, a robotic vacuum cleaner can move around a room and clean the floor while avoiding obstacles.

1.5 Expert Systems
Expert Systems are AI programs that use stored knowledge and rules to provide suggestions or solve problems in a particular field. They work like computer-based assistants that provide expert-like advice using the information available to them. For example, a medical expert system can help doctors analyse symptoms and suggest possible diseases.

1.6 Generative AI
Generative AI is a type of AI that can create new content based on the instructions or prompts given by users. It can generate stories, poems, pictures, music, and other creative content. For example, ChatGPT can write a story when we provide a topic, and AI image generators can create pictures from written descriptions.

2. Kinds of Artificial Intelligence
Artificial Intelligence is also classified into three kinds based on its intelligence and capabilities. These kinds explain how much an AI system can understand, learn, and perform different tasks.

2.1 Narrow AI (Weak AI)
Narrow AI is designed to perform one specific task or a limited set of tasks. It can perform its assigned work very well, but it cannot think or work like a human in every situation. Most AI applications that we use today belong to this category. For example, Google Assistant answers questions, face recognition identifies people, and YouTube recommends videos.

2.2 General AI (Strong AI)
General AI refers to a hypothetical type of Artificial Intelligence that would be able to understand, learn, and perform different tasks just like a human being. It could learn new things, solve problems, and apply its knowledge to different situations without being limited to one particular task. For example, imagine a robot that could teach students, cook food, solve mathematics problems, and learn new skills just like a human. General AI has not yet been achieved.

2.3 Super AI (Artificial Superintelligence)
Super AI is a theoretical type of Artificial Intelligence that would be more intelligent than humans in almost every field, including learning, creativity, problem-solving, and decision-making. It is an idea about a future AI system that could perform tasks beyond human abilities. For example, imagine a machine that could discover new scientific solutions and solve extremely difficult problems faster and better than humans. Super AI does not exist today.`,
      'hi-IN': `AI के क्षेत्र और प्रकार (Domains and Kinds of AI)

1. AI के मुख्य क्षेत्र (Domains)
1.1 Machine Learning (ML): डेटा और उदाहरणों से पैटर्न सीखकर अनुमान लगाना (जैसे YouTube वीडियो सुझाव)।
1.2 Natural Language Processing (NLP): अंग्रेज़ी, तेलुगु और हिंदी जैसी मानवीय भाषाएँ समझना (जैसे Google Translate)।
1.3 Computer Vision: तस्वीरों और वीडियो से चेहरे व वस्तुएँ पहचानना (जैसे Face Unlock)।
1.4 Robotics: AI और मशीनों को मिलाकर रोबोट बनाना (जैसे बाधाओं से बचता रोबोट वैक्यूम क्लीनर)।
1.5 Expert Systems: संचित नियमों और ज्ञान से विशेषज्ञ सलाह देना (जैसे मेडिकल लक्षण जाँच)।
1.6 Generative AI: प्रॉम्प्ट से नई कहानियाँ, कविताएँ, चित्र और संगीत बनाना (जैसे ChatGPT)।

2. AI के तीन प्रकार (Kinds of AI)
2.1 Narrow AI (Weak AI): किसी एक तय काम को बखूबी करता है — आज के सभी AI इसी श्रेणी में आते हैं।
2.2 General AI (Strong AI): इंसान की तरह हर तरह के काम सीख सकने वाला काल्पनिक AI — अभी तक हासिल नहीं हुआ है।
2.3 Super AI: हर क्षेत्र में इंसान से अधिक बुद्धिमान सैद्धांतिक AI — यह अभी अस्तित्व में नहीं है।`,
    },
    puzzleTitle: 'Match Domains & Kinds of AI',
    puzzlePrompt: 'Match each domain or kind of AI to its real example:',
    puzzlePairs: [
      { clue: 'Computer Vision', match: 'Smartphone face unlock recognition' },
      { clue: 'NLP (Language)', match: 'Google Translate & Telugu voice reply' },
      { clue: 'Robotics & Expert Systems', match: 'Obstacle-avoiding robot / Medical advisor' },
      { clue: 'Narrow AI vs General AI', match: 'One-task AI today vs future human-like AI' },
    ],
    quizQuestions: [
      {
        question: '1. Which AI domain enables Google Translate to convert English into Telugu or Hindi?',
        options: ['Natural Language Processing (NLP)', 'Robotics', 'Expert Systems', 'Arithmetic Unit'],
        correctIndex: 0,
        explanation: 'NLP allows computers to read, understand, and respond in human languages.',
      },
      {
        question: '2. Which domain helps a smartphone unlock when it sees your face?',
        options: ['Computer Vision', 'Expert Systems', 'Audio Mixing', 'Spreadsheets'],
        correctIndex: 0,
        explanation: 'Computer Vision analyses images and video to recognise faces and objects.',
      },
      {
        question: '3. An AI system using stored medical knowledge and rules to help doctors analyse symptoms is an:',
        options: ['Expert System', 'Video suggester', 'Pie chart', 'Word processor'],
        correctIndex: 0,
        explanation: 'Expert Systems apply stored domain knowledge and rules to give expert-like advice.',
      },
      {
        question: '4. Google Assistant, Face Unlock, and YouTube recommendations all belong to which kind of AI today?',
        options: ['Narrow AI (Weak AI)', 'General AI (Strong AI)', 'Super AI', 'Quantum AI'],
        correctIndex: 0,
        explanation: 'Most real-world AI applications used today are Narrow AI designed for focused tasks.',
      },
      {
        question: '5. Which hypothetical future AI would surpass human intelligence across learning and creativity?',
        options: ['Super AI (Artificial Superintelligence)', 'Narrow AI', 'Chatbot AI', 'Calculator'],
        correctIndex: 0,
        explanation: 'Super AI is a theoretical concept more capable than humans across all fields.',
      },
    ],
  },
  {
    topicKey: 'AI applications',
    unitNumber: 1,
    title: 'AI applications',
    simType: 'ai-apps',
    explanation: {
      'te-IN': `ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ అనువర్తనాలు (Applications of AI)

నేడు విద్య, వైద్యం, వ్యవసాయం, రవాణా, బ్యాంకింగ్, వినోదం, కమ్యూనికేషన్, భద్రత, స్మార్ట్ హోమ్స్ మరియు వాతావరణ అంచనాలో AI మన పనిని వేగంగా మరియు సులభంగా చేస్తోంది:

1. విద్య (Education): క్లిష్టమైన పాఠాలను సరళంగా వివరించడం, క్విజ్‌లు తయారు చేయడం (ఉదా: ChatGPT / A2AI).
2. వైద్యం (Healthcare): X-rays మరియు స్కాన్‌లను పరిశీలించి వ్యాధులను గుర్తించడంలో డాక్టర్లకు సహాయం.
3. వ్యవసాయం (Agriculture): మొక్కల ఆకుల ఫోటో చూసి తెగులును గుర్తించడం, నేల తేమ & నీటి పారుదల సలహా.
4. రవాణా (Transportation): Google Maps ద్వారా ఉత్తమ దారి మరియు ట్రాఫిక్ అంచనా.
5. బ్యాంకింగ్ (Banking & Finance): అనుమానాస్పద లావాదేవీలను గుర్తించి ఆన్‌లైన్ మోసాలను ఆపడం.
6. వినోదం (Entertainment): YouTube మరియు సంగీత యాప్‌లలో మన అభిరుచికి తగిన సూచనలు.
7. కమ్యూనికేషన్ (Communication): Google Translate ద్వారా ఇంగ్లీష్ నుండి తెలుగు, హిందీకి అనువాదం.
8. భద్రత (Security & Safety): Face Recognition మరియు కెమెరా నిఘా.
9. స్మార్ట్ హోమ్స్ (Smart Homes): Alexa వంటి వాయిస్ ఆదేశాలతో లైట్లు, ఫ్యాన్లు నియంత్రణ.
10. వాతావరణ అంచనా (Weather Forecasting): భారీ వర్షాలు మరియు తుఫాన్ల గురించి ముందస్తు హెచ్చరికలు.`,
      'en-IN': `Applications of Artificial Intelligence (AI)

Artificial Intelligence is used in many areas of our daily lives to make work easier, faster, and smarter. It helps people solve problems, save time, improve accuracy, and perform tasks that normally require human intelligence. Today, AI is used in education, healthcare, agriculture, transportation, banking, entertainment, and many other fields.

1. AI in Education
AI makes learning easier and more interesting for students. It helps students understand difficult subjects, learn new languages, practise questions, and improve their knowledge. Teachers can also use AI to prepare lessons, create quizzes, and check students' progress. For example, ChatGPT can explain a difficult mathematics problem in simple words.

2. AI in Healthcare
AI helps doctors and healthcare workers identify health problems and provide better medical services. It can analyse medical images, such as X-rays and scans, and help doctors find signs of diseases. AI can also help hospitals organise patient information and monitor health conditions. For example, AI systems can help doctors examine X-ray images to identify possible problems.

3. AI in Agriculture
AI helps farmers grow crops more effectively and improve agricultural production. It can provide information about weather conditions, identify plant diseases, monitor soil conditions, and help farmers decide when to water their crops. For example, an AI-powered system can examine a picture of a plant and help identify whether it has a disease.

4. AI in Transportation
AI helps make transportation safer and more efficient. It is used in navigation applications to find the best routes, predict traffic, and suggest alternative roads. AI is also used in driver-assistance systems and self-driving vehicle technology. For example, Google Maps uses AI-based technologies to help people find routes and understand traffic conditions.

5. AI in Banking and Finance
AI is used in banks to improve security, detect suspicious transactions, and provide customer support. It can identify unusual activities in bank accounts and help prevent online fraud. AI-powered chatbots can also answer customer questions about banking services. For example, when a bank detects an unusual transaction, its security system may use AI to identify it as suspicious.

6. AI in Entertainment
AI makes entertainment more personalised by suggesting movies, songs, videos, and games based on people's interests. It studies viewing and listening patterns to recommend content that users may enjoy. For example, YouTube recommends videos based on our watching history, while music applications suggest songs according to our listening habits.

7. AI in Communication
AI helps people communicate easily with others who speak different languages. It is used in language translation, voice recognition, speech-to-text, and text-to-speech applications. For example, Google Translate uses AI technologies to translate sentences from English into Telugu, Hindi, and other languages.

8. AI in Security and Safety
AI helps improve security by recognising faces, identifying unusual activities, and monitoring cameras. It can analyse video footage and alert people when it detects something unusual. For example, face recognition technology can be used to unlock smartphones and provide an additional layer of security.

9. AI in Smart Homes
AI is used in smart home devices to make household activities easier. It helps control lights, fans, televisions, and other devices using voice commands or automated settings. For example, smart assistants such as Alexa can turn lights on or off when we give them voice instructions.

10. AI in Weather Forecasting
AI helps scientists study weather information and predict possible weather conditions. It can analyse large amounts of data about temperature, rainfall, wind, and storms. For example, AI-based weather systems can help predict heavy rainfall and provide early warnings about severe weather.`,
      'hi-IN': `आर्टिफिशियल इंटेलिजेंस के उपयोग (Applications of AI)

आज AI शिक्षा, स्वास्थ्य, खेती, परिवहन, बैंकिंग, मनोरंजन, संचार, सुरक्षा, स्मार्ट होम और मौसम पूर्वानुमान में हमारा काम आसान, तेज़ और स्मार्ट बना रहा है:

1. शिक्षा: कठिन विषय सरल बनाना व क्विज़ तैयार करना।
2. स्वास्थ्य: एक्स-रे और स्कैन देखकर रोग के संकेत पहचानने में डॉक्टरों की मदद।
3. खेती: पत्तियों की तस्वीर से फसल रोग पहचानना और सिंचाई सलाह।
4. परिवहन: Google Maps से सबसे अच्छा रास्ता और ट्रैफ़िक अनुमान।
5. बैंकिंग: संदिग्ध लेनदेन रोककर ऑनलाइन धोखाधड़ी से सुरक्षा।
6. मनोरंजन: YouTube और म्यूज़िक ऐप में पसंद के अनुसार सुझाव।
7. संचार: Google Translate द्वारा अंग्रेज़ी से हिंदी व तेलुगु अनुवाद।
8. सुरक्षा: Face Recognition और कैमरा निगरानी।
9. स्मार्ट होम: Alexa जैसी आवाज़ कमांड से लाइट और पंखे चलाना।
10. मौसम पूर्वानुमान: भारी बारिश और तूफ़ान की समय पर चेतावनी।`,
    },
    puzzleTitle: '10 AI Applications Matcher',
    puzzlePrompt: 'Match each sector to how AI helps in real life:',
    puzzlePairs: [
      { clue: 'Banking & Finance', match: 'Detects suspicious fraud transactions' },
      { clue: 'Healthcare & Agriculture', match: 'Examines X-rays & diseased plant leaves' },
      { clue: 'Smart Homes & Transport', match: 'Alexa voice lights & Google Maps routes' },
      { clue: 'Communication & Weather', match: 'Google Translate & heavy rainfall alerts' },
    ],
    quizQuestions: [
      {
        question: '1. How does AI help banks keep customer money safe?',
        options: [
          'Detects unusual or suspicious transactions to prevent online fraud',
          'Shares passwords publicly',
          'Turns off ATM screens',
          'Removes account numbers',
        ],
        correctIndex: 0,
        explanation: 'Banking AI monitors transaction patterns to catch fraud quickly.',
      },
      {
        question: '2. Which AI application helps doctors examine X-ray images for disease signs?',
        options: ['AI in Healthcare', 'AI in Entertainment', 'Smart Homes', 'Slide Sorter'],
        correctIndex: 0,
        explanation: 'Healthcare AI assists doctors by analysing X-rays and medical scans.',
      },
      {
        question: '3. Smart home assistants like Alexa control lights and fans mainly using:',
        options: ['Voice instructions & automation', 'Pencil notes', 'Spreadsheets', 'DVD drives'],
        correctIndex: 0,
        explanation: 'Smart home AI responds to voice commands to control household devices.',
      },
      {
        question: '4. How does AI support Weather Forecasting?',
        options: [
          'Analyses temperature, rainfall, wind & storm data to warn early',
          'Paints clouds blue',
          'Stops rain completely',
          'Controls ocean waves directly',
        ],
        correctIndex: 0,
        explanation: 'Weather AI studies huge climate datasets for early rainfall & storm alerts.',
      },
      {
        question: '5. Google Translate bridging English, Telugu, and Hindi speakers is an application in:',
        options: ['Communication', 'Banking', 'Farming tractors', 'Traffic lights'],
        correctIndex: 0,
        explanation: 'Language translation, speech-to-text, and voice recognition power AI communication.',
      },
    ],
  },
  {
    topicKey: 'The AI Project Cycle',
    unitNumber: 1,
    title: 'The AI Project Cycle',
    simType: 'project-cycle',
    explanation: {
      'te-IN': `AI ప్రాజెక్ట్ సైకిల్ (AI Project Cycle)

1. AI Project Cycle అంటే ఏమిటి?
నిజ జీవిత సమస్యను పరిష్కరించడానికి AI ప్రాజెక్ట్‌ను దశలవారీగా నిర్మించే పద్ధతిని AI Project Cycle అంటారు. ఇందులో 5 ముఖ్య దశలు ఉన్నాయి:

2. Problem Scoping – సమస్య ఏమిటి?
మనం పరిష్కరించాలనుకునే సమస్య ఏమిటి, అది ఎవరికి ఎదురవుతోంది అనేది గుర్తించడం.
ఉదాహరణ: రైతులు ఆకుల ఫోటో చూసి మొక్కల వ్యాధులను గుర్తించే AI సిస్టమ్ రూపొందించాలి అనుకోవడం.

3. Data Acquisition – సమాచారం (డేటా) సేకరించడం
కంప్యూటర్‌కు నేర్పించడానికి అవసరమైన ఫోటోలు, వీడియోలు లేదా సంఖ్యలను సేకరించడం.
ఉదాహరణ: ఆరోగ్యకరమైన ఆకులు మరియు వ్యాధి సోకిన ఆకుల అనేక ఫోటోలు సేకరించడం.

4. Data Exploration – డేటాను అర్థం చేసుకోవడం
సేకరించిన సమాచారాన్ని పరిశీలించి, తప్పులు తొలగించి, సరిగ్గా వర్గీకరించడం.
ఉదాహరణ: సేకరించిన ఆకుల ఫోటోలను ఆరోగ్యకరమైనవి మరియు వ్యాధిగ్రస్తమైనవి అనే రెండు గ్రూపులుగా సర్దడం.

5. Modelling – కంప్యూటర్‌కు నేర్పించడం
సర్దిన డేటా ఉదాహరణలను కంప్యూటర్‌కు ఇచ్చి వాటి మధ్య తేడాలను నేర్చుకునేలా చేయడం.

6. Evaluation – ఫలితాలను పరీక్షించడం
కొత్త ఆకుల ఫోటోలను చూపించి AI సిస్టమ్ సరిగ్గా సమాధానం చెబుతుందో లేదో పరీక్షించి, తప్పులు ఉంటే మెరుగుపరచడం.`,
      'en-IN': `AI Project Cycle

1. What is an AI Project Cycle?
The AI Project Cycle is a step-by-step process used to create an AI project and solve a real-life problem. Just like we follow steps to complete a school project, we also follow certain steps to build an AI system. It helps us understand a problem, collect information, teach the computer, and check whether it gives the correct answer.

There are five main stages in the AI Project Cycle:

2. Problem Scoping – What is the Problem?
Problem Scoping is the first step. In this stage, we identify the problem that we want to solve using AI. We think about what the problem is, who is facing it, and how we can solve it.
Example: Imagine that farmers are unable to identify diseases in their plants. We decide to create an AI system that can identify plant diseases by looking at pictures of leaves.
In simple words: First, understand what problem you want to solve.

3. Data Acquisition – Collecting Information
Data Acquisition is the second step. In this stage, we collect the information needed to teach the computer. This information is called data. Data can be in the form of pictures, videos, numbers, or text.
Example: To identify plant diseases, we collect many pictures of healthy leaves and diseased leaves. These pictures help the computer understand how healthy and unhealthy plants look.
In simple words: Collect the information needed for your AI project.

4. Data Exploration – Understanding the Data
Data Exploration is the third step. After collecting the data, we carefully look at it and organise it. We check whether the information is correct, identify similarities and differences, and remove incorrect or unnecessary data.
Example: We arrange the collected leaf pictures into two groups: healthy leaves and diseased leaves. We also check whether the pictures are clear and useful.
In simple words: Look at the collected information, understand it, and organise it properly.

5. Modelling – Teaching the Computer
Modelling is the fourth step. In this stage, we teach the computer using the collected and organised data. The computer studies the examples and learns to recognise patterns. After learning, it can use that knowledge to make predictions.
Example: We show the computer many pictures of healthy and diseased leaves. It learns their differences. Later, when we show it a new leaf picture, it tries to identify whether the leaf is healthy or diseased.
In simple words: Teach the computer using examples so that it can learn.

6. Evaluation – Checking the Results
Evaluation is the fifth and final step. In this stage, we check whether the AI system is working correctly. We give it new information and see whether it provides the right answers. If it makes mistakes, we try to improve it.
Example: We show our AI system pictures of new plant leaves. If it correctly identifies healthy and diseased leaves, it is performing well. If it gives wrong answers, we improve the system by training it with better data.
In simple words: Test the computer to check whether it has learned correctly.`,
      'hi-IN': `AI प्रोजेक्ट साइकिल (AI Project Cycle)

1. AI Project Cycle क्या है?
किसी वास्तविक समस्या को हल करने के लिए AI सिस्टम बनाने की चरण-दर-चरण प्रक्रिया को AI Project Cycle कहते हैं। इसके पांच मुख्य चरण हैं:

2. Problem Scoping: सबसे पहले समझें कि समस्या क्या है और किसे मदद चाहिए (जैसे किसानों के लिए पत्तियों की बीमारी पहचानना)।
3. Data Acquisition: कंप्यूटर को सिखाने के लिए स्वस्थ और बीमार पत्तियों की कई तस्वीरें (डेटा) इकट्ठा करना।
4. Data Exploration: इकट्ठा की गई तस्वीरों को जाँचना, साफ करना और दो समूहों में व्यवस्थित करना।
5. Modelling: व्यवस्थित उदाहरणों से कंप्यूटर को पैटर्न सीखने के लिए प्रशिक्षित करना।
6. Evaluation: नई पत्तियों की तस्वीरों पर सिस्टम की जाँच करना कि वह सही उत्तर देता है या सुधार की ज़रूरत है।`,
    },
    puzzleTitle: '5 Stages of Plant Disease Project',
    puzzlePrompt: 'Match each of the 5 AI Project Cycle stages to the leaf-disease action:',
    puzzlePairs: [
      { clue: 'Stage 1 · Problem Scoping', match: 'Decide to help farmers spot leaf diseases' },
      { clue: 'Stage 2 · Data Acquisition', match: 'Collect healthy & diseased leaf pictures' },
      { clue: 'Stage 3 · Data Exploration', match: 'Organise clear leaf pics into 2 groups' },
      { clue: 'Stage 4 & 5 · Modelling & Eval', match: 'Train AI on leaves & test new leaves' },
    ],
    quizQuestions: [
      {
        question: '1. How many main stages are listed in our AI Project Cycle lesson?',
        options: ['Three', 'Five', 'Twelve', 'Zero'],
        correctIndex: 1,
        explanation: 'The lesson covers 5 main stages: Problem Scoping, Data Acquisition, Data Exploration, Modelling, and Evaluation.',
      },
      {
        question: '2. In the plant disease project, collecting photos of healthy and diseased leaves is:',
        options: ['Data Acquisition', 'Evaluation', 'Problem Scoping', 'Deleting data'],
        correctIndex: 0,
        explanation: 'Collecting needed photos or data is Data Acquisition (Step 2).',
      },
      {
        question: '3. Checking if leaf photos are clear and sorting them into two clean groups is:',
        options: ['Data Exploration', 'Deployment', 'Prompting', 'Coding loops'],
        correctIndex: 0,
        explanation: 'Organising and checking data quality is Data Exploration (Step 3).',
      },
      {
        question: '4. Teaching the computer using organised healthy & diseased leaf examples is called:',
        options: ['Modelling', 'Problem Scoping', 'Printing', 'Sorting only'],
        correctIndex: 0,
        explanation: 'Modelling (Step 4) teaches the computer to recognise patterns.',
      },
      {
        question: '5. Showing NEW leaf pictures to test if the AI gives accurate answers is:',
        options: ['Evaluation', 'Data Acquisition', 'Scoping', 'PowerPoint slides'],
        correctIndex: 0,
        explanation: 'Evaluation (Step 5) verifies accuracy on unseen examples.',
      },
    ],
  },
  {
    topicKey: 'Generative AI and prompting',
    unitNumber: 1,
    title: 'Generative AI and prompting',
    simType: 'prompt-recipe',
    explanation: {
      'te-IN': `జనరేటివ్ AI మరియు ప్రాంప్టింగ్ (Generative AI and Prompting)

1. Generative AI అంటే ఏమిటి?
యూజర్ ఇచ్చే సూచనల ఆధారంగా కొత్త టెక్స్ట్, చిత్రాలు, సంగీతం, వీడియోలు మరియు కథలను సృష్టించే AI ని Generative AI అంటారు.
ఉదాహరణ: "మాట్లాడే ఏనుగు గురించి చిన్న కథ రాయి" అని అడిగితే కొత్త కథ రాసి ఇస్తుంది.
ప్రముఖ టూల్స్: ChatGPT, Google Gemini, DALL·E, Microsoft Copilot.

2. Prompting అంటే ఏమిటి?
మనకు కావలసిన సమాధానం పొందడానికి AI కు ఇచ్చే ప్రశ్న లేదా సూచనను Prompt అంటారు.

3. మంచి ప్రాంప్ట్ ఎలా రాయాలి?
మంచి ప్రాంప్ట్‌లో 4 భాగాలు ఉండాలి:
1. Role: AI ఎవరిలాగా చెప్పాలి (ఉదా: "సైన్స్ టీచర్‌లా వ్యవహరించు").
2. Task: AI ఏమి చేయాలి (ఉదా: "జలచక్రం వివరించు").
3. Details: ఏ సమాచారం కావాలి (ఉదా: "నాలుగు ముఖ్య దశలను చేర్చు").
4. Format: ఏ రూపంలో కావాలి (ఉదా: "సరళమైన భాషలో చిన్న పాయింట్లుగా రాయి").

4. నిజ జీవిత ఉపయోగాలు: విద్య, కళలు (బొమ్మలు), రచన, సంగీతం, వినోదం.

5. ముఖ్య సూచనలు: AI తప్పు సమాచారం ఇవ్వగలదు కాబట్టి తప్పకుండా చెక్ చేయండి, పాస్‌వర్డ్‌లు లేదా ఫోన్ నంబర్లు పంచవద్దు, సొంత ఆలోచనకు ప్రత్యామ్నాయంగా కాకుండా సహాయకుడిగా మాత్రమే వాడండి.`,
      'en-IN': `Generative AI and Prompting

1. What is Generative AI?
Generative AI is a type of Artificial Intelligence that can create new content such as text, images, music, videos, and stories based on the instructions given by a user.

It learns from large amounts of existing data and uses that knowledge to generate new content.

Example: If you ask ChatGPT, "Write a short story about a talking elephant," it can create a new story for you. Similarly, AI tools can generate pictures from text descriptions.

Some examples of Generative AI tools:
- ChatGPT – Generates answers, stories, and explanations.
- Google Gemini – Answers questions and creates content.
- DALL·E – Creates images from text descriptions.
- Microsoft Copilot – Helps with writing and other tasks.

2. What is Prompting?
Prompting means giving instructions or asking questions to an AI tool to get the required response.

The instructions or questions we give to AI are called prompts.

Example:
- Prompt: "Explain the solar system."
- AI response: It explains the Sun, planets, and other objects in the solar system.
If we give clear instructions, AI can provide more useful and accurate responses.

3. How to Write a Good Prompt?
A good prompt should be clear, specific, and easy to understand.

For example:
- Simple prompt: "Tell me about animals."
- Better prompt: "Explain five wild animals and their habitats in simple English for a 5th-grade student."
The second prompt gives AI more information about what we need.

A good prompt can include:
1. Role: Tell AI who it should act as.
   Example: "Act as a science teacher."
2. Task: Explain what you want AI to do.
   Example: "Explain the water cycle."
3. Details: Mention the information you need.
   Example: "Include the four main stages."
4. Format: Tell AI how to present the answer.
   Example: "Use simple language and short points."

4. Real-Life Applications of Generative AI
- Education: Helps students understand difficult topics and prepare notes.
- Art: Creates drawings and pictures from text descriptions.
- Writing: Helps write stories, poems, and letters.
- Music: Generates new music and songs.
- Entertainment: Helps create videos, animations, and games.

5. Important Things to Remember While Using Generative AI
- AI can sometimes give incorrect information, so always verify important answers.
- Never share personal information such as passwords, phone numbers, or home addresses.
- Do not copy AI-generated answers without understanding them.
- Use AI as a learning assistant, not as a replacement for your own thinking and creativity.

Remember: Generative AI creates content, and prompting is the way we tell AI what content we want.`,
      'hi-IN': `जेनरेटिव AI और प्रॉम्प्टिंग (Generative AI & Prompting)

1. Generative AI: उपयोगकर्ता के निर्देशों पर नया टेक्स्ट, चित्र, संगीत और कहानियाँ बनाने वाला AI (जैसे ChatGPT, Google Gemini, DALL·E, Microsoft Copilot)।

2. Prompting: AI से सही उत्तर पाने के लिए दिए जाने वाले स्पष्ट प्रश्न या निर्देश को Prompt कहते हैं।

3. अच्छा Prompt कैसे लिखें? इसमें 4 भाग शामिल करें:
1. Role ("विज्ञान शिक्षक की तरह समझाइए")
2. Task ("जल चक्र समझाइए")
3. Details ("चार मुख्य चरण शामिल करें")
4. Format ("सरल भाषा और छोटे बिंदु में लिखें")

4. सावधानियाँ: महत्वपूर्ण उत्तर हमेशा सत्यापित करें, पासवर्ड या फोन नंबर साझा न करें, और बिना समझे नकल न करें।`,
    },
    puzzleTitle: 'Good Prompt & GenAI Tools Match',
    puzzlePrompt: 'Match each GenAI tool or prompt part to its purpose:',
    puzzlePairs: [
      { clue: 'Role ("Act as a science teacher")', match: 'Tells AI who to act as' },
      { clue: 'Task & Details ("Water cycle, 4 stages")', match: 'Says what to explain & include' },
      { clue: 'Format ("Short simple bullet points")', match: 'Sets how answer looks' },
      { clue: 'DALL·E & Gemini / ChatGPT', match: 'Generates pictures & explanations' },
    ],
    quizQuestions: [
      {
        question: '1. Asking AI "Write a short story about a talking elephant" is an example of:',
        options: ['A Prompt for Generative AI', 'An Excel SUM cell', 'Fixing hardware', 'Spam'],
        correctIndex: 0,
        explanation: 'A prompt is the instruction given to a Generative AI tool.',
      },
      {
        question: '2. Which Generative AI tool is specifically highlighted for creating images from text?',
        options: ['DALL·E', 'Notepad', 'Calculator', 'MS Excel'],
        correctIndex: 0,
        explanation: 'DALL·E generates pictures from written descriptions.',
      },
      {
        question: '3. Which 4 parts make a clear, strong prompt?',
        options: [
          'Role, Task, Details, Format',
          'Font, Margin, Paper, Ink',
          'Password, Address, Phone, PIN',
          'Sort, Filter, Print, Exit',
        ],
        correctIndex: 0,
        explanation: 'Role, Task, Details, and Format give AI complete clarity.',
      },
      {
        question: '4. Why is "Explain five wild animals and habitats for a 5th-grade student" better than "Tell me about animals"?',
        options: [
          'It is specific about topic, quantity, level, and clarity',
          'It uses longer file names',
          'It deletes pictures',
          'It avoids context',
        ],
        correctIndex: 0,
        explanation: 'Clear details guide AI to give much more useful answers.',
      },
      {
        question: '5. Which habit is important when using Generative AI for study?',
        options: [
          'Verify important answers & understand rather than copying blindly',
          'Share your home address & passwords',
          'Trust every answer blindly',
          'Never read the answer',
        ],
        correctIndex: 0,
        explanation: 'Use AI as a learning assistant and always double-check facts.',
      },
    ],
  },
  {
    topicKey: 'Ethics and safety',
    unitNumber: 1,
    title: 'Ethics and safety',
    simType: 'ethics',
    explanation: {
      'te-IN': `AI నైతికత మరియు భద్రత (Ethics and Safety in AI)

1. AI Ethics అంటే ఏమిటి?
AI ను న్యాయంగా, నిజాయితీగా, బాధ్యతతో మరియు గౌరవంగా ఉపయోగించడాన్ని AI Ethics అంటారు. ఉదాహరణకు స్కాలర్‌షిప్ ఎంపికలో పక్షపాతం లేకుండా అందరికీ సమాన అవకాశం ఇవ్వాలి.

2. AI Ethics 5 ముఖ్య సూత్రాలు:
1. Fairness (న్యాయం): లింగం, మతం, భాష బట్టి వివక్ష చూపకూడదు.
2. Privacy (గోప్యత): చిరునామా, పాస్‌వర్డ్‌లు, ఫోన్ నంబర్లు AI కి ఇవ్వకూడదు.
3. Transparency (పారదర్శకత): AI ఎప్పుడు మరియు ఎలా ఉపయోగించబడుతోందో స్పష్టంగా తెలియజేయాలి.
4. Accountability (బాధ్యత): AI తప్పులు చేస్తే మనుషులు సరిదిద్ది బాధ్యత తీసుకోవాలి.
5. Honesty (నిజాయితీ): తప్పుడు వార్తలు లేదా నకిలీ చిత్రాలు సృష్టించకూడదు.

3. AI Safety నియమాలు:
వ్యక్తిగత వివరాలు పంచవద్దు, ప్రతీది గుడ్డిగా నమ్మవద్దు, ఇతరులను బాధించవద్దు, నకిలీ ఫోటోలు/వీడియోలు చేయవద్దు, టీచర్ లేదా తల్లిదండ్రుల మార్గదర్శకత్వంలో వాడండి.

4. విద్యార్థుల ఉదాహరణ:
నైతిక ఉపయోగం (Ethical): AI తో అంశం అర్థం చేసుకుని, వాస్తవాలు చెక్ చేసి సొంత మాటల్లో రాయడం. అనైతిక ఉపయోగం: చదవకుండా కాపీ చేసి సబ్మిట్ చేయడం.`,
      'en-IN': `Ethics and Safety in Artificial Intelligence (AI)

1. What is AI Ethics?
AI Ethics means using Artificial Intelligence in a fair, honest, responsible, and respectful way.

It helps us understand what is right and wrong when developing or using AI.

Example: If an AI tool is used to select students for a competition, it should treat every student fairly without favouring anyone.

2. Important Principles of AI Ethics
1. Fairness: AI should treat everyone equally and should not discriminate based on gender, religion, language, or background.
Example: An AI system should give all students an equal chance in a scholarship selection process.

2. Privacy: We should protect our personal information when using AI tools.
Example: Never share your home address, passwords, or phone number with AI tools.

3. Transparency: People should understand when AI is being used and how it makes decisions.
Example: A school should inform students if AI is being used to evaluate their assignments.

4. Accountability: People who develop or use AI must take responsibility for its results and mistakes.
Example: If an AI system gives incorrect information, humans should check and correct it.

5. Honesty: We should not use AI to create or spread false information.
Example: We should not create fake news or misleading pictures using AI.

3. What is AI Safety?
AI Safety means using AI carefully to prevent harm, protect people, and avoid dangerous or unwanted results.

Example: Before trusting an AI-generated answer about health or safety, we should check it with a trusted adult or qualified expert.

4. Safety Rules While Using AI
1. Never share personal details, passwords, or private photos with AI tools.
2. Do not believe everything AI tells you. Always verify important information.
3. Do not use AI to bully, threaten, or hurt others.
4. Do not create or share fake images, videos, or news.
5. Use AI tools with the guidance of teachers or parents.
6. Respect other people's work and do not copy without permission.
7. Report harmful or inappropriate content to a trusted adult.

5. Benefits of Using AI Responsibly
- Makes learning easier and more interesting.
- Helps people solve problems.
- Encourages creativity and new ideas.
- Protects personal information.
- Builds trust in technology.

6. Simple Example for Students
Imagine a student uses Generative AI to prepare a school science project.
- Ethical use: The student uses AI to understand the topic, checks the facts, and writes the project in their own words.
- Unethical use: The student copies the entire AI answer and submits it as their own work without understanding it.
- Safe use: The student avoids sharing personal information and checks the AI-generated facts with a teacher.

Remember: AI is a useful tool, but we must use it safely, honestly, fairly, and responsibly.`,
      'hi-IN': `AI नैतिकता और सुरक्षा (Ethics and Safety in AI)

1. AI Ethics का अर्थ है AI का निष्पक्ष, ईमानदार, ज़िम्मेदार और सम्मानजनक उपयोग करना।

2. 5 मुख्य सिद्धांत:
1. Fairness (निष्पक्षता): हर छात्र को समान अवसर मिले, कोई भेदभाव न हो।
2. Privacy (गोपनीयता): अपना पता, पासवर्ड या फोन नंबर कभी AI से साझा न करें।
3. Transparency (पारदर्शिता): लोगों को पता हो कि AI का उपयोग कहाँ और कैसे हो रहा है।
4. Accountability (जवाबदेही): गलत परिणाम होने पर इंसान जाँच कर सुधारें।
5. Honesty (ईमानदारी): नकली खबरें या भ्रामक चित्र न बनाएँ।

3. छात्रों के लिए उदाहरण:
AI से विषय समझकर तथ्य जाँचें और अपने शब्दों में लिखें (Ethical), बिना समझे पूरी नकल न करें, तथा व्यक्तिगत जानकारी गोपनीय रखें।`,
    },
    puzzleTitle: '5 Principles of AI Ethics Match',
    puzzlePrompt: 'Match each ethical principle to its student or school example:',
    puzzlePairs: [
      { clue: 'Fairness', match: 'Equal chance for all students in scholarships' },
      { clue: 'Privacy', match: 'Never share passwords or home address' },
      { clue: 'Transparency & Accountability', match: 'Inform users & fix AI mistakes responsibly' },
      { clue: 'Honesty & Ethical Project', match: 'Understand facts, verify & write in own words' },
    ],
    quizQuestions: [
      {
        question: '1. Which AI Ethics principle means informing students if AI helps evaluate their assignments?',
        options: ['Transparency', 'Speed boost', 'Dark mode', 'Audio pitch'],
        correctIndex: 0,
        explanation: 'Transparency means people know when and how AI is used.',
      },
      {
        question: '2. Checking and fixing wrong information given by an AI system demonstrates:',
        options: ['Accountability', 'Copy-pasting', 'Deepfaking', 'Deleting tables'],
        correctIndex: 0,
        explanation: 'Accountability means humans take responsibility for AI results and fix mistakes.',
      },
      {
        question: '3. For a school science project, what counts as ETHICAL use of Generative AI?',
        options: [
          'Using AI to understand the topic, verifying facts with a teacher, and writing in your own words',
          'Copying the whole AI answer without reading or understanding it',
          'Posting a classmate’s private photo',
          'Spreading fake news',
        ],
        correctIndex: 0,
        explanation: 'Ethical study uses AI for understanding and writes original verified work.',
      },
      {
        question: '4. Which rule protects Privacy while using AI tools?',
        options: [
          'Never share passwords, phone numbers, or home addresses',
          'Type your bank PIN into every prompt',
          'Share private family photos publicly',
          'Send friends’ IDs online',
        ],
        correctIndex: 0,
        explanation: 'Always keep personal details and passwords private.',
      },
      {
        question: '5. Before trusting an AI answer about health or safety, you should:',
        options: [
          'Check it with a trusted adult or qualified expert',
          'Act on it blindly at once',
          'Ignore teachers forever',
          'Forward it as breaking news',
        ],
        correctIndex: 0,
        explanation: 'Always verify health and safety advice with qualified experts or trusted adults.',
      },
    ],
  },

  // ===================== UNIT 2 =====================
  {
    topicKey: 'MS Word: Documents',
    unitNumber: 2,
    title: 'MS Word: Documents',
    simType: 'word-doc',
    explanation: {
      'te-IN':
        'MS Word లో Ribbon, Tabs మరియు Ruler మనకు టెక్స్ట్ అందంగా తీర్చిదిద్దడానికి సహాయపడతాయి. టైటిల్స్ కోసం Headings, ముఖ్య పాయింట్ల కోసం Bullets/Numbering మరియు ప్రతి పేజీలో నంబర్ల కోసం Header, Footer వాడి చక్కగా సేవ్ చేయవచ్చు.',
      'en-IN':
        'MS Word provides the Ribbon, Tabs, and Ruler so you can style school documents neatly. Set clean fonts and Headings for titles, use Bullets or Numbering for key lists, adjust Margins, and insert Page Numbers inside the Footer.',
      'hi-IN':
        'MS Word में Ribbon, Tabs और Ruler की मदद से रिपोर्ट को साफ़ सुथरा बनाया जाता है। शीर्षक के लिए Headings, सूचियों के लिए Bullets और पेजों पर नंबर दिखाने के लिए Footer का उपयोग करें।',
    },
    puzzleTitle: 'Word Formatting Tools Match',
    puzzlePrompt: 'Match each Word tool to what it formats:',
    puzzlePairs: [
      { clue: 'Heading 1 & Bold', match: 'Clear section titles' },
      { clue: 'Bullets & Numbering', match: 'Step-by-step lists' },
      { clue: 'Header & Footer', match: 'Repeats top title & page numbers' },
      { clue: 'Landscape / Portrait', match: 'Page orientation choice' },
    ],
    quizQuestions: [
      {
        question: '1. Which bar at the top of MS Word holds Home, Insert, and Layout tools?',
        options: ['The Ribbon', 'The Printer tray', 'The BIOS', 'The Modem'],
        correctIndex: 0,
        explanation: 'The Ribbon organizes tools into tabs like Home and Insert.',
      },
      {
        question: '2. Where do automatic page numbers usually appear on every page?',
        options: ['Inside Header or Footer', 'Only the file name', 'Desktop wallpaper', 'Recycle Bin'],
        correctIndex: 0,
        explanation: 'Headers and Footers repeat page numbers cleanly on every page.',
      },
      {
        question: '3. Which feature turns messy paragraphs into an easy-to-scan numbered checklist?',
        options: ['Bullets & Numbering', 'Font Color Red', 'Zoom Out', 'Page Border'],
        correctIndex: 0,
        explanation: 'Bullets and Numbering structure itemized points cleanly.',
      },
      {
        question: '4. Turning a page wider sideways instead of tall is changing its:',
        options: ['Page Orientation (Landscape)', 'Spell Check', 'Font Size', 'Undo'],
        correctIndex: 0,
        explanation: 'Landscape orientation sets page width greater than height.',
      },
      {
        question: '5. Good document naming looks like:',
        options: ['Document1_final_final2', 'AI_Survey_Report_Class9.docx', 'asdfgh.txt', 'Untitled'],
        correctIndex: 1,
        explanation: 'Descriptive file names make files easy to find later.',
      },
    ],
  },
  {
    topicKey: 'MS Word: Building a report',
    unitNumber: 2,
    title: 'MS Word: Building a report',
    simType: 'word-doc',
    explanation: {
      'te-IN':
        'ఒక పేజీ స్కూల్ రిపోర్ట్‌లో టేబుల్స్, చిత్రాలు, Excel నుండి కాపీ చేసిన చార్ట్ మరియు Captions చేర్చాలి. పంపే ముందు Spell Check, Print Preview చూసి PDF ఫార్మాట్‌లో ఎక్స్‌పోర్ట్ చేయడం వల్ల ఏ ఫోన్‌లోనైనా లేఅవుట్ మారకుండా కనిపిస్తుంది.',
      'en-IN':
        'To build a polished one-page survey report in Word, insert structured Tables, clear Pictures with Captions, and paste your Excel chart. Run Spell Check, inspect Print Preview, and Export to PDF so your formatting stays identical on any screen.',
      'hi-IN':
        'एक-पेज की अच्छी रिपोर्ट बनाने के लिए Word में Tables, चित्र, Captions और Excel चार्ट जोड़ें। भेजने से पहले Spell Check और Print Preview देखकर PDF में एक्सपोर्ट करें।',
    },
    puzzleTitle: 'Report Checklist Matcher',
    puzzlePrompt: 'Match each finishing step to its benefit:',
    puzzlePairs: [
      { clue: 'Insert Table', match: 'Shows survey numbers neatly' },
      { clue: 'Spell Check', match: 'Catches typing mistakes early' },
      { clue: 'Print Preview', match: 'Checks layout fit on 1 page' },
      { clue: 'Export to PDF', match: 'Locks layout across all devices' },
    ],
    quizQuestions: [
      {
        question: '1. Why export a finished Word report to PDF before sharing?',
        options: [
          'Fonts & layout stay locked cleanly on every computer and phone',
          'PDF deletes all pictures',
          'PDF converts text to music',
          'It doubles word count automatically',
        ],
        correctIndex: 0,
        explanation: 'PDF preserves exact layout across devices.',
      },
      {
        question: '2. Which Word tool updates one misspelled name across 10 pages in one click?',
        options: ['Find and Replace', 'Page Margins', 'Drop Cap', 'Table Shading'],
        correctIndex: 0,
        explanation: 'Find and Replace corrects repeated words automatically.',
      },
      {
        question: '3. A short label like "Figure 1: Class Fruit Survey" placed under a chart is a:',
        options: ['Caption', 'Margin', 'Watermark', 'File Extension'],
        correctIndex: 0,
        explanation: 'Captions describe figures and tables for readers.',
      },
      {
        question: '4. Which view shows how your pages will look when printed on paper?',
        options: ['Print Preview', 'Clipboard', 'Ruler Hide', 'Save As Prompt'],
        correctIndex: 0,
        explanation: 'Print Preview lets you verify margins and breaks first.',
      },
      {
        question: '5. How can you show Excel survey bars inside your Word report?',
        options: [
          'Copy the Excel chart and Paste it directly into Word',
          'Type dots manually',
          'Rename .xlsx to .docx',
          'Take a photo of the keyboard',
        ],
        correctIndex: 0,
        explanation: 'Word lets you embed or paste Excel charts smoothly.',
      },
    ],
  },
  {
    topicKey: 'MS Excel: Worksheets',
    unitNumber: 2,
    title: 'MS Excel: Worksheets',
    simType: 'excel-formulas',
    explanation: {
      'te-IN':
        'MS Excel ఫైల్‌ను Workbook అంటారు, అందులోని ఒక్కో షీట్‌ను Worksheet అంటారు. అడ్డు వరుసలు Rows (1, 2, 3), నిలువు వరుసలు Columns (A, B, C). ఇవి కలిసే బాక్స్ పేరు Cell Address (ఉదా: B2). అంకెలను Sort మరియు Filter చేసి సులభంగా చూడవచ్చు.',
      'en-IN':
        'An Excel file is a Workbook containing sheets of Rows (1, 2, 3) and Columns (A, B, C). Each intersection box has a Cell Address like B2. Sorting arranges marks highest-to-lowest, while Filtering hides rows you do not want right now.',
      'hi-IN':
        'Excel फ़ाइल को Workbook कहते हैं जिसमें Rows (1, 2, 3) और Columns (A, B, C) होते हैं। हर बॉक्स का पता जैसे B2 Cell Address कहलाता है। डेटा को Sort और Filter करके आसानी से देखा जा सकता है।',
    },
    puzzleTitle: 'Excel Grid Terms Match',
    puzzlePrompt: 'Match each Excel part to its meaning:',
    puzzlePairs: [
      { clue: 'Workbook', match: 'The entire Excel file (.xlsx)' },
      { clue: 'Cell Address B3', match: 'Column B meeting Row 3' },
      { clue: 'Sort Z → A', match: 'Orders marks highest first' },
      { clue: 'Filter', match: 'Shows only matching rows' },
    ],
    quizQuestions: [
      {
        question: '1. What is the address of the box in Column C and Row 4?',
        options: ['4C', 'C4', 'C+4', 'Row4'],
        correctIndex: 1,
        explanation: 'Excel cell addresses always put Column letter before Row number: C4.',
      },
      {
        question: '2. Horizontal lines numbered 1, 2, 3 in Excel are called:',
        options: ['Columns', 'Rows', 'Charts', 'Ribbons'],
        correctIndex: 1,
        explanation: 'Rows run horizontally by number; Columns run vertically by letter.',
      },
      {
        question: '3. Which feature puts student scores in order from highest to lowest?',
        options: ['Sort', 'Spell Check', 'Page Margin', 'Watermark'],
        correctIndex: 0,
        explanation: 'Sorting reorders rows ascending or descending.',
      },
      {
        question: '4. Which Excel file contains one or more worksheets?',
        options: ['Workbook', 'Slide Show', 'Database Key', 'PDF Viewer'],
        correctIndex: 0,
        explanation: 'A Workbook holds all worksheets inside one Excel file.',
      },
      {
        question: '5. To display only Class 9 students in a table temporarily, use:',
        options: ['Filter', 'Font Colour', 'Bold', 'Zoom'],
        correctIndex: 0,
        explanation: 'Filtering hides non-matching rows cleanly without deleting them.',
      },
    ],
  },
  {
    topicKey: 'MS Excel: Formulas and charts',
    unitNumber: 2,
    title: 'MS Excel: Formulas and charts',
    simType: 'excel-formulas',
    explanation: {
      'te-IN':
        'Excel లో ప్రతి ఫార్ములా తప్పకుండా = (సమానం గుర్తు) తో మొదలవుతుంది! =SUM(B2:B4) అన్ని అంకెలను కూడుతుంది, =AVERAGE సగటు ఇస్తుంది, =MIN మరియు =MAX కనిష్ట గరిష్ట విలువలను చూపిస్తాయి. వీటితో Bar, Line, Pie చార్ట్‌లు వేయవచ్చు.',
      'en-IN':
        'Every Excel formula MUST begin with an equals sign (=). Use =SUM(B2:B4) for totals, =AVERAGE for mean scores, =MIN / =MAX for lowest/highest values, =COUNT for number counts, and =IF(B2>=40,"Pass","Retry"). Then turn totals into Bar, Line, or Pie charts!',
      'hi-IN':
        'Excel में हर फॉर्मूला = चिह्न से शुरू होता है! =SUM से जोड़, =AVERAGE से औसत, =MIN/=MAX से सबसे छोटा व बड़ा मान और =IF से पास/फेल जाँच कर सकते हैं। डेटा से Bar, Line और Pie चार्ट भी बनते हैं।',
    },
    puzzleTitle: 'Excel Formula Matcher',
    puzzlePrompt: 'Match each Excel function to what it calculates:',
    puzzlePairs: [
      { clue: '=SUM(B2:B5)', match: 'Adds all marks together' },
      { clue: '=AVERAGE(B2:B5)', match: 'Finds the class mean score' },
      { clue: '=MAX(B2:B5)', match: 'Finds the topper score' },
      { clue: '=IF(B2>=40,"Pass","No")', match: 'Picks Pass or No automatically' },
    ],
    quizQuestions: [
      {
        question: '1. Every formula in MS Excel MUST start with which symbol?',
        options: ['#', '=', '@', '$'],
        correctIndex: 1,
        explanation: 'Typing = tells Excel to compute the formula instead of plain text.',
      },
      {
        question: '2. Which formula calculates the total of cells B2 through B6?',
        options: ['=SUM(B2:B6)', '=TOTAL(B2-B6)', 'ADD B2..B6', '=TEXT(B2:B6)'],
        correctIndex: 0,
        explanation: '=SUM(range) totals every numeric cell in the range.',
      },
      {
        question: '3. Which chart is best for showing percentages/parts of a 100% whole?',
        options: ['Pie Chart', 'Blank Grid', 'Ruler', 'WordArt'],
        correctIndex: 0,
        explanation: 'Pie charts slice one whole circle into category shares.',
      },
      {
        question: '4. What happens to a linked Excel chart when you edit a mark in cell B2?',
        options: [
          'The chart bar updates automatically',
          'The file crashes',
          'Nothing changes ever',
          'It prints automatically',
        ],
        correctIndex: 0,
        explanation: 'Charts stay linked dynamically to worksheet cells.',
      },
      {
        question: '5. Which Excel function checks a pass/fail condition and picks between two texts?',
        options: ['=IF(...)', '=COUNT(...)', '=FONT(...)', '=MIN(...)'],
        correctIndex: 0,
        explanation: 'IF tests a condition and returns true vs false values.',
      },
    ],
  },
  {
    topicKey: 'MS PowerPoint: Slides',
    unitNumber: 2,
    title: 'MS PowerPoint: Slides',
    simType: 'ppt-slides',
    explanation: {
      'te-IN':
        'PowerPoint లో ఒక్కో స్లైడ్‌కు ఒకే స్పష్టమైన ఆలోచన (One idea per slide) ఉండాలి. స్లైడ్ లేఅవుట్, థీమ్ ఎంచుకుని టెక్స్ట్, బొమ్మలు, ఎక్సెల్ చార్ట్‌లు మరియు స్పీకర్ నోట్స్ చేర్చితే ప్రజెంటేషన్ అద్భుతంగా ఉంటుంది.',
      'en-IN':
        'PowerPoint builds visual story decks. Follow the golden rule: One clear idea per slide! Pick a consistent Theme, add pictures or Excel charts cleanly, keep transitions gentle, and tuck extra talking points into Speaker Notes rather than crowding slides.',
      'hi-IN':
        'PowerPoint में हर स्लाइड पर केवल एक मुख्य विचार रखें। अच्छी Theme चुनें, चित्र या चार्ट जोड़ें, और अतिरिक्त बोलने के बिंदु Speaker Notes में लिखें।',
    },
    puzzleTitle: 'Slide Design Rules Match',
    puzzlePrompt: 'Match each slide design habit to why it helps listeners:',
    puzzlePairs: [
      { clue: 'One idea per slide', match: 'Keeps audience focused & calm' },
      { clue: 'Speaker Notes box', match: 'Reminds presenter without crowding slides' },
      { clue: 'Consistent Theme', match: 'Matches colours & fonts smoothly' },
      { clue: 'Simple Transitions', match: 'Smooth move from Slide 1 → Slide 2' },
    ],
    quizQuestions: [
      {
        question: '1. What is the most important rule for every PowerPoint slide?',
        options: [
          'One clear idea per slide',
          'Write full 200-word essays on each slide',
          'Use 10 neon flashing animations per word',
          'Hide the title',
        ],
        correctIndex: 0,
        explanation: 'One clean idea per slide keeps listeners focused.',
      },
      {
        question: '2. Where should the presenter write extra spoken details so slides stay clean?',
        options: ['Speaker Notes', 'Cell A1', 'Title bar', 'Footer page number'],
        correctIndex: 0,
        explanation: 'Speaker Notes show hints to the presenter without cluttering slides.',
      },
      {
        question: '3. Putting a picture or Excel chart on Slide 2 helps the audience:',
        options: [
          'Understand data trends at a glance',
          'Lose interest',
          'Forget the topic',
          'Avoid numbers completely',
        ],
        correctIndex: 0,
        explanation: 'Visual charts communicate numbers far faster than paragraphs.',
      },
      {
        question: '4. Switching from Slide 1 to Slide 2 with a soft fade is called a:',
        options: ['Slide Transition', 'Formula', 'Database Query', 'Syntax Error'],
        correctIndex: 0,
        explanation: 'Transitions control how one slide moves to the next.',
      },
      {
        question: '5. A good PowerPoint Theme provides:',
        options: [
          'Matching colours, fonts, and slide layouts',
          'Automatic math grading',
          'Python loops',
          'Antivirus scanning',
        ],
        correctIndex: 0,
        explanation: 'Themes unify typography and palette cleanly.',
      },
    ],
  },
  {
    topicKey: 'MS PowerPoint: Presenting',
    unitNumber: 2,
    title: 'MS PowerPoint: Presenting',
    simType: 'ppt-slides',
    explanation: {
      'te-IN':
        'ప్రజెంటేషన్ ఇచ్చేటప్పుడు 6 లైన్ల నియమం (స్లైడ్‌కు గరిష్టంగా 6 చిన్న లైన్లు), కంటికి కనిపించే స్పష్టమైన రంగులు పాటించాలి. F5 కీ నొక్కితే Slide Show ఫుల్ స్క్రీన్‌లో మొదలవుతుంది. PPTX మరియు PDF గా సేవ్ చేసుకోవాలి.',
      'en-IN':
        'Follow the 6-line design guideline (at most 6 short lines per slide) with high-contrast readable colours. Use Slide Sorter to check order, press F5 to launch full-screen Slide Show, rehearse your 3-minute talk, and save both PPTX and PDF.',
      'hi-IN':
        'प्रस्तुति के समय प्रति स्लाइड अधिकतम 6 छोटी लाइनें और स्पष्ट रंग रखें। F5 दबाकर Slide Show चलाएँ और 3 मिनट की प्रस्तुति का अभ्यास करके PPTX व PDF में सेव करें।',
    },
    puzzleTitle: 'Presentation Readiness Match',
    puzzlePrompt: 'Match each presentation shortcut/rule to its job:',
    puzzlePairs: [
      { clue: 'Press F5', match: 'Starts full-screen Slide Show' },
      { clue: '6-Line Guideline', match: 'Prevents cramped unreadable walls of text' },
      { clue: 'Slide Sorter view', match: 'Reorders slides by drag and drop' },
      { clue: 'Save PPTX + PDF', match: 'Editable copy + safe sharing copy' },
    ],
    quizQuestions: [
      {
        question: '1. Which keyboard key launches Slide Show mode from Slide 1 in PowerPoint?',
        options: ['F5', 'F1', 'Ctrl+Z', 'Backspace'],
        correctIndex: 0,
        explanation: 'F5 launches full-screen presentation mode cleanly.',
      },
      {
        question: '2. What does the 6-line guideline recommend?',
        options: [
          'No more than ~6 short lines per slide',
          'Draw 6 border boxes everywhere',
          'Repeat 6 titles',
          'Wait 6 minutes silently',
        ],
        correctIndex: 0,
        explanation: 'Limiting slides to 6 short lines keeps text readable from the back row.',
      },
      {
        question: '3. Which colour pair has great readability on a classroom projector?',
        options: [
          'Yellow text on white background',
          'Dark navy text on clean white background',
          'Light grey on pale pink',
          'Blue on black',
        ],
        correctIndex: 1,
        explanation: 'High dark-on-light contrast stays sharp even in bright rooms.',
      },
      {
        question: '4. Slide Sorter view lets you:',
        options: [
          'See all slides together and reorder them',
          'Write SQL tables',
          'Format Excel decimals',
          'Edit audio bitrates',
        ],
        correctIndex: 0,
        explanation: 'Slide Sorter shows thumbnail tiles for easy reordering.',
      },
      {
        question: '5. Why practice timing your 3-slide talk beforehand?',
        options: [
          'To speak calmly within 3 minutes without rushing',
          'To make slides slower',
          'To hide charts',
          'To turn off captions',
        ],
        correctIndex: 0,
        explanation: 'Rehearsal builds confidence and keeps your talk crisp.',
      },
    ],
  },

  // ===================== UNIT 3 =====================
  {
    topicKey: 'Getting started',
    unitNumber: 3,
    title: 'Getting started',
    simType: 'python-vars',
    explanation: {
      'te-IN':
        'ప్రోగ్రామ్ అంటే కంప్యూటర్‌కు ఇచ్చే సూచనల వరుస. AI కోసం Python సులభంగా ఉంటుంది కాబట్టి దీనిని వాడతాము. మొదటి కోడ్ print("Hello AI") అని రాస్తాము. # గుర్తుతో కామెంట్స్ రాయవచ్చు, మరియు తప్పులు వస్తే (Syntax Error) చూసి సరిచేయడాన్ని Debugging అంటారు.',
      'en-IN':
        'A program is a clear step-by-step recipe of instructions for a computer. Python is the top language for AI because its code reads cleanly. Write your first message with print(), leave human notes after #, and fix spelling/syntax errors using Debugging.',
      'hi-IN':
        'प्रोग्राम कंप्यूटर को दिए जाने वाले निर्देशों का क्रम है। AI के लिए Python सबसे लोकप्रिय है क्योंकि इसे पढ़ना आसान है। print() से संदेश दिखाएं, # से टिप्पणी लिखें और त्रुटियां सुधारने को Debugging कहते हैं।',
    },
    puzzleTitle: 'First Python Program Pieces',
    puzzlePrompt: 'Match each Python beginner piece to its purpose:',
    puzzlePairs: [
      { clue: 'print("Hello")', match: 'Displays text on screen' },
      { clue: '# My note here', match: 'Comment ignored by Python' },
      { clue: 'SyntaxError', match: 'Missing quote or bracket typo' },
      { clue: 'Debugging', match: 'Finding and fixing code errors' },
    ],
    quizQuestions: [
      {
        question: '1. Which Python command displays words or numbers on the output screen?',
        options: ['print()', 'show()', 'display_text()', 'write_page()'],
        correctIndex: 0,
        explanation: 'print() prints output to the console.',
      },
      {
        question: '2. Which symbol starts a human comment that Python ignores when running?',
        options: ['//', '#', '<!--', '$$'],
        correctIndex: 1,
        explanation: 'Everything after # on a line is a Python comment.',
      },
      {
        question: '3. Finding and fixing typos or bugs in your Python code is called:',
        options: ['Debugging', 'Formatting', 'Sorting', 'Printing'],
        correctIndex: 0,
        explanation: 'Debugging tracks down syntax or logic issues.',
      },
      {
        question: '4. Why is Python widely used for AI & school beginners?',
        options: [
          'Simple readable English-like syntax and rich AI tools',
          'It works only without keyboards',
          'It uses no variables',
          'It prints only black screens',
        ],
        correctIndex: 0,
        explanation: 'Python combines beginner readability with huge AI libraries.',
      },
      {
        question: '5. Forgetting a closing quote in print("Hi) causes what kind of error?',
        options: ['SyntaxError', 'BatteryError', 'NetworkError', 'ZeroDivision'],
        correctIndex: 0,
        explanation: 'Broken quotes or brackets violate Python syntax rules.',
      },
    ],
  },
  {
    topicKey: 'Variables and data types',
    unitNumber: 3,
    title: 'Variables and data types',
    simType: 'python-vars',
    explanation: {
      'te-IN':
        'Variable అంటే పేరున్న ఒక పెట్టె. ఇందులో 4 ముఖ్య రకాలు ఉంటాయి: int (పూర్తి సంఖ్య: 15), float (దశాంశ సంఖ్య: 92.5), str (పదం: "Raju"), bool (True/False). ఏ రకమో తెలుసుకోవడానికి type() వాడతాము.',
      'en-IN':
        'Variables act like labelled boxes storing values in memory. Python uses four everyday data types: int (whole numbers like 15), float (decimals like 92.5), str (quoted text like "Aarav"), and bool (True or False). Check any variable’s type anytime with type().',
      'hi-IN':
        'वेरिएबल नाम वाले स्टोरेज बॉक्स हैं। चार मुख्य डेटा टाइप हैं: int (पूर्ण संख्या), float (दशमलव), str (टेक्स्ट स्ट्रिंग) और bool (True/False)। प्रकार जांचने के लिए type() का उपयोग करें।',
    },
    puzzleTitle: 'Match Value to Python Data Type',
    puzzlePrompt: 'Match each value on the left to its exact Python type():',
    puzzlePairs: [
      { clue: 'marks = 95', match: 'int (Whole Integer)' },
      { clue: 'average = 88.5', match: 'float (Decimal)' },
      { clue: 'student = "Diya"', match: 'str (Text String)' },
      { clue: 'is_passed = True', match: 'bool (Boolean)' },
    ],
    quizQuestions: [
      {
        question: '1. Which Python data type is "Class 9" (wrapped in quotes)?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 2,
        explanation: 'Quoted text values are strings (str).',
      },
      {
        question: '2. Which value is a float in Python?',
        options: ['42', '98.6', '"Hello"', 'False'],
        correctIndex: 1,
        explanation: 'Numbers with a decimal point like 98.6 are floats.',
      },
      {
        question: '3. Which function checks whether x is an int, str, float, or bool?',
        options: ['type(x)', 'name(x)', 'box(x)', 'kind(x)'],
        correctIndex: 0,
        explanation: 'type(x) reports the variable data type.',
      },
      {
        question: '4. Which is a valid Python variable name?',
        options: ['2marks', 'student_name', 'my name', 'for'],
        correctIndex: 1,
        explanation: 'Variable names cannot start with digits, contain spaces, or be keywords.',
      },
      {
        question: '5. The two possible values of a bool (boolean) type are:',
        options: ['Yes / No', 'True / False', '1 / 2', 'High / Low'],
        correctIndex: 1,
        explanation: 'Booleans represent logical truth: True or False.',
      },
    ],
  },
  {
    topicKey: 'Operators and expressions',
    unitNumber: 3,
    title: 'Operators and expressions',
    simType: 'python-vars',
    explanation: {
      'te-IN':
        'Python లో అంకెల లెక్కలకు Arithmetic (+ - * / // %), పోలికకు Comparison (> < == !=), మరియు నిబంధనలు కలపడానికి Logical (and, or, not) ఆపరేటర్లు వాడతాము.',
      'en-IN':
        'Operators let Python compute and compare! Arithmetic operators (+, -, *, /, //, %) calculate scores; Comparison operators (>, <, ==, !=) check rules returning True or False; and Logical operators (and, or, not) combine multiple checks.',
      'hi-IN':
        'Python में गणना के लिए Arithmetic (+ - * / // %), तुलना के लिए Comparison (> < == !=) और शर्तें जोड़ने के लिए Logical (and, or, not) ऑपरेटर उपयोग होते हैं।',
    },
    puzzleTitle: 'Python Operator Matcher',
    puzzlePrompt: 'Match each expression to what it evaluates or does:',
    puzzlePairs: [
      { clue: '10 // 3', match: 'Integer division = 3' },
      { clue: '10 % 3', match: 'Remainder = 1' },
      { clue: 'marks == 100', match: 'Checks if equal (Comparison)' },
      { clue: 'a >= 40 and b >= 40', match: 'Logical AND (both must pass)' },
    ],
    quizQuestions: [
      {
        question: '1. What does 17 % 5 compute in Python?',
        options: ['3', '2 (remainder)', '85', '3.4'],
        correctIndex: 1,
        explanation: 'Modulo % gives the remainder after dividing 17 by 5, which is 2.',
      },
      {
        question: '2. Which operator checks whether two values are equal?',
        options: ['=', '==', ':=', '=>'],
        correctIndex: 1,
        explanation: '= assigns a value, while == compares equality.',
      },
      {
        question: '3. What is the value of: (10 > 5) and (3 > 8)?',
        options: ['True', 'False', '10', '5'],
        correctIndex: 1,
        explanation: 'Both sides must be True for and to return True.',
      },
      {
        question: '4. Which operator reverses True to False?',
        options: ['not', 'and', 'plus', 'mod'],
        correctIndex: 0,
        explanation: 'not flips True <-> False.',
      },
      {
        question: '5. Following order of operations, what is 2 + 3 * 4?',
        options: ['20', '14', '24', '9'],
        correctIndex: 1,
        explanation: 'Multiplication happens before addition: 2 + 12 = 14.',
      },
    ],
  },
  {
    topicKey: 'Input and output',
    unitNumber: 3,
    title: 'Input and output',
    simType: 'python-vars',
    explanation: {
      'te-IN':
        'input() ఎప్పుడూ టెక్స్ట్ (str) మాత్రమే తీసుకుంటుంది! కాబట్టి మార్కులు లేదా వయసుతో కూడికలు చేయాలంటే int(input()) లేదా float(input()) తో సంఖ్యలుగా మార్చి print() తో చూపించాలి.',
      'en-IN':
        'input() lets your Python program ask the student a question and read their keyboard reply. Important catch: input() ALWAYS gives a text string (str)! Before adding marks, wrap it in int() or float() so numbers add properly instead of sticking together as text.',
      'hi-IN':
        'input() हमेशा उपयोगकर्ता से टेक्स्ट (str) लेता है। इसलिए अंक जोड़ने से पहले int(input()) या float(input()) से उसे संख्या में बदलना ज़रूरी है।',
    },
    puzzleTitle: 'Input Conversion Match',
    puzzlePrompt: 'Match each input line to what Python stores:',
    puzzlePairs: [
      { clue: 'input("Name: ")', match: 'Always returns text (str)' },
      { clue: 'int(input("Age: "))', match: 'Converts reply to whole integer' },
      { clue: 'float(input("Temp: "))', match: 'Converts reply to decimal float' },
      { clue: '"5" + "3"', match: 'Text join = "53" (not 8!)' },
    ],
    quizQuestions: [
      {
        question: '1. What data type does Python’s input() ALWAYS return before conversion?',
        options: ['int', 'float', 'str (text)', 'bool'],
        correctIndex: 2,
        explanation: 'input() always returns a string (str).',
      },
      {
        question: '2. If a = input() is "8" and b = input() is "2", what does a + b print?',
        options: ['10', '"82"', '6', '16'],
        correctIndex: 1,
        explanation: 'Two strings join side-by-side: "8" + "2" = "82".',
      },
      {
        question: '3. How do you properly read whole test marks from a student?',
        options: [
          'marks = int(input("Marks: "))',
          'marks = print(input)',
          'marks = bool("80")',
          'marks = str(80)',
        ],
        correctIndex: 0,
        explanation: 'Wrapping input() in int() converts the string into an integer.',
      },
      {
        question: '4. To read decimal prices like 49.75, convert input() using:',
        options: ['float()', 'int()', 'len()', 'list()'],
        correctIndex: 0,
        explanation: 'float() preserves decimal digits.',
      },
      {
        question: '5. Formatted f-strings like print(f"Hi {name}") help make output:',
        options: ['Clean and readable', 'Run slower', 'Erase files', 'Hide bugs'],
        correctIndex: 0,
        explanation: 'f-strings mix variables neatly inside readable messages.',
      },
    ],
  },
  {
    topicKey: 'Decisions',
    unitNumber: 3,
    title: 'Decisions',
    simType: 'python-if',
    explanation: {
      'te-IN':
        'కంప్యూటర్ నిర్ణయాలు తీసుకోవడానికి if, elif, else వాడతాము. మార్కులు >= 90 అయితే Grade A, >= 40 అయితే Pass, లేకపోతే Retry అని చెప్పవచ్చు. కోలన్ (:) మరియు Indentation (4 స్పేసులు) తప్పనిసరి.',
      'en-IN':
        'Decisions use if, elif, and else to pick different branches automatically — like building a Smart Fan controller or grading marks! Never forget the colon (:) at the end of each condition line and consistent 4-space indentation inside.',
      'hi-IN':
        'शर्तों के आधार पर निर्णय लेने के लिए if, elif और else उपयोग होते हैं। हर शर्त के अंत में कोलन (:) और अंदर की लाइनों में इंडेंटेशन (4 स्पेस) लगाना अनिवार्य है।',
    },
    puzzleTitle: 'Decision Flow Matcher',
    puzzlePrompt: 'Match each Python branch piece to its rule:',
    puzzlePairs: [
      { clue: 'if temp >= 32:', match: 'First test checked' },
      { clue: 'elif temp >= 25:', match: 'Checked only if above is False' },
      { clue: 'else:', match: 'Runs when all above conditions fail' },
      { clue: ': + 4 spaces', match: 'Required syntax after if/elif/else' },
    ],
    quizQuestions: [
      {
        question: '1. Which symbol MUST appear at the end of an if, elif, or else header line?',
        options: [';', ':', '.', '?'],
        correctIndex: 1,
        explanation: 'Every if/elif/else header ends with a colon (:).',
      },
      {
        question: '2. Why does Python indent lines inside an if block?',
        options: [
          'To show which lines belong inside that decision branch',
          'Only to save ink',
          'To run twice',
          'Because Python hates brackets',
        ],
        correctIndex: 0,
        explanation: 'Indentation defines code blocks belonging to if/elif/else.',
      },
      {
        question: '3. When does an else block execute?',
        options: [
          'Always',
          'Only when all preceding if and elif conditions are False',
          'Never',
          'Before the if line',
        ],
        correctIndex: 1,
        explanation: 'else acts as the fallback branch.',
      },
      {
        question: '4. What does elif stand for?',
        options: ['else if', 'end loop', 'equal list', 'element float'],
        correctIndex: 0,
        explanation: 'elif lets you chain extra conditions cleanly.',
      },
      {
        question: '5. If marks = 75, which prints first in: if marks>=40: print("Pass") elif marks>=70: print("Good")?',
        options: ['Pass', 'Good', 'Both', 'Nothing'],
        correctIndex: 0,
        explanation: 'Python picks the FIRST matching if/elif branch and skips the rest.',
      },
    ],
  },
  {
    topicKey: 'Loops',
    unitNumber: 3,
    title: 'Loops',
    simType: 'python-loops',
    explanation: {
      'te-IN':
        'ఒకే పనిని అనేక సార్లు చేయడానికి for మరియు while లూప్‌లు వాడతాము. ఉదాహరణకు range(1, 11) తో ఎక్కం (Table) రాయవచ్చు. లూప్ మధ్యలో ఆపడానికి break, తర్వాతి అంకెకు వెళ్లడానికి continue వాడతాము.',
      'en-IN':
        'Loops repeat tasks without copying lines ten times! Use a for loop with range() when you know how many repeats you want (like multiplication tables), or a while loop while a rule stays True. break exits early; continue skips to the next step.',
      'hi-IN':
        'एक ही काम को बार-बार करने के लिए for और while लूप का उपयोग होता है। तय गिनती के लिए for range() और स्थिति तक दोहराने के लिए while लूप चुनें; break लूप रोकता है।',
    },
    puzzleTitle: 'Python Loop Controls Match',
    puzzlePrompt: 'Match each loop keyword to what it does:',
    puzzlePairs: [
      { clue: 'for i in range(5):', match: 'Repeats 5 times (0 to 4)' },
      { clue: 'while guess != secret:', match: 'Repeats until condition stops' },
      { clue: 'break', match: 'Stops loop right away' },
      { clue: 'continue', match: 'Skips to next iteration' },
    ],
    quizQuestions: [
      {
        question: '1. Which numbers does range(4) generate in a Python for loop?',
        options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '4 only'],
        correctIndex: 1,
        explanation: 'range(4) starts at 0 and stops before 4: 0, 1, 2, 3.',
      },
      {
        question: '2. Which statement exits a loop immediately when a goal is found?',
        options: ['break', 'skip', 'exit_app', 'return_top'],
        correctIndex: 0,
        explanation: 'break terminates the enclosing loop right away.',
      },
      {
        question: '3. How do you skip one step inside a loop and go directly to the next round?',
        options: ['continue', 'break', 'stop', 'delete'],
        correctIndex: 0,
        explanation: 'continue skips the rest of the current iteration.',
      },
      {
        question: '4. What danger happens if a while loop condition never becomes False?',
        options: ['An infinite loop', 'SyntaxError', 'Zero division', 'List sorting'],
        correctIndex: 0,
        explanation: 'If the condition never becomes False, the loop runs endlessly.',
      },
      {
        question: '5. Counting total marks inside a loop updates total using:',
        options: ['total = total + score', 'total == 0', 'print(0)', 'score = 0'],
        correctIndex: 0,
        explanation: 'An accumulator variable adds each score onto total.',
      },
    ],
  },
  {
    topicKey: 'Lists',
    unitNumber: 3,
    title: 'Lists',
    simType: 'python-loops',
    explanation: {
      'te-IN':
        'List అంటే [82, 91, 76] లాగా అనేక విలువలను వరుసగా ఉంచే జాబితా. మొదటి అంకె ఇండెక్స్ 0 వద్ద ఉంటుంది. append() తో కొత్త విలువను చేర్చవచ్చు, len() మొత్తం సంఖ్యను, sum() కూడికను, max() పెద్ద విలువను ఇస్తాయి.',
      'en-IN':
        'A Python List stores ordered collections inside square brackets like marks = [82, 91, 76]. Indexing starts at 0, so marks[0] is 82! Built-in helpers append(), remove(), len(), sum(), max(), and sort() manage whole datasets in one line.',
      'hi-IN':
        'List वर्गाकार ब्रैकेट [82, 91, 76] में कई मान एक साथ रखती है। इंडेक्स 0 से शुरू होता है। append(), len(), sum(), max() और sort() से डेटा आसानी से संभालते हैं।',
    },
    puzzleTitle: 'Python List Methods Match',
    puzzlePrompt: 'Match each List action to its result on [10, 30, 20]:',
    puzzlePairs: [
      { clue: 'nums[0]', match: 'Gets first element (10)' },
      { clue: 'nums.append(40)', match: 'Adds 40 to the end' },
      { clue: 'sum(nums) / len(nums)', match: 'Finds average' },
      { clue: 'nums.sort()', match: 'Orders [10, 20, 30]' },
    ],
    quizQuestions: [
      {
        question: '1. In fruits = ["mango", "apple", "banana"], what is fruits[1]?',
        options: ['"mango"', '"apple"', '"banana"', 'Error'],
        correctIndex: 1,
        explanation: 'List index 0 is "mango", so index 1 is "apple".',
      },
      {
        question: '2. Which method adds a new item to the end of a list?',
        options: ['append()', 'remove()', 'len()', 'split()'],
        correctIndex: 0,
        explanation: 'append(x) appends x to the tail of a list.',
      },
      {
        question: '3. Which function tells you how many items are in a list?',
        options: ['len()', 'count_all()', 'size_of()', 'width()'],
        correctIndex: 0,
        explanation: 'len(my_list) returns its total count of elements.',
      },
      {
        question: '4. How do you compute the average of a numeric list scores?',
        options: [
          'sum(scores) / len(scores)',
          'max(scores) + min(scores)',
          'scores.sort()',
          'len(scores) * 2',
        ],
        correctIndex: 0,
        explanation: 'Total sum divided by number of items gives the average.',
      },
      {
        question: '5. Which characters surround a Python list literal?',
        options: ['Square brackets [ ]', 'Curly braces { } only', 'Angle brackets < >', 'Quotes " "'],
        correctIndex: 0,
        explanation: 'Square brackets [ ] denote a Python list.',
      },
    ],
  },
  {
    topicKey: 'Strings and functions',
    unitNumber: 3,
    title: 'Strings and functions',
    simType: 'python-vars',
    explanation: {
      'te-IN':
        'String లో .upper(), .lower(), len() వాడి అక్షరాలను మార్చవచ్చు. అలాగే def తో ఒక Function రాసి return ద్వారా సమాధానం తిరిగి ఇస్తే అదే కోడ్‌ను మళ్ళీ మళ్ళీ వాడుకోవచ్చు.',
      'en-IN':
        'Strings support neat text helpers like .upper(), .lower(), slicing text[0:3], and counting letters. Functions defined with def and return package repeatable steps under one reusable name so your programs stay tidy.',
      'hi-IN':
        'स्ट्रिंग में .upper(), .lower() और स्लाइसिंग से टेक्स्ट बदल सकते हैं। def और return से बने फ़ंक्शन उसी कोड को बिना दोहराए बार-बार इस्तेमाल करने देते हैं।',
    },
    puzzleTitle: 'Strings & Functions Match',
    puzzlePrompt: 'Match each code piece to what it does:',
    puzzlePairs: [
      { clue: '"hello".upper()', match: 'Returns "HELLO"' },
      { clue: 'text[0:2]', match: 'Slices first 2 characters' },
      { clue: 'def add(a, b):', match: 'Defines a reusable function' },
      { clue: 'return a + b', match: 'Sends result back to caller' },
    ],
    quizQuestions: [
      {
        question: '1. Which keyword starts a new reusable function in Python?',
        options: ['func', 'def', 'create', 'make'],
        correctIndex: 1,
        explanation: 'Python functions begin with def name():',
      },
      {
        question: '2. What does "A to AI".lower() return?',
        options: ['"a to ai"', '"A TO AI"', '"A"', 'Error'],
        correctIndex: 0,
        explanation: '.lower() turns all letters lowercase.',
      },
      {
        question: '3. Which keyword sends a computed answer back from inside a function?',
        options: ['return', 'break', 'continue', 'print_back'],
        correctIndex: 0,
        explanation: 'return gives a value back to where the function was called.',
      },
      {
        question: '4. What is the value of len("Python")?',
        options: ['5', '6', '7', '0'],
        correctIndex: 1,
        explanation: '"Python" contains 6 characters.',
      },
      {
        question: '5. Why do programmers put code inside functions?',
        options: [
          'Avoid duplicating code and keep programs modular & clear',
          'Make files bigger',
          'Remove indentation',
          'Delete outputs',
        ],
        correctIndex: 0,
        explanation: 'Functions make programs reusable, testable, and easy to read.',
      },
    ],
  },
  {
    topicKey: 'Mini programs',
    unitNumber: 3,
    title: 'Mini programs',
    simType: 'python-loops',
    explanation: {
      'te-IN':
        'మనం నేర్చుకున్న వేరియబుల్స్, if/else, లూప్స్, లిస్ట్‌లు మరియు ఫంక్షన్లు కలిపి Quiz Game లేదా క్లాస్ మార్కుల Aggregation ప్రోగ్రామ్ (సగటు, గరిష్టం, కనిష్టం) స్వయంగా రాయవచ్చు!',
      'en-IN':
        'By combining input(), lists, if/else checks, loops, and def functions, you can build complete mini programs — like an interactive school Quiz Game or a Grade Aggregator computing total, min, max, and average marks automatically.',
      'hi-IN':
        'वेरिएबल, if/else, लूप, लिस्ट और फ़ंक्शन को मिलाकर आप खुद का Quiz Game और क्लास अंकों का औसत निकालने वाला मिनी प्रोग्राम बना सकते हैं!',
    },
    puzzleTitle: 'Build a Quiz Program Order',
    puzzlePrompt: 'Match each mini-program step to the Python tool used:',
    puzzlePairs: [
      { clue: 'Store 5 quiz questions', match: 'Python List' },
      { clue: 'Ask every question one by one', match: 'for Loop' },
      { clue: 'Check if student answer matches', match: 'if / else Condition' },
      { clue: 'Keep track of final marks', match: 'Score counter + sum/average' },
    ],
    quizQuestions: [
      {
        question: '1. In a Quiz mini program, which structure visits every question cleanly?',
        options: ['A for loop over the question list', 'Five separate print typos', 'Only a comment #', 'Drop table'],
        correctIndex: 0,
        explanation: 'Looping over lists scales cleanly to any quiz size.',
      },
      {
        question: '2. Which built-in functions compute lowest and highest scores in one line?',
        options: ['min() and max()', 'upper() and lower()', 'break and continue', 'input() and print()'],
        correctIndex: 0,
        explanation: 'min() and max() find extremes in a numeric list.',
      },
      {
        question: '3. If score += 1 runs when user_ans == correct_ans, what happens on a wrong answer?',
        options: [
          'score stays unchanged (else prints hint)',
          'score deletes the list',
          'Computer restarts',
          'It crashes',
        ],
        correctIndex: 0,
        explanation: 'Only matching answers increment the score counter.',
      },
      {
        question: '4. Grouping quiz checking logic into check_answer(q, ans) uses a:',
        options: ['Function (def)', 'Float', 'Table margin', 'Pie chart'],
        correctIndex: 0,
        explanation: 'Functions encapsulate reusable tasks neatly.',
      },
      {
        question: '5. Which command rounds an average like 86.6667 to 2 decimal places?',
        options: ['round(avg, 2)', 'sort(avg)', 'len(avg)', 'append(2)'],
        correctIndex: 0,
        explanation: 'round(value, digits) rounds floats neatly.',
      },
    ],
  },

  // ===================== UNIT 4 =====================
  {
    topicKey: 'Rules vs learning',
    unitNumber: 4,
    title: 'Rules vs learning',
    simType: 'ml-features',
    explanation: {
      'te-IN':
        'ప్రతి చిన్న విషయానికి (ఉదా: కుక్క vs పిల్లి ఫోటో, స్పామ్ మెసేజ్) మనం వందలాది if-else నియమాలు రాయలేము. కానీ మెషిన్ లెర్నింగ్‌లో ఉదాహరణల నుండి కంప్యూటరే స్వయంగా ఆ తేడాలను నేర్చుకుంటుంది.',
      'en-IN':
        'Traditional coding writes explicit rules for every case. That works for adding marks, but breaks on recognizing handwritten digits, human voices, or spam tricks! Machine Learning solves hard pattern problems by learning the dividing boundary straight from real examples.',
      'hi-IN':
        'हैंडराइटिंग, आवाज़ या स्पैम पहचानने के लिए हज़ारों if-else नियम लिखना असंभव है। इसलिए Machine Learning वास्तविक उदाहरणों से पैटर्न अपने आप सीखती है।',
    },
    puzzleTitle: 'Fixed Rules vs ML Choice',
    puzzlePrompt: 'Match each task to Fixed Rules or Machine Learning:',
    puzzlePairs: [
      { clue: 'Add 5% school bonus marks', match: 'Simple Fixed Rule (Code)' },
      { clue: 'Detect cat vs dog in photos', match: 'Machine Learning' },
      { clue: 'Recognize spoken Telugu words', match: 'Machine Learning' },
      { clue: 'Multiply price x quantity', match: 'Simple Fixed Rule (Code)' },
    ],
    quizQuestions: [
      {
        question: '1. Why is fixed if-else programming poor at recognizing faces in selfies?',
        options: [
          'Lighting, angles & smiles change pixels endlessly — too many rules to hand-code',
          'Monitors have no pixels',
          'Python cannot load numbers',
          'Faces never move',
        ],
        correctIndex: 0,
        explanation: 'Natural images vary too wildly for manual if-else rules.',
      },
      {
        question: '2. Instead of programmers writing all rules by hand, Machine Learning learns from:',
        options: ['Training examples & data', 'Paper clips', 'Keyboard colour', 'Clock battery'],
        correctIndex: 0,
        explanation: 'ML discovers statistical patterns directly from training examples.',
      },
      {
        question: '3. For calculating 10% of marks = 0.1 * marks, you should use:',
        options: ['Simple arithmetic formula', 'Heavy deep neural net', 'Voice synthesis', 'Deepfake'],
        correctIndex: 0,
        explanation: 'Exact mathematical formulas need simple direct code, not ML.',
      },
      {
        question: '4. Spam filters improve over time because:',
        options: [
          'They learn from millions of labelled spam & normal messages',
          'Users type slower',
          'Monitors get brighter',
          'Emails are shorter',
        ],
        correctIndex: 0,
        explanation: 'Spammers change tricks; ML adapts from new examples.',
      },
      {
        question: '5. A program trained to guess patterns from data is called an ML:',
        options: ['Model', 'Cable', 'Router', 'Printer'],
        correctIndex: 0,
        explanation: 'Training outputs an ML model ready to predict on new data.',
      },
    ],
  },
  {
    topicKey: 'Data for learning',
    unitNumber: 4,
    title: 'Data for learning',
    simType: 'ml-features',
    explanation: {
      'te-IN':
        'మెషిన్ లెర్నింగ్‌లో మోడల్ చూసే ఆధారాలను Features (రంగు, బరువు, ఆకారం) అని, సరైన సమాధానాన్ని Label (ఆపిల్ / అరటిపండు) అని అంటారు. డేటాను చదువుకునే Training Set గాను, పరీక్షించే Test Set గాను వేరు చేస్తాము.',
      'en-IN':
        'Every Machine Learning example has Features (input clues like colour, shape, weight) and a Label (the answer you teach it, like Apple or Banana). Always split data into a Training Set (study material) and a Test Set (exam day check) using clean, balanced data.',
      'hi-IN':
        'ML में इनपुट संकेतों (रंग, आकार) को Features और सही उत्तर (सेब या केला) को Label कहते हैं। डेटा को हमेशा Training Set और Test Set में बांटा जाता है।',
    },
    puzzleTitle: 'ML Data Terms Match',
    puzzlePrompt: 'Match each ML data term to its clear meaning:',
    puzzlePairs: [
      { clue: 'Features', match: 'Clues (weight, colour, size)' },
      { clue: 'Label', match: 'Correct target answer (Apple)' },
      { clue: 'Training Set', match: 'Examples used while learning' },
      { clue: 'Test Set', match: 'Fresh examples held back for evaluation' },
    ],
    quizQuestions: [
      {
        question: '1. In predicting fruit type from (colour, length), colour and length are called:',
        options: ['Features', 'Labels', 'Functions', 'Printers'],
        correctIndex: 0,
        explanation: 'Input clues fed into the model are Features.',
      },
      {
        question: '2. In that same dataset, the answer "Banana" or "Apple" is the:',
        options: ['Label', 'Header margin', 'Loop counter', 'Database port'],
        correctIndex: 0,
        explanation: 'The target answer we want the model to learn is the Label.',
      },
      {
        question: '3. Why do we split data into a Training Set and a Test Set?',
        options: [
          'To test how well the model works on examples it has NEVER seen before',
          'To delete half the rows',
          'To slow down Python',
          'Only for decoration',
        ],
        correctIndex: 0,
        explanation: 'Testing on unseen data proves real generalization.',
      },
      {
        question: '4. What happens if your training dataset is missing values or mostly one class?',
        options: [
          'Predictions become biased or inaccurate',
          'Accuracy automatically hits 100%',
          'Labels erase themselves',
          'No effect ever',
        ],
        correctIndex: 0,
        explanation: 'Balanced, clean data is vital for fair ML accuracy.',
      },
      {
        question: '5. More diverse, accurately labelled examples usually make the ML model:',
        options: ['More accurate & reliable', 'Broken', 'Shorter in memory only', 'Disable quizzes'],
        correctIndex: 0,
        explanation: 'Quality + diversity help models learn robust boundaries.',
      },
    ],
  },
  {
    topicKey: 'Kinds of Machine Learning',
    unitNumber: 4,
    title: 'Kinds of Machine Learning',
    simType: 'ml-kinds',
    explanation: {
      'te-IN':
        'ML 3 రకాలు: 1. Supervised Learning (సమాధానం తెలిసిన ఉదాహరణలతో నేర్చుకోవడం - Classification & Regression), 2. Unsupervised Learning (సమాధానాలు లేకుండా సమాన గ్రూపులుగా విభజించడం - Clustering), 3. Reinforcement Learning (తప్పులు చేస్తూ బహుమతితో నేర్చుకోవడం).',
      'en-IN':
        'There are three kinds of Machine Learning: Supervised (learns from labelled pairs — either Classification like Cat/Dog or Regression predicting house price), Unsupervised (finds hidden clusters without labels), and Reinforcement (learns actions through rewards and penalties).',
      'hi-IN':
        'ML के तीन प्रकार हैं: Supervised (लेबल वाले उदाहरणों से सीखना), Unsupervised (बिना लेबल के समान समूह या क्लस्टर बनाना) और Reinforcement (प्रयास और इनाम/दंड से सीखना)।',
    },
    puzzleTitle: '3 Kinds of ML Matcher',
    puzzlePrompt: 'Match each learning task to Supervised, Unsupervised, or Reinforcement:',
    puzzlePairs: [
      { clue: 'Classify Spam vs Not Spam with labelled emails', match: 'Supervised Classification' },
      { clue: 'Predict marks out of 100 from study hours', match: 'Supervised Regression' },
      { clue: 'Group shoppers automatically with zero labels', match: 'Unsupervised Clustering' },
      { clue: 'Teach game bot via win points & penalties', match: 'Reinforcement Learning' },
    ],
    quizQuestions: [
      {
        question: '1. Teaching a model using photos ALREADY labelled "Healthy Leaf" vs "Diseased" is:',
        options: ['Supervised Learning', 'Unsupervised Learning', 'SQL Update', 'WordArt'],
        correctIndex: 0,
        explanation: 'Training with labelled answer pairs is Supervised Learning.',
      },
      {
        question: '2. Grouping music listeners into clusters WITHOUT pre-existing group labels is:',
        options: ['Unsupervised Learning (Clustering)', 'Regression', 'Printing', 'Supervised Learning'],
        correctIndex: 0,
        explanation: 'Clustering unlabelled data is Unsupervised Learning.',
      },
      {
        question: '3. Training a robot or chess bot using reward points when it wins and penalties when it falls is:',
        options: ['Reinforcement Learning', 'Spreadsheet sorting', 'Clustering', 'HTML layout'],
        correctIndex: 0,
        explanation: 'Reinforcement Learning optimizes choices through rewards & penalties.',
      },
      {
        question: '4. Predicting a continuous number (like temperature 34.5°C) is called:',
        options: ['Regression', 'Clustering', 'Syntax check', 'Pagination'],
        correctIndex: 0,
        explanation: 'Predicting numerical quantities is Regression.',
      },
      {
        question: '5. Predicting a category choice ("Pass" vs "Fail") is called:',
        options: ['Classification', 'Regression', 'Clustering', 'Joining'],
        correctIndex: 0,
        explanation: 'Sorting items into discrete categories is Classification.',
      },
    ],
  },
  {
    topicKey: 'How a model learns',
    unitNumber: 4,
    title: 'How a model learns',
    simType: 'ml-eval',
    explanation: {
      'te-IN':
        'ఒక మోడల్ ముందుగా ఒక అంచనా (Prediction) వేస్తుంది, అసలు సమాధానంతో ఎంత తేడా (Error) ఉందో చూసుకొని తన లెక్కలను సరిచేసుకుంటుంది. Nearest Neighbour (దగ్గరి పోలికలు చూడటం) మరియు Decision Tree (వరుస ప్రశ్నలు అడగడం) సులభమైన మోడల్స్.',
      'en-IN':
        'Inside training, a model follows a loop: Predict -> Measure Error -> Adjust -> Repeat until error shrinks! Two beginner-friendly ideas are Nearest Neighbour (check the closest known examples) and Decision Trees (ask a quick chain of yes/no questions).',
      'hi-IN':
        'मॉडल सीखने के लिए पहले अनुमान (Prediction) लगाता है, फिर गलती (Error) मापकर खुद को सुधारता है। Nearest Neighbour और Decision Tree इसके सरल उदाहरण हैं।',
    },
    puzzleTitle: 'Model Learning Loop Match',
    puzzlePrompt: 'Match each learning concept to what happens:',
    puzzlePairs: [
      { clue: 'Prediction', match: 'Model’s current guess' },
      { clue: 'Error / Loss', match: 'How far guess was from true label' },
      { clue: 'Nearest Neighbour', match: 'Matches label of closest known dots' },
      { clue: 'Decision Tree', match: 'Follows Yes/No feature splits' },
    ],
    quizQuestions: [
      {
        question: '1. What happens during "learning by adjusting" in an ML model?',
        options: [
          'Model compares prediction against truth and nudges weights to shrink error',
          'Deletes all data',
          'Closes the screen',
          'Turns into Excel',
        ],
        correctIndex: 0,
        explanation: 'Reducing prediction error step-by-step is how ML learns.',
      },
      {
        question: '2. In a Nearest Neighbour model, how does it classify a new mystery fruit?',
        options: [
          'Checks which training fruits sit closest to it in feature measurements',
          'Picks at random blindly',
          'Deletes old fruits',
          'Requires SQL joins',
        ],
        correctIndex: 0,
        explanation: 'Nearest Neighbour votes using closest known neighbours.',
      },
      {
        question: '3. Asking "Is it yellow? -> Is it long?" step by step describes a:',
        options: ['Decision Tree', 'Scatter Pie', 'Password lock', 'For loop syntax'],
        correctIndex: 0,
        explanation: 'Decision trees branch on feature thresholds cleanly.',
      },
      {
        question: '4. What is "Error" when training a model?',
        options: [
          'Difference between model prediction and actual true label',
          'Broken monitor cable',
          'Slow printer',
          'Missing table border',
        ],
        correctIndex: 0,
        explanation: 'Error measures how wrong a prediction is so the model can improve.',
      },
      {
        question: '5. When you play the Human Classification Game in class, you act like the:',
        options: ['Model spotting feature clues', 'Router', 'PDF exporter', 'Mouse pad'],
        correctIndex: 0,
        explanation: 'Students learn features vs labels firsthand by classifying cards.',
      },
    ],
  },
  {
    topicKey: 'Training a model',
    unitNumber: 4,
    title: 'Training a model',
    simType: 'ml-eval',
    explanation: {
      'te-IN':
        'No-code టూల్స్ లో మనం ప్రతి వర్గానికి (Class) కనీసం 20–30 నమూనా ఫోటోలు లేదా శబ్దాలు సేకరించి "Train Model" నొక్కితే మోడల్ సిద్ధమవుతుంది. తర్వాత కొత్త వస్తువును కెమెరా ముందు పెట్టి పరీక్షించవచ్చు.',
      'en-IN':
        'Building a no-code image or sound classifier takes four smooth steps: 1. Collect balanced samples for each class (e.g. Rock, Paper, Scissors), 2. Click Train, 3. Test with fresh samples from different angles, and 4. Add more varied samples if any class confuses the model.',
      'hi-IN':
        'No-code मॉडल बनाने के चार सरल कदम हैं: हर श्रेणी के 20-30 नमूने इकट्ठा करें, Train करें, नए कोण से Test करें और कमजोर श्रेणी में और उदाहरण जोड़ें।',
    },
    puzzleTitle: 'No-Code Trainer Match',
    puzzlePrompt: 'Match each classifier training step to its role:',
    puzzlePairs: [
      { clue: '1. Collect 25 photos each', match: 'Balanced training classes' },
      { clue: '2. Press Train Model', match: 'Model learns visual patterns' },
      { clue: '3. Test in different light', match: 'Checks real-world robustness' },
      { clue: '4. Add missed examples', match: 'Fixes mistakes & boosts accuracy' },
    ],
    quizQuestions: [
      {
        question: '1. If Class A has 50 photos and Class B has only 3 photos, what problem arises?',
        options: [
          'Class imbalance — model ignores Class B',
          'Model runs faster perfectly',
          'Python converts photos to SQL',
          'Colours invert',
        ],
        correctIndex: 0,
        explanation: 'Collect balanced numbers of samples across every class.',
      },
      {
        question: '2. Why take sample photos from slightly different angles & backgrounds?',
        options: [
          'So the model learns the object itself rather than just one wall behind it',
          'To waste storage',
          'To hide labels',
          'To blur predictions',
        ],
        correctIndex: 0,
        explanation: 'Varied backgrounds prevent memorizing room wallpaper.',
      },
      {
        question: '3. What should you do when your classifier mistakes Paper for Rock?',
        options: [
          'Collect clearer varied Paper/Rock samples & retrain',
          'Turn off test mode forever',
          'Delete everything',
          'Use only 1 photo',
        ],
        correctIndex: 0,
        explanation: 'Adding edge-case training examples directly fixes confusion.',
      },
      {
        question: '4. A no-code classifier can classify live inputs from:',
        options: ['Webcam images or Microphone sounds', 'Only wall sockets', 'Blank sheets', 'None'],
        correctIndex: 0,
        explanation: 'No-code platforms support image poses and audio snippets cleanly.',
      },
      {
        question: '5. A percentage like "94% confident this is Scissors" is called the:',
        options: ['Confidence score', 'File header', 'SQL key', 'Indentation'],
        correctIndex: 0,
        explanation: 'Confidence tells how strongly the model favours its top class.',
      },
    ],
  },
  {
    topicKey: 'Evaluating a model',
    unitNumber: 4,
    title: 'Evaluating a model',
    simType: 'ml-eval',
    explanation: {
      'te-IN':
        'మోడల్ పరీక్ష లో 10 కొత్త ప్రశ్నలలో 9 సరైనవి చెబితే Accuracy 90% అంటారు. కేవలం చదివిన ప్రశ్నలనే బట్టీ పట్టి (Overfitting) కొత్త ప్రశ్నలకు తప్పు సమాధానం చెప్పకుండా కొత్త డేటాతో పరీక్షించాలి.',
      'en-IN':
        'Accuracy measures (Correct Test Predictions / Total Test Cases) × 100%. Always check confidence scores and watch out for Overfitting: a model scoring 100% on memorized training examples but failing badly on unseen test inputs needs simpler rules or more varied data.',
      'hi-IN':
        'Accuracy = (सही अनुमान / कुल परीक्षण) × 100%। सावधान रहें: यदि मॉडल केवल पुराने डेटा को रट ले (Overfitting) तो नए टेस्ट डेटा पर फेल हो सकता है।',
    },
    puzzleTitle: 'Model Evaluation Match',
    puzzlePrompt: 'Match each evaluation metric/risk to its definition:',
    puzzlePairs: [
      { clue: '18 correct out of 20 unseen', match: '90% Test Accuracy' },
      { clue: '100% train score, 52% test score', match: 'Overfitting (Memorized!)' },
      { clue: '96% Class confidence', match: 'Model is very sure of prediction' },
      { clue: 'Fresh test images', match: 'Fair check of real understanding' },
    ],
    quizQuestions: [
      {
        question: '1. A model gets 17 correct answers out of 20 test cases. What is its Accuracy?',
        options: ['17%', '85%', '20%', '95%'],
        correctIndex: 1,
        explanation: '(17 / 20) x 100 = 85%.',
      },
      {
        question: '2. Scoring 99% on training data but 50% on brand-new test data shows:',
        options: ['Overfitting', 'Under-printing', 'Database lock', 'Clean generalization'],
        correctIndex: 0,
        explanation: 'Overfitting memorizes training details instead of learning real patterns.',
      },
      {
        question: '3. Which set gives an honest real-world grade of an AI model?',
        options: ['Unseen Test Set', 'Training Set only', 'Empty table', 'Filename list'],
        correctIndex: 0,
        explanation: 'Evaluating on unseen data avoids fooling yourself.',
      },
      {
        question: '4. Confidence score 0.51 for Cat vs 0.49 for Dog means:',
        options: [
          'The model is almost guessing — nearly unsure!',
          'The model is 100% certain',
          'Both images disappeared',
          'Error is zero',
        ],
        correctIndex: 0,
        explanation: 'Near 50/50 split shows very low confidence.',
      },
      {
        question: '5. How do you reduce overfitting in practice?',
        options: [
          'Gather more varied training examples and test on fresh data',
          'Use fewer examples',
          'Duplicate one photo 50 times',
          'Skip testing',
        ],
        correctIndex: 0,
        explanation: 'More diverse examples help the model learn general rules.',
      },
    ],
  },
  {
    topicKey: 'ML in the real world',
    unitNumber: 4,
    title: 'ML in the real world',
    simType: 'ml-kinds',
    explanation: {
      'te-IN':
        'నిజ జీవితంలో Face Unlock, భాషల అనువాదం (Translation), పంట & వాతావరణ అంచనాలు మరియు Spam ఫిల్టర్లు అన్నీ ML ఉపయోగిస్తాయి. కానీ వాతావరణం అకస్మాత్తుగా మారడం లేదా గోప్యత సమస్యలను ఎప్పుడూ గమనించాలి.',
      'en-IN':
        'Every time your phone unlocks by face, translates menus, recommends songs, filters spam, or forecasts monsoon rain for farmers, Machine Learning is running behind the scenes — though real systems still need human judgment for rare surprises and privacy protection.',
      'hi-IN':
        'Face Unlock, भाषा अनुवाद, फसल व मौसम का पूर्वानुमान और स्पैम फ़िल्टर असली दुनिया में ML के उदाहरण हैं, हालांकि अनपेक्षित बदलावों और निजता के लिए मानवीय निगरानी ज़रूरी है।',
    },
    puzzleTitle: 'Real-World ML Applications',
    puzzlePrompt: 'Match each real-world ML product to what it learns:',
    puzzlePairs: [
      { clue: 'Crop yield predictor', match: 'Learns rainfall, soil & yield patterns' },
      { clue: 'Language translator', match: 'Learns phrase pairs across languages' },
      { clue: 'Face unlock', match: 'Learns facial geometry patterns' },
      { clue: 'Limit of ML', match: 'Unusual weather surprises may lower accuracy' },
    ],
    quizQuestions: [
      {
        question: '1. Which real-world ML application helps farmers prepare for drought or rain?',
        options: ['Weather & crop prediction', 'Video game cheat', 'Slide fonts', 'Calculator'],
        correctIndex: 0,
        explanation: 'Weather ML models learn satellite and seasonal trends.',
      },
      {
        question: '2. Turning Telugu text into clear English automatically is powered by:',
        options: ['ML Translation (NLP)', 'Excel SUM', 'SQL DROP', 'Mouse hover'],
        correctIndex: 0,
        explanation: 'NLP sequence models learn multilingual sentence patterns.',
      },
      {
        question: '3. Why might a self-driving camera ML struggle in heavy dust storms if never trained on dust?',
        options: [
          'Unseen conditions differ from its training data',
          'Lenses dissolve',
          'Loops stop forever',
          'Tyres inflate more',
        ],
        correctIndex: 0,
        explanation: 'ML accuracy drops when real conditions stray outside training distribution.',
      },
      {
        question: '4. Recommendation systems learn what movies or lessons to show from:',
        options: ['What you watched, liked, and finished', 'Your battery charger brand', 'Paper size', 'RAM heat'],
        correctIndex: 0,
        explanation: 'Interaction histories shape personalized recommendations.',
      },
      {
        question: '5. A key risk to guard against in real-world ML apps is:',
        options: [
          'Unfair bias, hallucinations, and data privacy leaks',
          'Clean code formatting',
          'Saving backups',
          'Using Unit tests',
        ],
        correctIndex: 0,
        explanation: 'Privacy, fairness, and verification remain essential.',
      },
    ],
  },

  // ===================== UNIT 5 =====================
  {
    topicKey: 'Introduction to databases',
    unitNumber: 5,
    title: 'Introduction to databases',
    simType: 'sql-table',
    explanation: {
      'te-IN':
        'వేలాది మంది విద్యార్థుల డేటాను క్రమపద్ధతిలో భద్రపరచడానికి DBMS (SQLite/MySQL) వాడతాము. ఇందులో టేబుల్స్ ఉంటాయి — నిలువు వరుసలను Columns (Fields), అడ్డు వరుసలను Rows (Records) అంటారు. ప్రతి Row కు ప్రత్యేకమైన Primary Key ఉంటుంది.',
      'en-IN':
        'AI systems rely on large clean datasets stored in Databases (DBMS like MySQL or SQLite). Data sits inside Tables made of Columns (fields), Rows (individual records), and a unique Primary Key identifying every row. SQL commands split into DDL (structure), DML (edit rows), and DQL (read queries).',
      'hi-IN':
        'डेटा को सुरक्षित रखने के लिए DBMS (MySQL/SQLite) में Tables का उपयोग होता है। Columns फ़ील्ड दिखाते हैं, Rows रिकॉर्ड दिखाती हैं और Primary Key हर रो को अलग पहचान देती है।',
    },
    puzzleTitle: 'Database Core Concepts Match',
    puzzlePrompt: 'Match each database term to its definition:',
    puzzlePairs: [
      { clue: 'Row / Record', match: 'One complete student entry across columns' },
      { clue: 'Column / Field', match: 'One vertical attribute like "marks"' },
      { clue: 'Primary Key', match: 'Unique ID never duplicated (e.g. roll_no)' },
      { clue: 'DDL / DML / DQL', match: 'CREATE / INSERT+UPDATE / SELECT' },
    ],
    quizQuestions: [
      {
        question: '1. In a database table, a single student’s full record across all columns is a:',
        options: ['Row (Record)', 'Primary key index', 'Database name', 'Chart title'],
        correctIndex: 0,
        explanation: 'Each horizontal row stores one complete entity record.',
      },
      {
        question: '2. Which key uniquely identifies every row in a table without duplicates?',
        options: ['Primary Key', 'Foreign colour', 'Margin Key', 'Slide Key'],
        correctIndex: 0,
        explanation: 'Primary keys must be unique and NOT NULL.',
      },
      {
        question: '3. Which SQL category includes CREATE TABLE and DROP TABLE (table structure)?',
        options: ['DDL (Data Definition Language)', 'DQL', 'DML', 'HTML'],
        correctIndex: 0,
        explanation: 'DDL defines database schemas and table structures.',
      },
      {
        question: '4. SELECT queries belong to which SQL family?',
        options: ['DQL (Data Query Language)', 'DDL', 'CSV', 'Python loop'],
        correctIndex: 0,
        explanation: 'SELECT queries retrieve data cleanly (DQL).',
      },
      {
        question: '5. Why do AI projects need structured databases?',
        options: [
          'To store reliable, searchable, clean datasets',
          'To replace Python loops forever',
          'Only to change screen contrast',
          'To avoid labels',
        ],
        correctIndex: 0,
        explanation: 'Clean database tables feed ML and analytics reliably.',
      },
    ],
  },
  {
    topicKey: 'Creating databases and tables',
    unitNumber: 5,
    title: 'Creating databases and tables',
    simType: 'sql-table',
    explanation: {
      'te-IN':
        'CREATE TABLE command తో టేబుల్ తయారు చేసేటప్పుడు ప్రతి కాలమ్‌కు డేటా రకం (INT, FLOAT, VARCHAR, DATE) మరియు PRIMARY KEY లేదా NOT NULL వంటి నియమాలను పెడతాము. DESCRIBE తో టేబుల్ నిర్మాణాన్ని చూడవచ్చు.',
      'en-IN':
        'Build a database using CREATE DATABASE and USE, then define columns inside CREATE TABLE with strict data types (INT, FLOAT, CHAR, VARCHAR, DATE) and rules like PRIMARY KEY, NOT NULL, and DEFAULT. Inspect columns via DESCRIBE.',
      'hi-IN':
        'CREATE TABLE से नई टेबल बनाते समय हर कॉलम का डेटा टाइप (INT, FLOAT, VARCHAR, DATE) और नियम (PRIMARY KEY, NOT NULL) तय किए जाते हैं।',
    },
    puzzleTitle: 'SQL Data Types & Constraints Match',
    puzzlePrompt: 'Match each SQL column rule to its role:',
    puzzlePairs: [
      { clue: 'INT', match: 'Whole numbers like student_id or marks' },
      { clue: 'VARCHAR(100)', match: 'Variable-length names & titles' },
      { clue: 'NOT NULL', match: 'Requires a value (cannot leave blank)' },
      { clue: 'PRIMARY KEY', match: 'Unique ID per row' },
    ],
    quizQuestions: [
      {
        question: '1. Which SQL data type best stores a student’s name up to 80 letters?',
        options: ['VARCHAR(80)', 'INT', 'DATE', 'BOOLEAN'],
        correctIndex: 0,
        explanation: 'VARCHAR stores variable-length text cleanly.',
      },
      {
        question: '2. Adding NOT NULL to the name column ensures:',
        options: [
          'Every inserted student row must include a name',
          'Names are always lowercase',
          'Rows delete automatically',
          'Marks equal 0',
        ],
        correctIndex: 0,
        explanation: 'NOT NULL rejects rows leaving that column empty.',
      },
      {
        question: '3. Which SQL statement completely removes a table and its data?',
        options: ['DROP TABLE table_name;', 'CREATE TABLE', 'DESCRIBE', 'USE'],
        correctIndex: 0,
        explanation: 'DROP TABLE deletes the table permanently.',
      },
      {
        question: '4. Which command shows the column names and types of an existing table?',
        options: ['DESCRIBE students;', 'DELETE FROM students;', 'SORT students;', 'PRINT'],
        correctIndex: 0,
        explanation: 'DESCRIBE (or PRAGMA table_info in SQLite) inspects column layout.',
      },
      {
        question: '5. Which data type best stores "2026-12-04"?',
        options: ['DATE', 'INT', 'FLOAT', 'BOOL'],
        correctIndex: 0,
        explanation: 'DATE stores calendar dates in YYYY-MM-DD format.',
      },
    ],
  },
  {
    topicKey: 'Insertion of rows',
    unitNumber: 5,
    title: 'Insertion of rows',
    simType: 'sql-table',
    explanation: {
      'te-IN':
        'టేబుల్ లోకి కొత్త విద్యార్థి వివరాలు వేయడానికి INSERT INTO table VALUES (...) వాడతాము. అక్షరాలు (Text) సింగిల్ కోట్స్ లో ఉంచాలి, కామా మర్చిపోకూడదు, మరియు ఒకే Primary Key మళ్ళీ వేయకూడదు.',
      'en-IN':
        'Add student or book records using INSERT INTO table VALUES (...). Put text and date values inside single quotes like \'Aarav\', separate values cleanly with commas, and never reuse an existing PRIMARY KEY value.',
      'hi-IN':
        'टेबल में नए रिकॉर्ड जोड़ने के लिए INSERT INTO VALUES (...) उपयोग होता है। टेक्स्ट को सिंगल कोट्स में रखें, कॉमा न भूलें और एक ही Primary Key दोबारा न डालें।',
    },
    puzzleTitle: 'Fix Common SQL Insert Errors',
    puzzlePrompt: 'Match each mistake to how to fix it:',
    puzzlePairs: [
      { clue: 'Forgot quotes on text Aarav', match: "Wrap text in single quotes 'Aarav'" },
      { clue: 'Duplicate Primary Key 101', match: 'Use unique ID like 105' },
      { clue: 'Wrong number of values', match: 'Match exact column list count' },
      { clue: 'Missing comma between items', match: 'Separate every value with ,' },
    ],
    quizQuestions: [
      {
        question: '1. Which command adds a new student row into the students table?',
        options: ['INSERT INTO students VALUES (...);', 'ADD ROW students;', 'SELECT INTO;', 'CREATE ROW;'],
        correctIndex: 0,
        explanation: 'INSERT INTO ... VALUES adds rows cleanly.',
      },
      {
        question: '2. How should text strings like Sita be written in SQL?',
        options: ["'Sita' (inside single quotes)", 'Sita without quotes', '(Sita)', '[Sita]'],
        correctIndex: 0,
        explanation: 'SQL text literals go inside single quotes.',
      },
      {
        question: '3. Inserting two rows both with student_id = 101 (PRIMARY KEY) causes:',
        options: ['Duplicate Primary Key error', 'Row auto-merge', 'Double marks', 'Zero errors'],
        correctIndex: 0,
        explanation: 'Primary keys strictly forbid duplicate IDs.',
      },
      {
        question: '4. What represents an empty/unknown optional value in SQL?',
        options: ['NULL', '"None"', '0.1', 'FALSE'],
        correctIndex: 0,
        explanation: 'NULL indicates an absent value.',
      },
      {
        question: '5. To fill only (student_id, name) columns while skipping optional ones, you write:',
        options: [
          'INSERT INTO students (student_id, name) VALUES (106, \'Raju\');',
          'INSERT SKIP ALL;',
          'UPDATE NULL;',
          'SELECT NAME;',
        ],
        correctIndex: 0,
        explanation: 'Listing column names lets you insert specific columns cleanly.',
      },
    ],
  },
  {
    topicKey: 'Reading data',
    unitNumber: 5,
    title: 'Reading data',
    simType: 'sql-where',
    explanation: {
      'te-IN':
        'SELECT * FROM students మొత్తం టేబుల్‌ను చూపిస్తుంది. కావలసిన వరుసలను మాత్రమే వెతకడానికి WHERE, AND, OR, BETWEEN, IN, LIKE మరియు మార్కుల వరుసలో పెట్టడానికి ORDER BY DESC, LIMIT, DISTINCT వాడతాము.',
      'en-IN':
        'Retrieve exactly the information you need with SELECT: pick columns or * for all, filter rows with WHERE (using AND, OR, BETWEEN, IN, LIKE), remove duplicates with DISTINCT, sort with ORDER BY DESC, and cap row count with LIMIT.',
      'hi-IN':
        'SELECT से टेबल का डेटा पढ़ा जाता है। WHERE (AND, OR, BETWEEN, LIKE) से शर्त के अनुसार फ़िल्टर करें, ORDER BY से क्रमबद्ध करें और LIMIT से सीमित पंक्तियाँ देखें।',
    },
    puzzleTitle: 'SQL SELECT Clause Matcher',
    puzzlePrompt: 'Match each SQL keyword to what it filters or formats:',
    puzzlePairs: [
      { clue: 'WHERE marks BETWEEN 80 AND 95', match: 'Matches scores in range 80..95' },
      { clue: 'WHERE name LIKE "A%"', match: 'Finds names starting with A' },
      { clue: 'ORDER BY marks DESC', match: 'Lists highest marks first' },
      { clue: 'DISTINCT class_grade', match: 'Removes duplicate class names' },
    ],
    quizQuestions: [
      {
        question: '1. What does SELECT * FROM books; return?',
        options: [
          'All columns and all rows from the books table',
          'Only column headings',
          'Nothing',
          'Marks sum only',
        ],
        correctIndex: 0,
        explanation: '* selects every column in the table.',
      },
      {
        question: '2. Which clause filters rows matching a condition like marks > 85?',
        options: ['WHERE', 'ORDER BY', 'CREATE', 'AS'],
        correctIndex: 0,
        explanation: 'WHERE filters rows by condition.',
      },
      {
        question: '3. Which keyword sorts toppers at the very top (highest value first)?',
        options: ['ORDER BY marks DESC', 'ORDER BY marks ASC', 'DISTINCT marks', 'LIMIT 1'],
        correctIndex: 0,
        explanation: 'DESC orders descending from largest to smallest.',
      },
      {
        question: '4. What does LIKE \'S%\' match?',
        options: [
          'Text starting with letter S',
          'Exact word S%',
          'Numbers > 5',
          'Rows without names',
        ],
        correctIndex: 0,
        explanation: '% acts as a wildcard matching any suffix.',
      },
      {
        question: '5. To show only the top 3 rows of a sorted query, add:',
        options: ['LIMIT 3', 'MAX 3', 'TOP()=', 'WHERE 3'],
        correctIndex: 0,
        explanation: 'LIMIT N caps returned row count cleanly.',
      },
    ],
  },
  {
    topicKey: 'Changing data',
    unitNumber: 5,
    title: 'Changing data',
    simType: 'sql-table',
    explanation: {
      'te-IN':
        'పాత మార్కులు మార్చాలంటే UPDATE students SET marks = 96 WHERE student_id = 101 వాడతాము. తప్పుగా వేసిన Row ను DELETE FROM students WHERE ... తో తొలగించవచ్చు (WHERE లేకుండా వాడితే మొత్తం టేబుల్ చెరిగిపోతుంది!). కొత్త కాలమ్ కలపడానికి ALTER TABLE వాడతాము.',
      'en-IN':
        'Modify existing rows cleanly with UPDATE table SET col = val WHERE ... or remove specific rows with DELETE FROM table WHERE ... ALWAYS include WHERE — forgetting WHERE updates or deletes every row in the whole table! Use ALTER TABLE to add new columns.',
      'hi-IN':
        'डेटा बदलने के लिए UPDATE ... SET ... WHERE और हटाने के लिए DELETE FROM ... WHERE उपयोग करें। हमेशा WHERE ज़रूर लगाएं वरना पूरी टेबल बदल जाएगी!',
    },
    puzzleTitle: 'Safe Data Editing Match',
    puzzlePrompt: 'Match each modification command to its effect:',
    puzzlePairs: [
      { clue: 'UPDATE ... SET marks = 98 WHERE id = 102', match: 'Changes marks for student 102 only' },
      { clue: 'DELETE FROM students WHERE id = 109', match: 'Removes only student 109' },
      { clue: 'ALTER TABLE students ADD city TEXT', match: 'Adds a new column cleanly' },
      { clue: 'Forgetting WHERE on DELETE!', match: 'Danger: wipes EVERY row!' },
    ],
    quizQuestions: [
      {
        question: '1. Why is a WHERE clause critical inside UPDATE or DELETE statements?',
        options: [
          'Without WHERE, ALL rows in the table get updated or deleted!',
          'It makes text bold',
          'It installs Python',
          'It creates backups automatically',
        ],
        correctIndex: 0,
        explanation: 'WHERE restricts updates/deletes to targeted rows only.',
      },
      {
        question: '2. Which command adds a brand-new column like "city" to an existing table?',
        options: ['ALTER TABLE', 'INSERT INTO', 'SELECT *', 'DESCRIBE'],
        correctIndex: 0,
        explanation: 'ALTER TABLE modifies table columns after creation.',
      },
      {
        question: '3. To fix Kiran’s marks from 76 to 84 safely using primary key 103, run:',
        options: [
          'UPDATE students SET marks = 84 WHERE student_id = 103;',
          'INSERT marks = 84;',
          'DELETE students 103;',
          'DROP TABLE;',
        ],
        correctIndex: 0,
        explanation: 'UPDATE SET modifies existing matching rows cleanly.',
      },
      {
        question: '4. What does DELETE FROM books WHERE book_id = 4; remove?',
        options: ['Only the row where book_id equals 4', 'Entire database', 'Only column 4', 'Nothing'],
        correctIndex: 0,
        explanation: 'WHERE book_id = 4 targets only row 4.',
      },
      {
        question: '5. Which command drops an entire table including structure instead of rows only?',
        options: ['DROP TABLE', 'UPDATE', 'SELECT', 'LIMIT'],
        correctIndex: 0,
        explanation: 'DROP TABLE deletes both rows and schema.',
      },
    ],
  },
  {
    topicKey: 'Summarising data',
    unitNumber: 5,
    title: 'Summarising data',
    simType: 'sql-groupby',
    explanation: {
      'te-IN':
        'మొత్తం విద్యార్థులు ఎంతమందో చూడటానికి COUNT(*), మొత్తం మార్కులకు SUM(), సగటు కోసం AVG(), కనిష్ట-గరిష్టాల కోసం MIN(), MAX() మరియు తరగతుల వారీగా లెక్కించడానికి GROUP BY వాడతాము.',
      'en-IN':
        'Aggregate functions turn hundreds of rows into instant insights! COUNT(*) counts rows, SUM() totals values, AVG() calculates averages, MIN()/MAX() find extremes, and GROUP BY calculates those summaries separately per class or category.',
      'hi-IN':
        'COUNT(*), SUM(), AVG(), MIN() और MAX() पूरे डेटा का सारांश देते हैं। GROUP BY हर कक्षा या श्रेणी के अनुसार अलग-अलग औसत व गिनती दिखाता है।',
    },
    puzzleTitle: 'SQL Aggregate Functions Match',
    puzzlePrompt: 'Match each SQL summary function to its output:',
    puzzlePairs: [
      { clue: 'COUNT(*)', match: 'Total number of rows' },
      { clue: 'AVG(marks)', match: 'Average class marks' },
      { clue: 'MAX(marks) & MIN(marks)', match: 'Highest & lowest mark' },
      { clue: 'GROUP BY class_grade', match: 'One summary row per class' },
    ],
    quizQuestions: [
      {
        question: '1. Which SQL function counts how many student rows are in a table?',
        options: ['COUNT(*)', 'LEN(*)', 'ADD()', 'PRINT()'],
        correctIndex: 0,
        explanation: 'COUNT(*) totals the matching rows.',
      },
      {
        question: '2. What does SELECT AVG(marks) FROM students; calculate?',
        options: ['The mean average of all marks', 'Highest mark only', 'Row count', 'Column names'],
        correctIndex: 0,
        explanation: 'AVG computes the arithmetic mean.',
      },
      {
        question: '3. To calculate separate average marks for Class 8, Class 9, and Class 10 in one query, add:',
        options: ['GROUP BY class_grade', 'LIMIT 3', 'INSERT INTO', 'DROP'],
        correctIndex: 0,
        explanation: 'GROUP BY buckets rows cleanly by category before aggregating.',
      },
      {
        question: '4. Which pair returns the lowest and highest marks?',
        options: ['MIN(marks) and MAX(marks)', 'AVG and SUM', 'COUNT and LIMIT', 'ASC and DESC'],
        correctIndex: 0,
        explanation: 'MIN and MAX return lower and upper bounds.',
      },
      {
        question: '5. SUM(marks) works cleanly on which column data type?',
        options: ['Numeric columns (INT / FLOAT)', 'Image files', 'Passwords', 'Boolean strings'],
        correctIndex: 0,
        explanation: 'SUM totals numeric columns.',
      },
    ],
  },
  {
    topicKey: 'SQL and AI',
    unitNumber: 5,
    title: 'SQL and AI',
    simType: 'sql-groupby',
    explanation: {
      'te-IN':
        'SQL లో శుభ్రం చేసిన టేబుల్ డేటాను CSV ఫైల్‌గా Export చేసి Python & Machine Learning లోకి తీసుకుంటాము! తద్వారా AI మోడల్స్ తప్పులు లేకుండా చక్కగా నేర్చుకుంటాయి — మరియు వ్యక్తిగత డేటా గోప్యత (Privacy) పాటించాలి.',
      'en-IN':
        'All five units connect together here: clean SQL queries remove duplicates/NULLs, export structured CSV tables, load straight into Python & Machine Learning models for accurate predictions — while always safeguarding student data privacy!',
      'hi-IN':
        'यहाँ सभी पाँच इकाइयाँ जुड़ती हैं: SQL में साफ़ किया गया डेटा CSV के रूप में निर्यात होकर Python और ML मॉडल में जाता है, जबकि व्यक्तिगत डेटा की गोपनीयता हमेशा सुरक्षित रखी जाती है।',
    },
    puzzleTitle: 'Connect All 5 A2AI Units',
    puzzlePrompt: 'Match how SQL connects cleanly to the rest of AI:',
    puzzlePairs: [
      { clue: 'Clean WHERE col IS NOT NULL', match: 'Fixes missing data before ML' },
      { clue: 'CSV Export', match: 'Loads database table into Excel / Python' },
      { clue: 'Anonymize names/IDs', match: 'Protects student privacy for AI' },
      { clue: 'SQL -> Python -> ML', match: 'End-to-end A2AI data pipeline' },
    ],
    quizQuestions: [
      {
        question: '1. Why do AI engineers export SQL query results as CSV files?',
        options: [
          'Clean tabular CSV rows feed directly into Python, Excel, and ML trainers',
          'CSV deletes tables automatically',
          'Only to change screen wallpapers',
          'To hide column names',
        ],
        correctIndex: 0,
        explanation: 'CSV is the universal lightweight format linking SQL, Excel, and Python ML.',
      },
      {
        question: '2. Filtering WHERE marks IS NOT NULL before training an AI helps prevent:',
        options: ['Garbage In, Garbage Out errors', 'High accuracy', 'Clean charts', 'Valid sorting'],
        correctIndex: 0,
        explanation: 'Cleaning missing values prevents noisy or broken training.',
      },
      {
        question: '3. Before feeding student tables to an ML research model, why remove phone numbers/names?',
        options: ['To protect Data Privacy', 'To increase file size', 'To break syntax', 'To slow queries'],
        correctIndex: 0,
        explanation: 'Removing PII protects student identity and privacy.',
      },
      {
        question: '4. Which unit in A2AI stores data reliably for Python & ML?',
        options: ['Unit 5 · SQL & Databases', 'Unit 2 · PowerPoint fade', 'Printer tray', 'Monitor settings'],
        correctIndex: 0,
        explanation: 'SQL stores structured relational data cleanly.',
      },
      {
        question: '5. How do the 5 A2AI units form one pipeline?',
        options: [
          'SQL stores -> Excel visualizes -> Python automates -> ML learns -> AI Ethics keeps it fair & safe',
          'Five unrelated hobbies',
          'Word replaces databases forever',
          'Only slide animations',
        ],
        correctIndex: 0,
        explanation: 'Together all 5 units deliver the full data-to-responsible-AI cycle.',
      },
    ],
  },
];

export function getTopicExperience(topicTitle: string, unitNumber: number): TopicExperience {
  const lower = topicTitle.trim().toLowerCase();
  const exact = TOPIC_EXPERIENCES.find(
    (t) =>
      t.topicKey.toLowerCase() === lower ||
      lower.includes(t.topicKey.toLowerCase()) ||
      t.topicKey.toLowerCase().includes(lower)
  );
  if (exact) return exact;

  // Match composite lesson titles cleanly (e.g., "Generative AI, Prompting & Responsible AI Ethics")
  if (lower.includes('generative ai') || lower.includes('prompt')) {
    return (
      TOPIC_EXPERIENCES.find((t) => t.topicKey === 'Generative AI and prompting') ||
      TOPIC_EXPERIENCES[0]
    );
  }
  if (lower.includes('ethic') || lower.includes('safety')) {
    return (
      TOPIC_EXPERIENCES.find((t) => t.topicKey === 'Ethics and safety') || TOPIC_EXPERIENCES[0]
    );
  }
  if (lower.includes('project cycle')) {
    return (
      TOPIC_EXPERIENCES.find((t) => t.topicKey === 'The AI Project Cycle') || TOPIC_EXPERIENCES[0]
    );
  }

  return (
    TOPIC_EXPERIENCES.find((t) => t.unitNumber === unitNumber) || TOPIC_EXPERIENCES[0]
  );
}
