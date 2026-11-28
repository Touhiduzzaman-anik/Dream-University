export type CareerDomainId =
  | 'tech_ai'
  | 'business_finance'
  | 'healthcare_biotech'
  | 'law_civil_service'
  | 'creative_media'
  | 'research_academia';

export interface CareerDomainOption {
  id: CareerDomainId;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  iconName: string;
  popularSubjects: string[];
}

export const CAREER_DOMAINS: CareerDomainOption[] = [
  {
    id: 'tech_ai',
    titleEn: 'Tech, Software & AI',
    titleBn: 'টেকনোলজি, সফটওয়্যার ও এআই',
    descriptionEn: 'Software Engineering, Artificial Intelligence, Cybersecurity, Cloud & Embedded Systems',
    descriptionBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং, এআই, সাইবার সিকিউরিটি ও ক্লাউড সিস্টেমস',
    iconName: 'Cpu',
    popularSubjects: ['Computer Science & Engineering (CSE)', 'Electrical & Electronic Engineering (EEE)', 'Software Engineering', 'Data Science & AI'],
  },
  {
    id: 'business_finance',
    titleEn: 'Business, Finance & Entrepreneurship',
    titleBn: 'ব্যবসা, ফিন্যান্স ও উদ্যোক্তা',
    descriptionEn: 'Corporate Management, Investment Banking, Fintech, Marketing Strategy & Startups',
    descriptionBn: 'করপোরেট ম্যানেজমেন্ট, ইনভেস্টমেন্ট ব্যাংকিং, ফিনটেক ও স্টার্টআপ',
    iconName: 'TrendingUp',
    popularSubjects: ['BBA / Business Administration', 'Finance & Banking', 'Accounting & Information Systems', 'Marketing & E-Commerce'],
  },
  {
    id: 'healthcare_biotech',
    titleEn: 'Healthcare, Medicine & Biotech',
    titleBn: 'চিকিৎসা, স্বাস্থ্য ও বায়োটেকনোলজি',
    descriptionEn: 'Clinical Medicine, Pharmaceutical Science, Genetic Engineering & Public Health',
    descriptionBn: 'মেডিকেল/এমবিবিএস, ফার্মেসি, জেনেটিক ইঞ্জিনিয়ারিং ও জনস্বাস্থ্য',
    iconName: 'Stethoscope',
    popularSubjects: ['Medical / MBBS', 'Pharmacy', 'Biotechnology & Genetic Engineering', 'Biochemistry & Molecular Biology'],
  },
  {
    id: 'law_civil_service',
    titleEn: 'Law, Civil Service & Diplomacy',
    titleBn: 'আইন, সিভিল সার্ভিস ও কূটনীতি',
    descriptionEn: 'Legal Practice, Judicial Service, BCS Administration, Foreign Affairs & Public Policy',
    descriptionBn: 'আইন পেশা, জুডিশিয়ারি, বিসিএস প্রশাসন, পররাষ্ট্র নীতি ও গভর্ন্যান্স',
    iconName: 'Scale',
    popularSubjects: ['Law & Justice (LLB)', 'International Relations (IR)', 'Public Administration', 'Political Science'],
  },
  {
    id: 'creative_media',
    titleEn: 'Creative, Media & Architecture',
    titleBn: 'ক্রিয়েটিভ ডিজাইন, মিডিয়া ও আর্কিটেকচার',
    descriptionEn: 'Architecture, Mass Communication, Digital Journalism, Visual Design & Literature',
    descriptionBn: 'স্থাপত্যবিদ্যা, গণযোগাযোগ ও সাংবাদিকতা, ডিজিটাল মিডিয়া ও সাহিত্য',
    iconName: 'Palette',
    popularSubjects: ['Architecture', 'Mass Communication & Journalism', 'English & Media Studies', 'Graphic & UI/UX Design'],
  },
  {
    id: 'research_academia',
    titleEn: 'Research, Academia & Pure Sciences',
    titleBn: 'গবেষণা, অ্যাকাডেমিয়া ও মৌলিক বিজ্ঞান',
    descriptionEn: 'Theoretical Physics, Applied Mathematics, Economics, Chemical Sciences & University Teaching',
    descriptionBn: 'পদার্থবিজ্ঞান, ফলিত গণিত, অর্থনীতি, রসায়ন ও বিশ্ববিদ্যালয় শিক্ষকতা',
    iconName: 'Microscope',
    popularSubjects: ['Economics', 'Physics', 'Applied Mathematics', 'Chemistry'],
  },
];

export interface QuizOptionItem {
  id: string;
  labelEn: string;
  labelBn: string;
  subjectWeights: Record<string, number>;
}

export interface QuizQuestionItem {
  id: number;
  sectionNum: 1 | 2 | 3 | 4;
  sectionTitleEn: string;
  sectionTitleBn: string;
  promptEn: string;
  promptBn: string;
  options: [QuizOptionItem, QuizOptionItem, QuizOptionItem, QuizOptionItem];
}

export interface QuizRecommendationResult {
  topSubjects: Array<{
    name: string;
    matchPercentage: number;
    degreeTitle: string;
    careerOutlook: string;
    whyItFits: string;
  }>;
  identifiedCareerPath: string;
  personalitySummary: string;
}

// ---------------------------------------------------------------------------
// Path B: Career-to-Subject 40 Questions (Grouped into 4 Sections of 10)
// ---------------------------------------------------------------------------
const buildPathBQuestion = (
  id: number,
  sectionNum: 1 | 2 | 3 | 4,
  promptEn: string,
  promptBn: string,
  opts: [
    { labelEn: string; labelBn: string; weights: Record<string, number> },
    { labelEn: string; labelBn: string; weights: Record<string, number> },
    { labelEn: string; labelBn: string; weights: Record<string, number> },
    { labelEn: string; labelBn: string; weights: Record<string, number> }
  ]
): QuizQuestionItem => {
  const titles = [
    { en: 'Workplace & Core Activity Focus', bn: 'কর্মক্ষেত্র ও মূল কাজের ধরণ' },
    { en: 'Technical Tools & Problem-Solving', bn: 'টেকনিক্যাল টুলস ও সমস্যা সমাধান' },
    { en: 'Management, Communication & Team Dynamics', bn: 'টিমওয়ার্ক, যোগাযোগ ও ব্যবস্থাপনা' },
    { en: 'Long-term Impact & Future Horizons', bn: 'দীর্ঘমেয়াদী প্রভাব ও ভবিষ্যতের লক্ষ্য' },
  ];
  return {
    id,
    sectionNum,
    sectionTitleEn: titles[sectionNum - 1].en,
    sectionTitleBn: titles[sectionNum - 1].bn,
    promptEn,
    promptBn,
    options: [
      { id: `b_${id}_a`, labelEn: opts[0].labelEn, labelBn: opts[0].labelBn, subjectWeights: opts[0].weights },
      { id: `b_${id}_b`, labelEn: opts[1].labelEn, labelBn: opts[1].labelBn, subjectWeights: opts[1].weights },
      { id: `b_${id}_c`, labelEn: opts[2].labelEn, labelBn: opts[2].labelBn, subjectWeights: opts[2].weights },
      { id: `b_${id}_d`, labelEn: opts[3].labelEn, labelBn: opts[3].labelBn, subjectWeights: opts[3].weights },
    ],
  };
};

export const PATH_B_QUESTIONS: QuizQuestionItem[] = [
  // Section 1: Workplace & Core Activity Focus (Q1 - Q10)
  buildPathBQuestion(1, 1, 'In your dream work environment, what would you spend most hours doing?', 'আপনার স্বপ্নের কর্মক্ষেত্রে বেশিরভাগ সময় আপনি কী করতে পছন্দ করবেন?', [
    { labelEn: 'Building code, automated scripts, or engineering software architecture', labelBn: 'কোড লেখা, অটোমেশন তৈরি বা সফটওয়্যার আর্কিটেকচার নিয়ে কাজ', weights: { 'Computer Science & Engineering (CSE)': 5, 'Software Engineering': 4 } },
    { labelEn: 'Diagnosing patient health conditions or evaluating pharmaceutical compounds', labelBn: 'রোগীর স্বাস্থ্য পরীক্ষা বা ওষুধের কার্যকারিতা বিশ্লেষণ', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Negotiating deals, leading marketing campaigns, or analyzing financial statements', labelBn: 'ব্যবসায়িক ডিল, মার্কেটিং ক্যাম্পেইন বা আর্থিক হিসাব বিশ্লেষণ', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Analyzing legal cases, writing policies, or drafting architectural blueprints', labelBn: 'আইনি কেস স্টাডি, পলিসি ড্রাফট বা স্থাপত্যের নকশা প্রণয়ন', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(2, 1, 'When you read professional news, which headline catches your immediate attention?', 'পেশাদার খবরের শিরোনামে কোন বিষয়টি আপনার নজর সবচেয়ে আগে কাড়ে?', [
    { labelEn: 'Breakthroughs in Generative AI, Quantum Computing, or Cybersecurity', labelBn: 'জেনারেটিভ এআই, কোয়ান্টাম কম্পিউটিং বা সাইবার সিকিউরিটির নতুন উদ্ভাবন', weights: { 'Computer Science & Engineering (CSE)': 5, 'Data Science & AI': 4 } },
    { labelEn: 'Vaccine discovery, genetic engineering advances, or clinical trials', labelBn: 'নতুন ভ্যাকসিন আবিষ্কার, জিন প্রযুক্তির সাফল্য বা চিকিৎসা অগ্রগতি', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4 } },
    { labelEn: 'Venture capital funding, fintech unicorns, and stock market surges', labelBn: 'ভেঞ্চার ক্যাপিটাল ফান্ডিং, ফিনটেক ইউনিকর্ন এবং শেয়ার বাজারের গতিপ্রকৃতি', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Supreme Court verdicts, international geopolitical treaties, or urban planning', labelBn: 'সুপ্রিম কোর্টের ঐতিহাসিক রায়, ভূ-রাজনৈতিক চুক্তি বা নগর পরিকল্পনা', weights: { 'Law & Justice (LLB)': 4, 'International Relations (IR)': 4, 'Architecture': 3 } },
  ]),
  buildPathBQuestion(3, 1, 'What type of daily deliverable makes you feel proudest?', 'কোন ধরনের কাজ শেষ করতে পারলে আপনি সবচেয়ে বেশি তৃপ্তি পান?', [
    { labelEn: 'A deployed bug-free web app or functioning hardware IoT system', labelBn: 'একটি নিখুঁত কার্যকর সফটওয়্যার অ্যাপ অথবা ইলেকট্রনিক আইওটি সিস্টেম', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 5 } },
    { labelEn: 'A patient recovering health or a new synthesized laboratory medicine batch', labelBn: 'অসুস্থ মানুষের আরোগ্য লাভ বা গবেষণাগারে কার্যকর ওষুধের ব্যাচ তৈরি', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'A high-converting marketing funnel or a 25% revenue growth financial model', labelBn: 'একটি সফল ব্র্যান্ড ক্যাম্পেইন অথবা ২৫% মুনাফা বৃদ্ধির ফিন্যান্সিয়াল মডেল', weights: { 'BBA / Business Administration': 4, 'Economics': 4 } },
    { labelEn: 'A compelling legal brief that wins justice or an iconic physical building design', labelBn: 'একটি জোরালো আইনি যুক্তিপত্র অথবা দর্শনীয় দৃষ্টিনন্দন ভবনের ব্লুপ্রিন্ট', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathBQuestion(4, 1, 'How do you prefer collaborating in a high-stakes project?', 'একটি গুরুত্বপূর্ণ প্রজেক্টে আপনি কীভাবে কাজ করতে বেশি স্বাচ্ছন্দ্যবোধ করেন?', [
    { labelEn: 'Collaborating in agile sprints via GitHub, pull requests, and terminal reviews', labelBn: 'গিটহাবে কোড রিভিউ এবং অ্যাজাইল স্প্রিন্টের মাধ্যমে প্রোগ্রামারদের সাথে', weights: { 'Computer Science & Engineering (CSE)': 5, 'Software Engineering': 4 } },
    { labelEn: 'In a hospital ward or sterile biomedical lab alongside doctors and scientists', labelBn: 'হাসপাতালের ওয়ার্ডে অথবা বিশ্বমানের ল্যাবে চিকিৎসক ও বিজ্ঞানীদের সাথে', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'In corporate boardrooms pitching strategies to investors, stakeholders, and clients', labelBn: 'বোর্ডরুমে ক্লায়েন্ট ও ইনভেস্টরদের কাছে ব্যবসায়িক পরিকল্পনা উপস্থাপনে', weights: { 'BBA / Business Administration': 5, 'Marketing & E-Commerce': 4 } },
    { labelEn: 'In arbitration rooms, courtroom chambers, or design studios with blueprints', labelBn: 'কোর্টরুম, বিচারালয় অথবা আর্কিটেকচারাল ডিজাইন স্টুডিওতে', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(5, 1, 'Which international certification or license excites your career ambitions most?', 'কোন ধরনের আন্তর্জাতিক লাইসেন্স বা পেশাদার স্বীকৃতি আপনার সবচেয়ে কাঙ্ক্ষিত?', [
    { labelEn: 'AWS Certified Solutions Architect or Google Cloud Professional Data Engineer', labelBn: 'এডাব্লিউএস সার্টিফাইড ক্লাউড আর্কিটেক্ট বা গুগল ডেটা ইঞ্জিনিয়ার', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'BMDC Medical Registration, USMLE, or Registered Pharmacist Credential', labelBn: 'বিএমডিসি মেডিকেল প্র্যাকটিস রেজিস্ট্রেশন, ইউএসএমএলই বা ফার্মাসিস্ট লাইসেন্স', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'CFA (Chartered Financial Analyst) or PMP (Project Management Professional)', labelBn: 'সিএফএ (চার্টার্ড ফিন্যান্সিয়াল অ্যানালিস্ট) বা পিএমপি প্রজেক্ট ম্যানেজমেন্ট', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Bar Council Advocate License or IAB Professional Architect Certification', labelBn: 'বার কাউন্সিল অ্যাডভোকেট লাইসেন্স বা আইএবি রেজিস্টার্ড আর্কিটেক্ট স্বীকৃতি', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathBQuestion(6, 1, 'If assigned a research paper, what topic would you genuinely enjoy writing about?', 'কোন বিষয়ের ওপর রিসার্চ পেপার লিখতে দিলে আপনি মন থেকে আগ্রহ পাবেন?', [
    { labelEn: 'Benchmarking latency in neural network architectures and distributed databases', labelBn: 'নিউরাল নেটওয়ার্ক ও ডিস্ট্রিবিউটেড ডেটাবেজের পারফরম্যান্স বিশ্লেষণ', weights: { 'Computer Science & Engineering (CSE)': 5, 'Data Science & AI': 4 } },
    { labelEn: 'Cellular mechanisms of drug resistance or CRISPR gene-editing breakthroughs', labelBn: 'ক্যান্সার প্রতিরোধী ওষুধের কোষীয় প্রভাব বা ক্রিসপার জিন এডিটিং প্রযুক্তি', weights: { 'Biotechnology & Genetic Engineering': 5, 'Pharmacy': 4 } },
    { labelEn: 'Inflation dynamics, central bank monetary policy, or fintech disruption', labelBn: 'মুদ্রাস্ফীতি, কেন্দ্রীয় ব্যাংকের মুদ্রানীতি এবং ফিনটেকের অর্থনৈতিক প্রভাব', weights: { 'Economics': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Constitutional human rights safeguards or sustainable green building urbanism', labelBn: 'সংবিধান ও মৌলিক মানবাধিকার রক্ষা অথবা পরিবেশবান্ধব গ্রিন আর্কিটেকচার', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(7, 1, 'What is your reaction when a complex calculation or system breaks?', 'একটি জটিল হিসাব বা সিস্টেম কাজ না করলে আপনার প্রতিক্রিয়া কী হয়?', [
    { labelEn: 'Open debugger, isolate stack traces, and systematically solve the logic error', labelBn: 'কোডের ডিবাগার চালিয়ে ধাপে ধাপে এরর ট্রেস করে লজিক ফিক্স করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Recheck lab diagnostic biomarkers and medical lab reports carefully', labelBn: 'মেডিকেল টেস্ট রিপোর্ট ও বায়োমার্কার পুনরায় সতর্কতার সাথে পর্যালোচনা করা', weights: { 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Audit the financial ledger, formula sheet, or cash-flow statement for variance', labelBn: 'আর্থিক হিসাবের ব্যালেন্স শিট ও ক্যাশ-ফ্লো অডিট করে গরমিল খুঁজে বের করা', weights: { 'Accounting & Information Systems': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Re-examine legal precedents, statutory clauses, or architectural scale ratios', labelBn: 'আইনি ধারা, পূর্বের মামলার রায় অথবা স্কেলের মাপজোখ পুনরায় খতিয়ে দেখা', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(8, 1, 'Which global company or institution would you love to receive an offer from?', 'কোন বৈশ্বিক প্রতিষ্ঠানে কাজের সুযোগ পেলে আপনি সবচেয়ে আনন্দিত হবেন?', [
    { labelEn: 'Google, Microsoft, OpenAI, or a remote global Silicon Valley tech startup', labelBn: 'গুগল, মাইক্রোসফট, ওপেনএআই অথবা সিলিকন ভ্যালির শীর্ষ টেক কোম্পানি', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'World Health Organization (WHO), Pfizer, or Johns Hopkins Hospital', labelBn: 'বিশ্ব স্বাস্থ্য সংস্থা (ডাব্লিউএইচও), ফাইজার বা জনস হপকিন্স হাসপাতাল', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 5 } },
    { labelEn: 'Goldman Sachs, McKinsey & Company, Unilever, or the World Bank', labelBn: 'গোল্ডম্যান স্যাক্স, ম্যাককিনসি, ইউনিলিভার অথবা বিশ্বব্যাংক', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'United Nations High Commission, International Court of Justice, or Foster+Partners', labelBn: 'জাতিসংঘ, আন্তর্জাতিক আদালত (আইসিজে) অথবা ফস্টার অ্যান্ড পার্টনার্স আর্কিটেকচার', weights: { 'Law & Justice (LLB)': 5, 'International Relations (IR)': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(9, 1, 'In high school and college, what kind of project earned you the highest compliments?', 'কলেজে কোন ধরনের প্রজেক্টে আপনি শিক্ষক ও বন্ধুদের সবচেয়ে বেশি প্রশংসা পেয়েছিলেন?', [
    { labelEn: 'Science fair electronics robot, website, Python script, or mathematics Olympiad', labelBn: 'বিজ্ঞান মেলার রোবট প্রজেক্ট, ওয়েবসাইট, প্রোগ্রামিং বা গণিত অলিম্পিয়াড', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Biology dissection demonstration, botany herbarium, or health awareness booth', labelBn: 'জীববিজ্ঞান ডিসেকশন, উদ্ভিদ নমুনা সংগ্রহ বা স্বাস্থ্য সচেতনতামূলক ক্যাম্পেইন', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Business club festival organizer, sponsorship lead, or economics debate team', labelBn: 'বিজনেস ক্লাবের ফেস্ট আয়োজন, স্পন্সরশিপ সংগ্রহ বা ইকোনমিক্স ডিবেট', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'Inter-college debating champion, editorial magazine editor, or art exhibition model', labelBn: 'আন্তঃকলেজ বিতর্ক প্রতিযোগিতা চ্যাম্পিয়ন, ম্যাগাজিন সম্পাদনা বা আর্ট প্রদর্শনী', weights: { 'Law & Justice (LLB)': 5, 'Mass Communication & Journalism': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(10, 1, 'How do you view mathematical equations and data models?', 'গাণিতিক সমীকরণ ও ডেটা মডেলকে আপনি কীভাবে দেখেন?', [
    { labelEn: 'The universal language to build scalable software algorithms and simulations', labelBn: 'স্কেলেবল সফটওয়্যার ও অ্যালগরিদম তৈরির সর্বশ্রেষ্ঠ শক্তিশালী ভাষা', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Useful for clinical biostatistics, dosage calculation, and epidemiology curves', labelBn: 'ওষুধের সঠিক মাত্রা ও রোগের বিস্তার বিশ্লেষণের জন্য প্রয়োজনীয় বিজ্ঞান', weights: { 'Pharmacy': 4, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Crucial for portfolio returns, macro forecasting, and company equity valuations', labelBn: 'কোম্পানির শেয়ার মূল্যায়ন, রিটার্ন হিসাব ও অর্থনৈতিক পূর্বাভাসের হাতিয়ার', weights: { 'Finance & Banking': 5, 'Economics': 5 } },
    { labelEn: 'Helpful for structural load calculations or empirical legal sociological surveys', labelBn: 'স্থাপত্যের ভর বহন ক্ষমতা বা আইনি গবেষণার ডেটা যাচাইয়ের মাধ্যম', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 3 } },
  ]),

  // Section 2: Technical Tools & Problem-Solving (Q11 - Q20)
  buildPathBQuestion(11, 2, 'Which software tool or application would you be most eager to master?', 'কোন ধরনের প্রফেশনাল সফটওয়্যার টুল আপনি গভীর আগ্রহ নিয়ে শিখতে চাইবেন?', [
    { labelEn: 'VS Code, Git, Docker, PyTorch, and PostgreSQL database engines', labelBn: 'ভিএস কোড, গিট, ডকার, পাইটর্চ এবং পোস্টগ্রেসকিউএল ডেটাবেজ ইঞ্জিন', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Bioinformatics BLAST, molecular docking tools, or medical ultrasound software', labelBn: 'বায়োইনফরমেটিক্স ব্লাস্ট, মলিকুলার ডকিং টুলস বা মেডিকেল ডায়াগনস্টিক সফটওয়্যার', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4 } },
    { labelEn: 'Advanced Excel with Financial Modeling, PowerBI, and Bloomberg Terminal', labelBn: 'এডভান্সড এক্সেল ফিন্যান্সিয়াল মডেলিং, পাওয়ারবিআই এবং ব্লুমবার্গ টার্মিনাল', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'AutoCAD, Rhino, Revit 3D, or Westlaw Legal Database Research Systems', labelBn: 'অটোক্যাড, রাইনো ৩ডি অথবা আইনি গবেষণার ডিজিটাল আর্কাইভ সিস্টেম', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 4 } },
  ]),
  buildPathBQuestion(12, 2, 'When tackling a new problem, what is your initial instinct?', 'একটি নতুন জটিল সমস্যার মুখোমুখি হলে আপনার প্রথম মানসিক প্রতিক্রিয়া কী হয়?', [
    { labelEn: 'Deconstruct it into algorithmic input-process-output stages and write pseudo-code', labelBn: 'ইনপুট-প্রসেস-আউটপুটে ভাগ করে লজিক্যাল অ্যালগরিদম ডিজাইন করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Identify symptoms, biological underlying causes, and differential pathways', labelBn: 'লক্ষণগুলো চিহ্নিত করে জৈবিক কারণ ও প্রতিকার অনুসন্ধান করা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Calculate the return on investment (ROI), cost-benefit trade-offs, and risks', labelBn: 'লাভ-ক্ষতির অনুপাত, আরওআই (ROI) এবং সম্ভাব্য ঝুঁকি বিশ্লেষণ করা', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Examine constitutional rights, precedents, ethics, and human aesthetics', labelBn: 'আইনি নজির, নৈতিকতা ও মানবিক দৃষ্টিকোণ থেকে পর্যালোচনা করা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(13, 2, 'How do you feel about working with hardware, circuits, and physical components?', 'সার্কিট, ইলেকট্রনিক যন্ত্রাংশ ও হার্ডওয়্যার নিয়ে কাজ করতে কেমন লাগে?', [
    { labelEn: 'Love testing microcontrollers, microchips, power grids, and embedded sensors', labelBn: 'মাইক্রোকন্ট্রোলার, সেন্সর এবং ইলেকট্রনিক সার্কিট নিয়ে কাজ করতে ভালো লাগে', weights: { 'Electrical & Electronic Engineering (EEE)': 5, 'Computer Science & Engineering (CSE)': 3 } },
    { labelEn: 'Prefer microscope slides, spectrophotometers, and biochemical lab test tubes', labelBn: 'মাইক্রোস্কোপ স্লাইড ও রাসায়নিক ল্যাবরেটরির টেস্টটিউব নিয়ে কাজ করা বেশি পছন্দের', weights: { 'Pharmacy': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Prefer purely digital dashboards, business spreadsheets, and financial reports', labelBn: 'ডিজিটাল ড্যাশবোর্ড, বিজনেস স্প্রেডশিট ও অ্যানালিটিক্যাল রিপোর্ট পছন্দের', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 4 } },
    { labelEn: 'Enjoy physical architectural scale models, balsa wood structures, and drafting tools', labelBn: 'স্থাপত্যের স্কেল মডেল, কাঠের আর্কিটেকচারাল নকশা ও ড্রাফটিং টুলস পছন্দের', weights: { 'Architecture': 5 } },
  ]),
  buildPathBQuestion(14, 2, 'What role do you play when friends or classmates have a major disagreement?', 'সহপাঠী বা বন্ধুদের মধ্যে কোনো বিরোধ বাঁধলে আপনি কী ভূমিকা পালন করেন?', [
    { labelEn: 'Offer a rational, objective logic flow that removes emotions and fixes the root issue', labelBn: 'আবেগ বাদ দিয়ে নিরপেক্ষ লজিক দেখিয়ে মূল সমস্যার সমাধান বাতলে দেওয়া', weights: { 'Computer Science & Engineering (CSE)': 4, 'Economics': 4 } },
    { labelEn: 'Show deep empathy, check everyone’s physical/emotional well-being, and nurse morale', labelBn: 'গভীর সহানুভূতি দেখিয়ে সবার সুস্থতা নিশ্চিত করা ও সান্ত্বনা দেওয়া', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Negotiate a mutually profitable compromise where both parties feel they gained value', labelBn: 'উভয় পক্ষের জন্য লাভজনক একটি সম্মানজনক সমঝোতা তৈরি করে দেওয়া', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Listen to both arguments like a mediator and point out facts, fairness, and rights', labelBn: 'ন্যায়বিচারক হিসেবে উভয় পক্ষের যুক্তি শুনে সত্য ও অধিকারের পক্ষে কথা বলা', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathBQuestion(15, 2, 'Which type of reading material do you absorb most quickly?', 'কোন ধরনের বই বা লেখা আপনি একটানা গভীর মনোযোগ দিয়ে পড়তে পারেন?', [
    { labelEn: 'API documentations, programming tutorials, tech specs, and system whitepapers', labelBn: 'প্রোগ্রামিং টিউটোরিয়াল, টেক ডকুমেন্টেশন ও সিস্টেম আর্কিটেকচার পেপার', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Anatomy atlases, pathology journals, pharmacology books, and case studies', labelBn: 'অ্যানাটমি অ্যাটলাস, চিকিৎসা গবেষণা জার্নাল ও ফার্মাকোলজি বই', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Harvard Business Review, Forbes, The Economist, and market strategy analyses', labelBn: 'হার্ভার্ড বিজনেস রিভিউ, ফোর্বস ও দ্য ইকোনমিস্টের বিশ্লেষণমূলক নিবন্ধ', weights: { 'BBA / Business Administration': 5, 'Economics': 5 } },
    { labelEn: 'Law journals, constitutional commentaries, architectural design monographs', labelBn: 'আইন জার্নাল, সংবিধানের ব্যাখ্যা ও বিশ্বখ্যাত স্থাপত্যের সচিত্র মনোগ্রাফ', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(16, 2, 'If you were given a $50,000 grant, how would you invest it in your university years?', 'বিশ্ববিদ্যালয় জীবনে আপনাকে ৫০,০০০ ডলার অনুদান দেওয়া হলে কীভাবে ব্যবহার করবেন?', [
    { labelEn: 'Buy high-end GPU servers, cloud credits, and build an open-source AI platform', labelBn: 'হাই-এন্ড জিপিইউ সার্ভার ও ক্লাউড ক্রেডিট কিনে ওপেন সোর্স এআই প্ল্যাটফর্ম তৈরি করব', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Set up an advanced clinical genetic testing lab kit and research novel therapeutics', labelBn: 'অত্যাধুনিক জেনেটিক টেস্টিং ল্যাব কিট কিনে নতুন চিকিৎসা গবেষণায় ব্যয় করব', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4 } },
    { labelEn: 'Seed-fund a high-growth startup, test digital market demand, and scale products', labelBn: 'একটি সম্ভাবনাময় স্টার্টআপে বীজমূলধন বিনিয়োগ করে পণ্য বাজারজাত করব', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Establish a legal aid foundation for underprivileged citizens or a sustainable architecture lab', labelBn: 'অসহায় মানুষের জন্য আইনি সহায়তা ক্লিনিক বা পরিবেশবান্ধব হাউজিং স্টুডিও করব', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(17, 2, 'What kind of work rhythm suits your energy best?', 'কোন ধরনের কাজের ছন্দ আপনার মানসিক শক্তির সাথে সবচেয়ে ভালো মেলে?', [
    { labelEn: 'Deep-work asynchronous blocks: coding uninterrupted for 4 hours with headphones', labelBn: 'হেডফোন কানে দিয়ে একটানা ৪ ঘণ্টা কোনো ব্যাঘাত ছাড়া নিবিড় কোডিং করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Dynamic rounds: checking patients, lab results, and making immediate lifesaving decisions', labelBn: 'সারাদিন সক্রিয় থাকা: রোগী পরীক্ষা, রিপোর্ট পর্যালোচনা ও জরুরি সিদ্ধান্ত নেওয়া', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Diverse meeting cadence: strategy mornings, sales afternoons, networking evenings', labelBn: 'বৈচিত্র্যময় দিন: সকালে স্ট্র্যাটেজি মিটিং, দুপুরে সেলস প্রেজেন্টেশন ও সন্ধ্যায় নেটওয়ার্কিং', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Intense research & drafting sprints followed by passionate court argument sessions', labelBn: 'নিবিড় আইনি নথি গবেষণা ও ড্রাফটিং শেষে আত্মবিশ্বাসের সাথে যুক্তি উপস্থাপন', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathBQuestion(18, 2, 'Which global challenge do you feel most compelled to solve?', 'কোন বৈশ্বিক সংকট সমাধানে আপনার অবদান রাখার তীব্র ইচ্ছা কাজ করে?', [
    { labelEn: 'Cyber threats, ethical AI safety, and intelligent digital automation', labelBn: 'সাইবার নিরাপত্তা, নিরাপদ এআই প্রযুক্তি ও উন্নত অটোমেশন ব্যবস্থা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Cancer eradication, pandemic prevention, and affordable generic life-saving medicines', labelBn: 'ক্যান্সার নিরাময়, মহামারি প্রতিরোধ ও সবার জন্য সাশ্রয়ী জীবনরক্ষাকারী ওষুধ', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Poverty reduction, capital inequality, and building ethical scalable corporations', labelBn: 'দারিদ্র্য বিমোচন, অর্থনৈতিক বৈষম্য দূরীকরণ ও নৈতিক কর্পোরেট ব্যবস্থার বিকাশ', weights: { 'Economics': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Judicial reform, corruption elimination, and resilient climate-adaptive urban housing', labelBn: 'বিচার বিভাগের সংস্কার, সুশাসন প্রতিষ্ঠা ও জলবায়ু সহনশীল আধুনিক নগর নির্মাণ', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(19, 2, 'What subject in higher secondary did you find surprisingly intuitive?', 'এইচএসসিতে কোন বিষয়টি পড়ার সময় আপনার কাছে তুলনামূলক সহজ ও প্রাকৃতিক মনে হয়েছিল?', [
    { labelEn: 'Higher Math (Calculus, Coordinate Geometry, Vectors) or ICT C-Programming', labelBn: 'উচ্চতর গণিত (ক্যালকুলাস, জ্যামিতি, ভেক্টর) অথবা আইসিটি প্রোগ্রামিং', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Biology (Zoology, Human Physiology, Genetics, Botany)', labelBn: 'জীববিজ্ঞান (প্রাণিবিজ্ঞান, মানব শারীরবিদ্যা, জেনেটিক্স, উদ্ভিদবিজ্ঞান)', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Accounting, Business Organization, or Economics & Market Equilibrium', labelBn: 'হিসাববিজ্ঞান, ব্যবসায় সংগঠন ও ব্যবস্থাপনা অথবা অর্থনীতি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4, 'Economics': 4 } },
    { labelEn: 'Civics & Good Governance, English Literature, or Fine Arts / Technical Drawing', labelBn: 'পৌরনীতি ও সুশাসন, ইংরেজি সাহিত্য অথবা চারুকলা ও টেকনিক্যাল ড্রয়িং', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4, 'English & Media Studies': 4 } },
  ]),
  buildPathBQuestion(20, 2, 'When learning something new, what is your preferred mode?', 'নতুন কিছু শেখার সময় আপনার কোন পদ্ধতিটি সবচেয়ে কার্যকর মনে হয়?', [
    { labelEn: 'Building a working toy application or tinkering hands-on directly in code', labelBn: 'নিজে কোড লিখে সরাসরি একটি ছোট প্রজেক্ট বা অ্যাপ তৈরি করে পরীক্ষা করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Observing clinical demonstrations, case histories, and laboratory experiments', labelBn: 'সরাসরি প্র্যাকটিক্যাল ডেমো, কেস হিস্ট্রি ও ল্যাবরেটরি পরীক্ষা পর্যবেক্ষণ করা', weights: { 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Simulating business case competitions and analyzing company success/failure stories', labelBn: 'বিজনেস কেস স্টাডি সমাধান ও বড় কোম্পানির উত্থান-পতনের কারণ বিশ্লেষণ করা', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Analyzing legal landmark rulings and participating in mock trial moot courts', labelBn: 'ঐতিহাসিক মামলাসমূহের বিশ্লেষণ ও মক ট্রায়াল বা মুট কোর্টে যুক্তি দেওয়া', weights: { 'Law & Justice (LLB)': 5 } },
  ]),

  // Section 3: Management, Communication & Team Dynamics (Q21 - Q30)
  buildPathBQuestion(21, 3, 'When leading a 5-person team, what is your leadership style?', '৫ জনের একটি দলের নেতৃত্ব দেওয়ার সময় আপনার ভূমিকা কী হয়?', [
    { labelEn: 'Technical Lead: Architecting the technical stack and unblocking tricky logic bugs', labelBn: 'টেক লিড: পুরো আর্কিটেকচার ঠিক করা ও জটিল কোডের সমস্যা সমাধান করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Medical/Clinical Lead: Ensuring absolute precision, safety, and care standards', labelBn: 'ক্লিনিক্যাল হেড: কাজের প্রতিটি ধাপে শতভাগ নির্ভুলতা ও রোগীর সুরক্ষা নিশ্চিত করা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Product/Business Manager: Aligning budget, marketing timeline, and stakeholder targets', labelBn: 'বিজনেস ম্যানেজার: বাজেট নিয়ন্ত্রণ, মার্কেটিং ও দলের সবাইকে নির্দিষ্ট লক্ষ্যে রাখা', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Chief Counsel: Ensuring ethics, fair compliance, contract terms, and client rights', labelBn: 'লিগ্যাল কনসালট্যান্ট: নৈতিকতা, চুক্তিপত্র ও আইনি নিয়মকানুন নিশ্চিত করা', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathBQuestion(22, 3, 'How do you handle public speaking in front of 200 people?', '২০০ মানুষের সামনে বক্তব্য দেওয়ার সুযোগ পেলে আপনি কেমন অনুভব করবেন?', [
    { labelEn: 'Prefer sharing technical slides or live-demoing code rather than motivational speeches', labelBn: 'মোটিভেশনাল কথার চেয়ে টেকনিক্যাল স্লাইড ও কোড লাইভ ডেমো দেখাতে পছন্দ করব', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Confident sharing scientific/medical findings clearly with empathy and medical authority', labelBn: 'চিকিৎসা ও স্বাস্থ্য বিষয়ক বৈজ্ঞানিক সত্য আত্মবিশ্বাসের সাথে উপস্থাপন করব', weights: { 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Energized pitching big business visions, persuasive sales stories, and future roadmaps', labelBn: 'ব্যবসা বাড়ানোর চমৎকার আইডিয়া ও ভবিষ্যৎ পরিকল্পনা দিয়ে শ্রোতাদের মুগ্ধ করব', weights: { 'BBA / Business Administration': 5, 'Marketing & E-Commerce': 5 } },
    { labelEn: 'Electrifying presenting evidence, persuasive arguments, and constitutional civil rights', labelBn: 'যুক্তিতর্ক, জোরালো প্রমাণ ও নাগরিক অধিকার নিয়ে দৃঢ় কণ্ঠে বক্তব্য রাখব', weights: { 'Law & Justice (LLB)': 5, 'Mass Communication & Journalism': 4 } },
  ]),
  buildPathBQuestion(23, 3, 'What kind of recognition gives you the greatest internal validation?', 'কোন ধরনের স্বীকৃতি পেলে আপনার সবচেয়ে বড় প্রাপ্তি মনে হবে?', [
    { labelEn: 'Having millions of active users rely daily on software or algorithms you engineered', labelBn: 'আমার তৈরি সফটওয়্যার বা অ্যাপ লাখ লাখ মানুষ প্রতিদিন ব্যবহার করছে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Knowing a medical treatment protocol you administered saved a vulnerable human life', labelBn: 'আমার সঠিক চিকিৎসায় একজন সংকটাপন্ন রোগী নতুন জীবন ফিরে পেয়েছে', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Building a sustainable enterprise that creates 500 dignified high-paying jobs', labelBn: 'একটি সফল প্রতিষ্ঠান গড়ে তুলে ৫০০ মানুষের সম্মানজনক কর্মসংস্থান তৈরি করা', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'Winning a historic constitutional case protecting innocent citizens or designing an architectural icon', labelBn: 'নিরপরাধ মানুষের পক্ষে ঐতিহাসিক আইনি জয় পাওয়া বা জাতীয় স্থাপত্যের নকশা আঁকা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathBQuestion(24, 3, 'How do you structure your personal study notes and work schedules?', 'আপনার পড়াশোনা ও দৈনন্দিন রুটিন আপনি কীভাবে সাজাতে পছন্দ করেন?', [
    { labelEn: 'Notion, Markdown docs, automated calendar reminders, and modular GitHub repos', labelBn: 'নোশন, মার্কডাউন নোটস ও ক্যালেন্ডারে নিখুঁত সময় অনুযায়ী গুছিয়ে', weights: { 'Computer Science & Engineering (CSE)': 4 } },
    { labelEn: 'Color-coded biological anatomical diagrams, flashcards, and clinical mnemonic tables', labelBn: 'রঙিন অ্যানাটমি ডায়াগ্রাম, ফ্ল্যাশকার্ড ও মেডিকেল চার্ট দিয়ে মুখস্থ ও অনুধাবন', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Spreadsheets with milestone Gantt charts, financial trackers, and KPI targets', labelBn: 'স্প্রেডশিটে লক্ষ্যমাত্রা নির্ধারণ, ফিন্যান্সিয়াল ট্র্যাকার ও কেপিআই প্ল্যানিং', weights: { 'BBA / Business Administration': 4, 'Accounting & Information Systems': 5 } },
    { labelEn: 'Highlighted law books, structured case summaries, and physical visual sketchbooks', labelBn: 'হাইলাইটার দিয়ে আইনের ধারা দাগানো, ব্রিফ নোটস ও স্কেচবুকে নকশা আঁকা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(25, 3, 'When an unexpected emergency occurs, what is your mindset?', 'হঠাৎ কোনো জরুরি বা সংকটময় পরিস্থিতি তৈরি হলে আপনার মনোভাব কেমন থাকে?', [
    { labelEn: 'Calm, technical, and methodical: check server logs, isolate faults, rollback safely', labelBn: 'শান্ত ও লজিক্যাল: সার্ভার লগ দেখে সমস্যা চিহ্নিত করে নিরাপদে ঠিক করা', weights: { 'Computer Science & Engineering (CSE)': 4 } },
    { labelEn: 'Quick, decisive, and focused: prioritize ABC (Airway, Breathing, Circulation) triage', labelBn: 'দ্রুত ও দৃঢ়প্রতিজ্ঞ: জরুরি জীবনরক্ষামূলক পদক্ষেপ নিয়ে রোগীর সেবা নিশ্চিত করা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Strategic: manage communications, prevent financial losses, and preserve liquidity', labelBn: 'কৌশলী: অর্থনৈতিক ক্ষতি সামলে রাখা এবং দ্রুত বিকল্প সমাধান বের করা', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 5 } },
    { labelEn: 'Protective: secure constitutional legal rights, file immediate stay orders, defend fairness', labelBn: 'আইনি সুরক্ষা নিশ্চিত করা, অবিলম্বে স্থগিতাদেশ আবেদন ও অধিকার রক্ষা করা', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathBQuestion(26, 3, 'What type of intellectual debate excites you most during informal gatherings?', 'আড্ডায় কোন ধরনের তাত্ত্বিক বা বাস্তবিক বিতর্কে অংশ নিতে আপনার সবচেয়ে ভালো লাগে?', [
    { labelEn: 'Will Artificial General Intelligence (AGI) outsmart human engineering by 2030?', labelBn: 'আর্টিফিশিয়াল জেনারেল ইন্টেলিজেন্স (AGI) কি মানবজাতিকে ছাড়িয়ে যাবে?', weights: { 'Computer Science & Engineering (CSE)': 5, 'Data Science & AI': 4 } },
    { labelEn: 'Is human genetic modification ethical if it eradicates hereditary diseases?', labelBn: 'বংশগত রোগ দূর করতে মানব জিন রূপান্তর কি নৈতিকভাবে গ্রহণযোগ্য?', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4 } },
    { labelEn: 'Can decentralized blockchain cryptocurrencies replace central bank fiat currency?', labelBn: 'ক্রিপ্টোকারেন্সি কি ভবিষ্যতে কেন্দ্রীয় ব্যাংকের মুদ্রার বিকল্প হতে পারবে?', weights: { 'Finance & Banking': 5, 'Economics': 4 } },
    { labelEn: 'Should civil liberties ever be compromised for state security and national development?', labelBn: 'উন্নয়নের স্বার্থে কি নাগরিকের গণতান্ত্রিক অধিকার খর্ব করা সমর্থনযোগ্য?', weights: { 'Law & Justice (LLB)': 5, 'International Relations (IR)': 4 } },
  ]),
  buildPathBQuestion(27, 3, 'Which career risk would you be most comfortable taking?', 'ভবিষ্যতে কোন ধরনের ঝুঁকি নিতে আপনি মানসিকভাবে প্রস্তুত?', [
    { labelEn: 'Spending 9 months building a bold AI tech product that might fail or become huge', labelBn: 'একটি নতুন এআই টেক প্রোডাক্ট তৈরিতে ৯ মাস দেওয়া যা সফল বা ব্যর্থ হতে পারে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Long grueling years of medical residency and night shifts to master surgery', labelBn: 'দক্ষ সার্জন হতে বছরের পর বছর রাত জেগে হাসপাতালে কঠিন ট্রেনিং নেওয়া', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Leaving a salaried job to launch your own venture or managing investment assets', labelBn: 'চাকরি ছেড়ে নিজের নতুন ব্যবসা শুরু করা বা আর্থিক ফান্ড ম্যানেজ করার ঝুঁকি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Standing up in court against powerful establishments for public justice', labelBn: 'অন্যায়ের বিরুদ্ধে শক্তিশালী পক্ষের মুখোমুখি হয়ে আদালতে আইনি লড়াই করা', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathBQuestion(28, 3, 'How do you prefer evaluating whether your work was high quality?', 'আপনার কাজ ভালো হয়েছে কি না, তা আপনি কীভাবে পরিমাপ করতে চান?', [
    { labelEn: 'By verifiable unit test coverage, load benchmarks, and clean modular code', labelBn: 'টেস্ট কভারেজ, কাজের গতি ও কোডের মানের নিখুঁত প্রযুক্তিগত মানদণ্ডে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'By patient recovery biomarkers, diagnostic accuracy, and peer doctor approval', labelBn: 'রোগীর সুস্থতা ও নিরাময়ের নিখুঁত ক্লিনিক্যাল ফলাফলের মাধ্যমে', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'By audited balance sheets, profit margins, and market share percentage', labelBn: 'আর্থিক অডিট রিপোর্ট, মুনাফার হার এবং বাজারের শেয়ারের মাধ্যমে', weights: { 'Finance & Banking': 5, 'Accounting & Information Systems': 5 } },
    { labelEn: 'By judges accepting your arguments or people experiencing the beauty of your building', labelBn: 'আদালতের সন্তোষজনক রায় বা স্থাপত্যের নান্দনিকতা ও কার্যকারিতার মাধ্যমে', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathBQuestion(29, 3, 'What would your close friends say is your greatest natural superpower?', 'আপনার ঘনিষ্ঠ বন্ধুদের মতে আপনার সবচেয়ে বড় বিশেষ গুণ কোনটি?', [
    { labelEn: 'Logical problem solver who can fix any computer, phone, or tech puzzle', labelBn: 'যে কোনো প্রযুক্তিগত সমস্যা বা লজিক্যাল ধাঁধা চটজলদি সমাধান করতে পারা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Caring, observant healer who always knows what first-aid or medicine someone needs', labelBn: 'সবার যতœ নেওয়া ও কে অসুস্থ হলে কী করা উচিত তা জানা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Persuasive dealmaker who knows how to budget money and organize events profitably', labelBn: 'টাকার সঠিক হিসাব রাখা এবং সুন্দরভাবে যে কাউকে নিজের যুক্তিতে রাজি করানো', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Passionate debater with strong opinions on justice, rules, and human rights', labelBn: 'যুক্তি দিয়ে কথা বলা এবং অন্যায় দেখলে নিয়ম ও অধিকারের পক্ষে দাঁড়ানো', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathBQuestion(30, 3, 'Which internship would you jump at the chance to take this summer?', 'এই গ্রীষ্মে কোন ইন্টার্নশিপটি পেলে আপনি সাথে সাথে যোগ দেবেন?', [
    { labelEn: 'Software Engineering Intern at a top high-growth tech platform in Dhaka or remote', labelBn: 'শীর্ষস্থানীয় টেক প্রতিষ্ঠানে সফটওয়্যার ইঞ্জিনিয়ারিং ইন্টার্ন', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Clinical Shadowing Intern at a major medical college hospital or biotech lab', labelBn: 'মেডিকেল কলেজ হাসপাতালে বা বায়োটেক ল্যাবে ক্লিনিক্যাল ইন্টার্ন', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Management Trainee Intern at a multinational bank or corporate FMCG company', labelBn: 'মাল্টিন্যাশনাল ব্যাংক বা শীর্ষ করপোরেট প্রতিষ্ঠানে ম্যানেজমেন্ট ট্রেইনি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Legal Clerk Intern with a Senior Supreme Court Advocate or architectural firm', labelBn: 'সুপ্রিম কোর্টের সিনিয়র আইনজীবীর চেম্বারে বা আর্কিটেকচার ফার্মে ইন্টার্ন', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),

  // Section 4: Industry Impact & Future Career Horizons (Q31 - Q40)
  buildPathBQuestion(31, 4, 'In 10 years, where do you want your daily workplace to be located?', '১০ বছর পর আপনি কোন ধরনের কর্মস্থলে বসে কাজ করতে চান?', [
    { labelEn: 'Modern tech campus or high-speed home office working globally across time zones', labelBn: 'আধুনিক টেক অফিস অথবা হোম-অফিসে বসে বিশ্বজুড়ে রিমোট কাজ করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'State-of-the-art medical center, specialized surgical suite, or research hospital', labelBn: 'উন্নত মেডিকেল সেন্টার, সার্জিক্যাল অপারেশন থিয়েটার বা রিসার্চ হাসপাতাল', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'High-rise financial district tower or dynamic headquarters of your own enterprise', labelBn: 'বাণিজ্যিক এলাকার গগনচুম্বী ভবন অথবা নিজের প্রতিষ্ঠিত করপোরেট হেডকোয়ার্টার', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Supreme Court chambers, government secretariats, or design studio workshops', labelBn: 'সুপ্রিম কোর্ট চেম্বার, বাংলাদেশ সচিবালয় অথবা ডিজাইন স্টুডিও ওয়ার্কশপ', weights: { 'Law & Justice (LLB)': 5, 'Public Administration': 4, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(32, 4, 'Which professional title on a business card gives you the greatest rush?', 'কোন পদবীটি আপনার ভিজিটিং কার্ডে দেখতে সবচেয়ে আকর্ষণীয় মনে হয়?', [
    { labelEn: 'Principal AI Engineer / Chief Technology Officer (CTO)', labelBn: 'প্রিন্সিপাল এআই ইঞ্জিনিয়ার / চিফ টেকনোলজি অফিসার (CTO)', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Consultant Physician / Specialist Surgeon / Chief Pharmacist', labelBn: 'কনসালট্যান্ট ফিজিশিয়ান / স্পেশালিস্ট সার্জন / চিফ ফার্মাসিস্ট', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Managing Director / Chief Executive Officer (CEO) / Portfolio Manager', labelBn: 'ম্যানেজিং ডিরেক্টর / চিফ এক্সিকিউটিভ অফিসার (CEO) / পোর্টফোলিও ম্যানেজার', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 5 } },
    { labelEn: 'Senior Advocate, Supreme Court of Bangladesh / Lead Urban Architect', labelBn: 'সিনিয়র অ্যাডভোকেট, সুপ্রিম কোর্ট / প্রধান নগর স্থপতি', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathBQuestion(33, 4, 'How do you want to contribute to the economic development of Bangladesh?', 'বাংলাদেশের সার্বিক অর্থনৈতিক উন্নয়নে আপনি কীভাবে অবদান রাখতে চান?', [
    { labelEn: 'Boost national software export earnings to $5 Billion via indigenous tech platforms', labelBn: 'সফটওয়্যার রপ্তানি বাড়িয়ে দেশকে বিলিয়ন ডলারের ডিজিটাল অর্থনীতিতে রূপান্তর', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Modernize healthcare infrastructure so no Bangladeshi has to travel abroad for treatment', labelBn: 'স্বাস্থ্যসেবা উন্নত করা যাতে চিকিৎসার জন্য কোনো রোগীকে বিদেশে যেতে না হয়', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Attract foreign direct investment (FDI) and create globally competitive industries', labelBn: 'বিদেশি বিনিয়োগ আকর্ষণ করে দেশে শক্তিশালী শিল্প প্রতিষ্ঠান গড়ে তোলা', weights: { 'Economics': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Establish unbreakable rule of law and build sustainable flood-resilient smart cities', labelBn: 'আইনের সুশাসন প্রতিষ্ঠা করা এবং পরিবেশবান্ধব আধুনিক স্মার্ট নগরী নির্মাণ', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(34, 4, 'Which master’s degree or postgraduate path would you likely pursue later?', 'স্নাতক শেষ করে পরবর্তীতে কোন ধরনের মাস্টার্স বা উচ্চতর ডিগ্রি নিতে আগ্রহী হবেন?', [
    { labelEn: 'M.Sc. in Artificial Intelligence, Computer Engineering, or Data Science', labelBn: 'এমএসসি ইন এআই, কম্পিউটার ইঞ্জিনিয়ারিং বা ডেটা সায়েন্স', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'FCPS, MD/MS Specialization, or M.Pharm in Clinical Pharmacology', labelBn: 'এফসিপিএস, এমডি/এমএস স্পেশালাইজেশন বা ক্লিনিক্যাল ফার্মেসি', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'MBA from a top business school or Master of Finance & Economic Policy', labelBn: 'শীর্ষ বিজনেস স্কুল থেকে এমবিএ অথবা মাস্টার্স ইন ফিন্যান্স অ্যান্ড পলিসি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'LL.M. in International Law & Arbitration or Master of Urban Architecture', labelBn: 'এলএলএম (মাস্টার্স অব লজ) অথবা মাস্টার অফ আরবান আর্কিটেকচার', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(35, 4, 'When studying difficult coursework, what keeps you awake and focused?', 'কঠিন বিষয় পড়ার সময় কোন ভাবনাটি আপনাকে সবচেয়ে বেশি উদ্দীপ্ত রাখে?', [
    { labelEn: 'The thrill of making complex logic finally compile and run with blazing speed', labelBn: 'একটি জটিল কোড যখন নিখুঁতভাবে রান করে তখন যে অসাধারণ অনুভূতি হয়', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'The sacred responsibility that real human lives will depend on your accurate knowledge', labelBn: 'আমার অর্জিত জ্ঞানের ওপর ভবিষ্যতে বাস্তব মানুষের জীবন নির্ভর করবে—এই দায়িত্ববোধ', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'The excitement of building market-dominating strategies and financial freedom', labelBn: 'বাজারে নেতৃত্ব দেওয়ার মতো স্ট্র্যাটেজি সাজানো ও আর্থিক স্বাবলম্বী হওয়ার আনন্দ', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 5 } },
    { labelEn: 'The passion to defend the defenseless and leave a physical legacy in concrete', labelBn: 'অন্যায় রুখে দিয়ে সমাজে ন্যায়বিচার নিশ্চিত করার অথবা যুগান্তকারী স্থাপনা তৈরির প্রত্যয়', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(36, 4, 'Which type of intellectual puzzle do you enjoy solving with friends?', 'বন্ধুদের সাথে কোন ধরনের ধাঁধা বা তর্ক নিয়ে বসতে আপনার আনন্দ হয়?', [
    { labelEn: 'Debugging competitive programming challenges, algorithmic riddles, or cryptography', labelBn: 'প্রোগ্রামিং সমস্যা, অ্যালগরিদমিক ধাঁধা বা ক্রিপ্টোগ্রাফি কোড ক্র্যাক করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Solving medical mystery cases based on blood tests, symptoms, and medical history', labelBn: 'মেডিকেল কেস স্টাডি পড়ে লক্ষণ মিলিয়ে সঠিক রোগ নির্ণয়ের বুদ্ধিবৃত্তিক চর্চা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Analyzing why a popular brand went bankrupt while a competitor captured the market', labelBn: 'একটি বড় ব্র্যান্ড কেন দেউলিয়া হলো আর অন্যটি কেন সফল হলো—তা বিশ্লেষণ', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'Interpreting constitutional grey areas or designing creative floor layouts for tricky plots', labelBn: 'সংবিধানের জটিল ধারার যৌক্তিক ব্যাখ্যা খোঁজা বা সীমিত জমিতে আধুনিক বাড়ির প্ল্যান', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(37, 4, 'How do you feel about continuous learning after university graduation?', 'বিশ্ববিদ্যালয় জীবন শেষ হওয়ার পরও সারাজীবন নতুন জ্ঞান শেখার ব্যাপারে আপনার দৃষ্টিভঙ্গি কী?', [
    { labelEn: 'Excited! Tech frameworks change every 2 years; I thrive on constant innovation', labelBn: 'খুবই আনন্দিত! টেক দুনিয়ায় প্রতি ২ বছর পর নতুনত্ব আসে, তাই শেখা আমার প্যাশন', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Committed: Medical science advances daily, and doctors must remain lifelong students', labelBn: 'অঙ্গীকারবদ্ধ: চিকিৎসাবিজ্ঞান প্রতিনিয়ত এগোচ্ছে, তাই আজীবন শিক্ষার্থী থাকা আবশ্যক', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Adaptive: Markets evolve, customer psychology shifts, and financial rules change', labelBn: 'পরিবর্তনশীল: বাজার ও ভোক্তার পছন্দ প্রতিনিয়ত বদলায়, তাই নতুন ট্রেন্ড জানা জরুরি', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 4 } },
    { labelEn: 'Scholarly: Legal statutory amendments and design techniques require constant mastery', labelBn: 'আইনি সংস্কার ও নতুন ডিজাইন টেকনোলজি নিয়ে সবসময় আপডেট থাকা উপভোগ করি', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(38, 4, 'Which digital or physical workspace item would you cherish on your desk?', 'আপনার পড়ার বা কাজের টেবিলে কোন জিনিসটি দেখতে আপনার সবচেয়ে ভালো লাগবে?', [
    { labelEn: 'Dual 4K monitors, mechanical clicky keyboard, and Raspberry Pi testing board', labelBn: 'দুটো ৪কে মনিটর, মেকানিক্যাল কিবোর্ড এবং রাসবেরি পাই সার্কিট বোর্ড', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Littmann Cardiology Stethoscope and a classic Netter’s Anatomy manual', labelBn: 'একটি লিটম্যান কার্ডিওলজি স্টেথোস্কোপ ও ক্লাসিক অ্যানাটমি সহায়িকা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Multi-screen financial ticker, sleek business laptop, and leather journal', labelBn: 'লাইভ মার্কেট ট্র্যাকার স্ক্রিন, প্রিমিয়াম ল্যাপটপ এবং লেদার ডায়েরি', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Brass Scales of Justice, Gavel, or precision drafting compass and 3D ruler', labelBn: 'ন্যায়বিচারের প্রতীক দাঁড়িপাল্লা অথবা সূক্ষ্ম ড্রাফটিং কম্পাস ও ৩ডি আর্কিটেকচার স্কেল', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathBQuestion(39, 4, 'What is your overarching career definition of ultimate success?', 'আপনার দৃষ্টিতে ক্যারিয়ারের চূড়ান্ত সাফল্যের সংজ্ঞা কী?', [
    { labelEn: 'Architecting digital systems that millions rely on without ever crashing', labelBn: 'এমন একটি টেক সিস্টেম তৈরি করা যা কোটি কোটি মানুষ নির্বিঘ্নে বিশ্বাস করে ব্যবহার করে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Being trusted as a consummate physician who heals patients with expertise and compassion', labelBn: 'দক্ষতা ও মানবতার সমন্বয়ে একজন বিশ্বস্ত চিকিৎসক হিসেবে মানুষের প্রাণ রক্ষা করা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Leading corporate market transformation and creating massive stakeholder wealth', labelBn: 'করপোরেট খাতে বিপ্লব ঘটানো এবং দেশের অর্থনীতিতে বড় মাপের মূল্য সংযোজন করা', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Protecting the constitutional fabric of the nation or shaping its national skyline', labelBn: 'দেশের সংবিধানে ন্যায়বিচার রক্ষা করা অথবা দেশের স্থাপত্যে চিরস্থায়ী ছাপ রাখা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathBQuestion(40, 4, 'Final reflection: What is the primary lens through which you examine the world?', 'চূড়ান্ত প্রশ্ন: পুরো পৃথিবীকে আপনি মূলত কোন দৃষ্টিভঙ্গি বা লেন্স দিয়ে দেখতে পছন্দ করেন?', [
    { labelEn: 'Algorithms, logic, data structures, and technological automation', labelBn: 'অ্যালগরিদম, লজিক, ডেটা কাঠামো ও প্রযুক্তির অপার সম্ভাবনা', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 3 } },
    { labelEn: 'Human anatomy, life sciences, healing, and compassionate clinical care', labelBn: 'মানবদেহ, জীবনবিজ্ঞান, রোগ নিরাময় ও মানবিক চিকিৎসা সেবা', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Commerce, financial strategy, organizational growth, and market forces', labelBn: 'বাণিজ্য, অর্থনৈতিক কৌশল, করপোরেট প্রবৃদ্ধি ও বাজার ব্যবস্থার শক্তি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4, 'Economics': 4 } },
    { labelEn: 'Justice, equity, human rights, and physical built environments', labelBn: 'ন্যায়বিচার, আইনের শাসন, সামাজিক সাম্য এবং মানববান্ধব টেকসই স্থাপত্য', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
];

// ---------------------------------------------------------------------------
// Path C: 40 Psychometric, Interest & Aptitude Questions
// ---------------------------------------------------------------------------
const buildPathCQuestion = (
  id: number,
  sectionNum: 1 | 2 | 3 | 4,
  promptEn: string,
  promptBn: string,
  opts: [
    { labelEn: string; labelBn: string; weights: Record<string, number> },
    { labelEn: string; labelBn: string; weights: Record<string, number> },
    { labelEn: string; labelBn: string; weights: Record<string, number> },
    { labelEn: string; labelBn: string; weights: Record<string, number> }
  ]
): QuizQuestionItem => {
  const titles = [
    { en: 'Natural Curiosities & Cognitive Flow', bn: 'স্বাভাবিক আগ্রহ ও চিন্তা করার ধরণ' },
    { en: 'Analytical vs Creative Problem Solving', bn: 'বিশ্লেষণাত্মক বনাম সৃজনশীল সমাধান' },
    { en: 'Social Dynamics & Execution Preferences', bn: 'সামাজিক মিথস্ক্রিয়া ও কাজের অভ্যাস' },
    { en: 'Core Personal Values & Purpose', bn: 'নৈতিক মূল্যবোধ ও জীবনের উদ্দেশ্য' },
  ];
  return {
    id,
    sectionNum,
    sectionTitleEn: titles[sectionNum - 1].en,
    sectionTitleBn: titles[sectionNum - 1].bn,
    promptEn,
    promptBn,
    options: [
      { id: `c_${id}_a`, labelEn: opts[0].labelEn, labelBn: opts[0].labelBn, subjectWeights: opts[0].weights },
      { id: `c_${id}_b`, labelEn: opts[1].labelEn, labelBn: opts[1].labelBn, subjectWeights: opts[1].weights },
      { id: `c_${id}_c`, labelEn: opts[2].labelEn, labelBn: opts[2].labelBn, subjectWeights: opts[2].weights },
      { id: `c_${id}_d`, labelEn: opts[3].labelEn, labelBn: opts[3].labelBn, subjectWeights: opts[3].weights },
    ],
  };
};

export const PATH_C_QUESTIONS: QuizQuestionItem[] = [
  // Section 1: Natural Curiosities & Cognitive Flow (Q1 - Q10)
  buildPathCQuestion(1, 1, 'When you have a completely free weekend, what activity revitalizes you most?', 'সম্পূর্ণ অবসর সময়ে কোন কাজটি করলে আপনার মানসিক শক্তি ফিরে আসে?', [
    { labelEn: 'Solving logical puzzles, tinkering with electronics, or exploring new apps', labelBn: 'লজিক্যাল পাজল সমাধান, ইলেকট্রনিক্স নিয়ে পরীক্ষা বা নতুন সফটওয়্যার শেখা', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 3 } },
    { labelEn: 'Watching nature documentaries, science videos, or learning health facts', labelBn: 'প্রকৃতি, চিকিৎসাবিজ্ঞান বা স্বাস্থ্য সম্পর্কিত তথ্যচিত্র ও ভিডিও দেখা', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 3 } },
    { labelEn: 'Organizing social activities, budgeting, or brainstorming commercial ideas', labelBn: 'বন্ধুদের নিয়ে অনুষ্ঠান আয়োজন, খরচ হিসাব বা কোনো নতুন ব্যবসার আইডিয়া ভাবা', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 3 } },
    { labelEn: 'Writing reflective journals, reading novels, or drawing/designing room layouts', labelBn: 'ডায়েরি লেখা, সাহিত্য ও দর্শন নিয়ে পড়া অথবা ঘর বা ভবনের নকশা আঁকা', weights: { 'Law & Justice (LLB)': 3, 'English & Media Studies': 4, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(2, 1, 'Which kind of problem naturally triggers your curiosity to investigate?', 'কোন ধরনের সমস্যা দেখলে আপনার মনে জানার ও সমাধানের তীব্র ইচ্ছা জাগে?', [
    { labelEn: 'Why an automated system failed or how algorithms predict human behavior', labelBn: 'একটি অটোমেটেড সিস্টেম কেন কাজ করছে না বা কীভাবে অ্যালগরিদম কাজ করে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Why certain biological diseases occur and how treatments cure them internally', labelBn: 'কেন মানুষের শরীরে জটিল রোগ হয় এবং কোন ওষুধে তা কীভাবে নিরাময় হয়', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Why one shop attracts 1,000 customers daily while its neighbor attracts none', labelBn: 'কেন একটি ব্যবসা প্রচুর কাস্টমার পায় আর অন্যটি লোকসানে পড়ে বন্ধ হয়ে যায়', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'Why unfair social rules persist and what legal changes could establish justice', labelBn: 'কেন সমাজে বৈষম্য তৈরি হয় এবং কোন আইনি পদক্ষেপে তা দূর করা যায়', weights: { 'Law & Justice (LLB)': 5, 'International Relations (IR)': 4 } },
  ]),
  buildPathCQuestion(3, 1, 'How does your brain instinctively process new information?', 'নতুন তথ্য বোঝার সময় আপনার মস্তিষ্ক কীভাবে সেটি বেশি সহজে গ্রহণ করে?', [
    { labelEn: 'Through structured flowcharts, code blocks, and systematic math rules', labelBn: 'ধাপে ধাপে ফ্লোচার্ট, লজিক্যাল কোড ও গাণিতিক সূত্রের মাধ্যমে', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Through detailed anatomical cross-sections and living biological systems', labelBn: 'বাস্তব অঙ্গসংস্থানিক ডায়াগ্রাম ও জীবন্ত প্রাকৃতিক প্রক্রিয়ার মাধ্যমে', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Through real-world case studies, financial metrics, and market trends', labelBn: 'বাস্তব জীবনের ব্যবসায়িক উদাহরণ, আর্থিক হিসাব ও লাভ-ক্ষতির মাধ্যমে', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 5 } },
    { labelEn: 'Through philosophical essays, legal debates, metaphors, and visual sketches', labelBn: 'দার্শনিক আলোচনা, আইনি যুক্তি, সাহিত্যের রূপক ও দৃষ্টিগ্রাহ্য ছবির মাধ্যমে', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 4, 'English & Media Studies': 4 } },
  ]),
  buildPathCQuestion(4, 1, 'If you visit a museum or historical landmark, which section do you linger in longest?', 'জাদুঘর বা ঐতিহাসিক স্থানে গেলে আপনি কোন গ্যালারিতে বেশি সময় কাটান?', [
    { labelEn: 'The technological inventions, clocks, computational machines, and navigation tools', labelBn: 'প্রাচীন বৈজ্ঞানিক আবিষ্কার, ঘড়ি, গণনা যন্ত্র ও প্রযুক্তির গ্যালারি', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 5 } },
    { labelEn: 'The human biology, prehistoric evolution, herbal medicine, and botanical displays', labelBn: 'মানব বিবর্তন, ভেষজ চিকিৎসাবিদ্যা ও প্রাকৃতিক জীববৈচিত্র্যের গ্যালারি', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4 } },
    { labelEn: 'The ancient trade routes, coinage, merchant guilds, and economic artifacts', labelBn: 'প্রাচীন বাণিজ্য পথ, মুদ্রা, রেশম পথ ও অর্থনৈতিক ইতিহাসের গ্যালারি', weights: { 'Economics': 5, 'Finance & Banking': 4 } },
    { labelEn: 'The monumental architecture blueprints, legal decrees, and royal charters', labelBn: 'ঐতিহাসিক স্থাপত্যের নকশা, প্রাচীন সংবিধান, আইন ও সনদের প্রদর্শনী', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 4 } },
  ]),
  buildPathCQuestion(5, 1, 'When asked to solve an open-ended puzzle, how do you begin?', 'একটি উন্মুক্ত চ্যালেঞ্জের মুখোমুখি হলে আপনি কীভাবে কাজ শুরু করেন?', [
    { labelEn: 'Write down test cases, break it into modular sub-problems, and solve step-by-step', labelBn: 'সমস্যাটিকে ছোট ছোট অংশে ভাগ করে লজিক্যালি ধাপে ধাপে আগানো', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Search for underlying scientific mechanisms and verified experimental facts', labelBn: 'বৈজ্ঞানিক কারণ ও পরীক্ষিত তথ্যের ভিত্তিতে মূল কারণ অনুসন্ধান করা', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Look at what others have done, calculate resources needed, and set deadlines', labelBn: 'প্রয়োজনীয় বাজেট ও সম্পদের হিসাব করে কার্যকর সময়সীমা নির্ধারণ করা', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Brainstorm creative possibilities, draw mind-maps, and question standard rules', labelBn: 'গতানুগতিক নিয়মকে প্রশ্নবিদ্ধ করে সৃজনশীল আইডিয়ার মাইন্ড-ম্যাপ তৈরি করা', weights: { 'Architecture': 4, 'English & Media Studies': 4, 'Law & Justice (LLB)': 3 } },
  ]),
  buildPathCQuestion(6, 1, 'What kind of conversation leaves you feeling energised and inspired?', 'কোন বিষয়ে আলোচনা বা আড্ডা শেষে আপনি মানসিকভাবে সবচেয়ে বেশি অনুপ্রাণিত বোধ করেন?', [
    { labelEn: 'How emerging AI will revolutionize software and build intelligent machines', labelBn: 'ভবিষ্যতে কৃত্রিম বুদ্ধিমত্তা কীভাবে সফটওয়্যার ও প্রযুক্তির গতিপথ বদলে দেবে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'How modern medicine and genetic science can prolong human health and eradicate illness', labelBn: 'আধুনিক চিকিৎসা ও জেনেটিক্স কীভাবে জটিল রোগ নিরাময় করে মানুষের আয়ু বাড়াতে পারে', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'How innovative entrepreneurs start from zero and build multi-million dollar corporations', labelBn: 'কীভাবে শূন্য থেকে শুরু করে একটি সফল আন্তর্জাতিক ব্যবসা প্রতিষ্ঠান গড়ে তোলা যায়', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'How courageous advocates defend human justice or how architects shape iconic cities', labelBn: 'কীভাবে সাহসী আইনি লড়াইয়ে ন্যায়বিচার অর্জিত হয় বা সুন্দর শহরের রূপরেখা তৈরি হয়', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(7, 1, 'What was your favorite part of school laboratory classes?', 'স্কুল-কলেজে ল্যাব ক্লাসের কোন অংশটি আপনার সবচেয়ে উপভোগ্য লাগত?', [
    { labelEn: 'Programming loops on the computer or seeing logic gates switch on', labelBn: 'কম্পিউটারে প্রোগ্রাম রান করানো অথবা ইলেকট্রনিক লজিক গেটের কার্যক্রম দেখা', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Looking through the microscope at cell structures or dissecting biological specimens', labelBn: 'অণুবীক্ষণ যন্ত্রে কোষের গঠন দেখা অথবা জীবদেহের অভ্যন্তরীণ অংশ পর্যবেক্ষণ', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Tabulating experimental survey data, finding averages, and charting graphs', labelBn: 'পরীক্ষার বিভিন্ন উপাত্ত সংগ্রহ করে ছক তৈরি ও গ্রাফ এঁকে সিদ্ধান্তে পৌঁছানো', weights: { 'Economics': 4, 'BBA / Business Administration': 4 } },
    { labelEn: 'Drawing the diagrams with neat labels, artistic shading, and precise scales', labelBn: 'খাতায় সুন্দর করে স্কেল মেনে চিত্রাঙ্কন ও লেবেলিং নিখুঁতভাবে ফুটিয়ে তোলা', weights: { 'Architecture': 5, 'English & Media Studies': 3 } },
  ]),
  buildPathCQuestion(8, 1, 'If you had to read a 400-page book in 3 days, which topic would you finish without fatigue?', '৩ দিনে ৪০০ পৃষ্ঠার একটি বই পড়তে হলে কোন বিষয়ে আপনি ক্লান্তি ছাড়া শেষ করতে পারবেন?', [
    { labelEn: 'A comprehensive guide to modern machine learning, systems, and algorithms', labelBn: 'মেশিন লার্নিং, সিস্টেমস এবং অ্যালগরিদমের সম্পূর্ণ নির্দেশিকা বই', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'A fascinating history of medical breakthroughs, brain science, and human surgery', labelBn: 'চিকিৎসাবিজ্ঞানের অবিস্মরণীয় উদ্ভাবন, মস্তিষ্ক ও সার্জারির রোমাঞ্চকর ইতিহাস', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'The biography of a visionary business leader, economic history, or wealth strategies', labelBn: 'বিশ্বসেরা উদ্যোক্তার জীবনী, বৈশ্বিক অর্থনীতির উত্থান ও সম্পদ গড়ার কৌশল', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'A gripping legal thriller, constitutional landmark cases, or the history of world architecture', labelBn: 'আইনি থ্রিলার উপন্যাস, ঐতিহাসিক আদালতের রায় অথবা বিশ্ব স্থাপত্যের ইতিহাস', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(9, 1, 'When faced with repetitive mechanical tasks, what do you usually do?', 'একই কাজ বারবার করতে হলে আপনি সাধারণত কী করেন?', [
    { labelEn: 'Figure out a script, shortcut, or automated rule so the computer does it instantly', labelBn: 'কোনো কোডিং স্ক্রিপ্ট বা শর্টকাট বের করে অটোমেট করে ফেলি যাতে সময় বাঁচে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Maintain utmost patience and surgical focus because accuracy and safety matter most', labelBn: 'অত্যন্ত সতর্কতা ও ধৈর্য ধরে করি কারণ এতে কোনো ভুলের সুযোগ থাকা চলবে না', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Delegate efficiently, standardize the process, and track team efficiency metrics', labelBn: 'কাজটি অন্য কারো মাধ্যমে দক্ষতার সাথে ভাগ করে দিয়ে প্রসেস মনিটর করি', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Redesign the entire workflow into a more elegant, creative, and intuitive format', labelBn: 'পুরো কাজটিকেই নতুন ও সুন্দর কোনো নান্দনিক পদ্ধতিতে নতুন রূপ দিই', weights: { 'Architecture': 4, 'English & Media Studies': 4 } },
  ]),
  buildPathCQuestion(10, 1, 'What is your intuition regarding numbers, budgets, and finances?', 'টাকা-পয়সা, বাজেট এবং সংখ্যার হিসাবের ব্যাপারে আপনার স্বাভাবিক অনুভূতি কেমন?', [
    { labelEn: 'Numbers are variables and binary logic in algorithmic matrices and loops', labelBn: 'সংখ্যা মানেই লজিক্যাল ভ্যারিয়েবল এবং অ্যালগরিদমিক ম্যাট্রিক্স', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Numbers represent vital signs: blood pressure, pulse, dosage, and lab levels', labelBn: 'সংখ্যা মানেই রক্তচাপ, হার্টরেট, ওষুধের মাত্রা ও ল্যাবরেটরি মাপজোখ', weights: { 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Numbers are money: profit margins, investment growth, interest rates, and valuations', labelBn: 'সংখ্যা মানেই মূলধন, মুনাফা, শেয়ারের দর ও ভবিষ্যৎ সম্পদের হিসাব', weights: { 'Finance & Banking': 5, 'Accounting & Information Systems': 5 } },
    { labelEn: 'Numbers are dimensions: millimeter scale, angles, statutory clauses, and dates', labelBn: 'সংখ্যা মানেই নকশার নিখুঁত পরিমাপ, কোণ, ধারা এবং ঐতিহাসিক মাইলফলক', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 3 } },
  ]),

  // Section 2: Analytical vs Creative Problem Solving (Q11 - Q20)
  buildPathCQuestion(11, 2, 'Which cognitive activity comes most naturally to you?', 'কোন ধরনের মানসিক কাজ আপনার কাছে সবচেয়ে সহজ ও সাবলীল মনে হয়?', [
    { labelEn: 'Deductive reasoning: applying general logical rules to find specific technical answers', labelBn: 'যৌক্তিক বিশ্লেষণ: সাধারণ নিয়ম থেকে নির্দিষ্ট প্রযুক্তিগত সমাধান বের করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Empirical observation: diagnosing patterns from symptoms and physical evidence', labelBn: 'প্রত্যক্ষ পর্যবেক্ষণ: লক্ষণ ও চাক্ষুষ আলামত দেখে রোগ বা সমস্যার উৎস নির্ণয়', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Strategic optimization: finding the most profitable and efficient business outcome', labelBn: 'কৌশলগত পরিকল্পনা: সবচেয়ে কম খরচে সর্বোচ্চ মুনাফা ও সাফল্য অর্জন', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'Dialectical & spatial: articulating persuasive verbal arguments or visual compositions', labelBn: 'শব্দ ও স্থানের খেলা: বলিষ্ঠ যুক্তিতে কথা বলা অথবা স্থানিক সুন্দর নকশা তৈরি', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 5, 'English & Media Studies': 4 } },
  ]),
  buildPathCQuestion(12, 2, 'How do you handle ambiguity when rules are unclear?', 'যখন কোনো কাজের নিয়ম পুরোপুরি স্পষ্ট থাকে না, তখন আপনি কী করেন?', [
    { labelEn: 'Test edge cases methodically until I reverse-engineer the underlying logic', labelBn: 'বিভিন্ন ইনপুট দিয়ে পরীক্ষা করে সিস্টেমের ভেতরের নিয়ম বুঝে নিই', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Rely on trusted scientific first-principles and clinical safety protocols', labelBn: 'প্রতিষ্ঠিত বৈজ্ঞানিক নীতিমালা ও সুরক্ষা প্রটোকলের ওপর ভরসা রাখি', weights: { 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Make an informed calculated risk and pivot quickly based on feedback', labelBn: 'পরিস্থিতি অনুযায়ী সচেতন ঝুঁকি নিই এবং দ্রুত কাজের গতিপথ পরিবর্তন করি', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Interpret the spirit of justice or create a visionary aesthetic framework', labelBn: 'ন্যায়বিচারের মৌলিক চেতনা বা সৃজনশীল দৃষ্টিভঙ্গির আলোকে সমাধানের পথ তৈরি করি', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(13, 2, 'Which school competition would you enter with total enthusiasm?', 'কোন ধরনের প্রতিযোগিতায় অংশ নিতে পারলে আপনি নিজের সেরাটা দিতে পারবেন?', [
    { labelEn: 'Hackathon / Coding Contest / Robotics Battle', labelBn: 'হ্যাকাথন / প্রোগ্রামিং কন্টেস্ট / রোবোটিক্স প্রতিযোগিতা', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Biology Olympiad / Red Crescent First Aid Championship', labelBn: 'বায়োলজি অলিম্পিয়াড / রেড ক্রিসেন্ট প্রাথমিক চিকিৎসা প্রতিযোগিতা', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Business Plan Competition / Mock Stock Trading Challenge', labelBn: 'বিজনেস প্ল্যান প্রতিযোগিতা / শেয়ার বাজার ট্রেডিং চ্যালেঞ্জ', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 5 } },
    { labelEn: 'Parliamentary Debate Championship / Architectural Design Contest', labelBn: 'জাতীয় বিতর্ক প্রতিযোগিতা / স্থাপত্য ও আর্ট প্রদর্শনী প্রতিযোগিতা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(14, 2, 'What kind of feedback motivates you most?', 'কেমন প্রশংসা বা ফিডব্যাক পেলে আপনার কাজের আগ্রহ দ্বিগুণ হয়ে যায়?', [
    { labelEn: '"Your code is elegant, fast, and handled all impossible edge cases seamlessly!"', labelBn: '"তোমার কোড অসাধারণ নিখুঁত, দ্রুতগতির এবং কোনো বাগ ছাড়াই কাজ করছে!"', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: '"Your diagnostic intuition and gentle compassionate care healed my suffering!"', labelBn: '"আপনার অসাধারণ চিকিৎসা জ্ঞান ও আন্তরিক ব্যবহারের কারণেই আমি সুস্থ হয়েছি!"', weights: { 'Medical / MBBS': 5 } },
    { labelEn: '"Your strategic vision doubled our revenue and created immense commercial value!"', labelBn: '"আপনার ব্যবসায়িক দূরদর্শিতা আমাদের প্রতিষ্ঠানকে বিশাল মুনাফা ও সাফল্য এনে দিয়েছে!"', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: '"Your courtroom argument established justice and defended human dignity!"', labelBn: '"আপনার বলিষ্ঠ আইনি যুক্তিতর্কের কারণেই সমাজে সত্য ও ন্যায়বিচার প্রতিষ্ঠা পেয়েছে!"', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathCQuestion(15, 2, 'What role do visual aesthetics and design play in your daily life?', 'সৌন্দর্যবোধ, নকশা ও নান্দনিকতা আপনার জীবনে কতটা গুরুত্বপূর্ণ?', [
    { labelEn: 'Functional: I care primarily about performance, clean syntax, and low memory usage', labelBn: 'কার্যকারিতা প্রধান: সৌন্দর্য্যের চেয়ে কাজের গতি ও কার্যক্ষমতা আমার কাছে মুখ্য', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Clinical: I care about sterile cleanliness, exact anatomical shapes, and order', labelBn: 'ক্লিনিক্যাল: পরিচ্ছন্নতা, সুশৃঙ্খল পরিবেশ ও সঠিক শারীরবৃত্তীয় গঠন জরুরি', weights: { 'Medical / MBBS': 4 } },
    { labelEn: 'Commercial: I care about brand identity, packaging, and psychological customer appeal', labelBn: 'বাণিজ্যিক: ব্র্যান্ড ইমেজ, কাস্টমারের আকর্ষণ ও প্রিমিয়াম লুক গুরুত্বপূর্ণ', weights: { 'BBA / Business Administration': 4, 'Marketing & E-Commerce': 5 } },
    { labelEn: 'Essential: I love proportions, spatial lighting, structural harmony, and striking visuals', labelBn: 'অপরিহার্য: আলো-ছায়ার খেলা, ত্রিমাত্রিক অনুপাত ও নান্দনিক স্থাপত্য আমাকে মোহিত করে', weights: { 'Architecture': 5, 'English & Media Studies': 3 } },
  ]),
  buildPathCQuestion(16, 2, 'When studying history, which aspect interests you the most?', 'ইতিহাস পড়ার সময় কোন দিকটি আপনার মনোযোগ সবচেয়ে বেশি আকর্ষণ করে?', [
    { labelEn: 'The Industrial Revolutions, steam engines, telegraphs, and computers', labelBn: 'শিল্প বিপ্লব, বাষ্পীয় ইঞ্জিন, টেলিগ্রাফ ও আধুনিক কম্পিউটার আবিষ্কারের ইতিহাস', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'The pandemics, discovery of penicillin, anesthetics, and medical revolutions', labelBn: 'মহামারির ইতিহাস, পেনিসিলিন আবিষ্কার ও আধুনিক চিকিৎসাবিজ্ঞানের বিপ্লব', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'The rise and fall of merchant empires, inflation crises, and world trade routes', labelBn: 'বাণিজ্য সাম্রাজ্যের উত্থান-পতন, মহামন্দা ও বৈশ্বিক অর্থনৈতিক ব্যবস্থার বিবর্তন', weights: { 'Economics': 5, 'Finance & Banking': 4 } },
    { labelEn: 'The Magna Carta, constitutions, war trials, and architectural wonders of the world', labelBn: 'ম্যাগনা কার্টা, সাংবিধানিক লড়াই, যুদ্ধাপরাধের বিচার ও বিশ্বের সপ্তাশ্চর্য স্থাপত্য', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(17, 2, 'How do you prefer structuring your personal computer or study desk?', 'আপনার কম্পিউটার ডেস্কটপ বা পড়ার টেবিল কেমন দেখতে হয়?', [
    { labelEn: 'Dark-themed code editor, terminal, organized folders with camelCase naming', labelBn: 'ডার্ক মোড স্ক্রিন, টার্মিনাল এবং সুনির্দিষ্ট ফোল্ডারে ফাইল গোছানো', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Immaculately clean, anatomical posters, medical dictionary, and sanitizers', labelBn: 'অত্যন্ত পরিচ্ছন্ন, স্বাস্থ্যকর ও টেবিলে প্রয়োজনীয় মেডিকেল বই সাজানো', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Multiple monitors, live market tickers, planners, and corporate business cards', labelBn: 'একাধিক স্ক্রিন, নোটপ্যাড, বিজনেস কার্ড ও ক্যালেন্ডারে জরুরি মিটিংয়ের রিমাইন্ডার', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 4 } },
    { labelEn: 'Drafting tools, T-squares, sketchbooks, art pens, and highlighted legal codexes', labelBn: 'ড্রাফটিং স্কেল, আর্ট পেন্সিল, স্কেচবুক ও মোটা আইনের বইয়ে রঙিন মার্কারের দাগ', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 4 } },
  ]),
  buildPathCQuestion(18, 2, 'If you had to teach a 1-hour workshop to younger students, what would it be on?', 'ছোট ভাইবোন বা জুনিয়রদের ১ ঘণ্টার একটি ওয়ার্কশপ করালে কী শেখাতে চাইবেন?', [
    { labelEn: '"Build Your Very First Python Game in 60 Minutes"', labelBn: '"৬০ মিনিটে তোমার নিজের প্রথম কম্পিউটার গেম কোডিং শেখো"', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: '"Lifesaving First Aid, CPR, and Understanding the Human Heart"', labelBn: '"জরুরি প্রাথমিক চিকিৎসা, সিপিআর এবং মানবদেহের সুরক্ষা কৌশল"', weights: { 'Medical / MBBS': 5 } },
    { labelEn: '"How Money Actually Works: Saving, Investing, and Launching a Startup"', labelBn: '"টাকা কীভাবে কাজ করে: সঞ্চয়, বিনিয়োগ ও ছোট ব্যবসা শুরু করার নিয়ম"', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: '"How to Debate Like a Supreme Court Lawyer & Win Any Argument With Logic"', labelBn: '"সুপ্রিম কোর্টের আইনজীবীর মতো জোরালো যুক্তি দিয়ে যে কোনো বিতর্ক জেতার কৌশল"', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathCQuestion(19, 2, 'What quality do you value most in a mentor or professor?', 'একজন শিক্ষক বা মেন্টরের কোন গুণটি আপনার কাছে সবচেয়ে আকর্ষণীয় মনে হয়?', [
    { labelEn: 'Deep technical mastery, ability to decompose complex architecture into simple concepts', labelBn: 'গভীর টেকনিক্যাল জ্ঞান এবং কঠিন সিস্টেমকে সহজ করে বুঝিয়ে দেওয়ার ক্ষমতা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Unshakable ethics, profound empathy for human suffering, and diagnostic genius', labelBn: 'উচ্চ নৈতিকতা, রোগীর প্রতি গভীর দরদ এবং নিখুঁত রোগ নির্ণয়ের প্রতিভা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Real-world corporate success, strategic vision, and vast high-value business networks', labelBn: 'বাস্তব জীবনের করপোরেট সাফল্য, দূরদর্শিতা এবং বড় বাণিজ্যিক নেটওয়ার্ক', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Courage to fight for social justice, rhetorical brilliance, and artistic vision', labelBn: 'সত্যের পক্ষে লড়াই করার সাহস, বাগ্মিতা এবং দূরদর্শী নান্দনিক সৃষ্টিশীলতা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(20, 2, 'When you complete a major academic milestone, what reward feels best?', 'একটি বড় পরীক্ষা বা অর্জনের পর কোন উপহার বা সেলিব্রেশন আপনার সবচেয়ে প্রিয়?', [
    { labelEn: 'Building a passion software project with zero deadlines and latest tools', labelBn: 'কোনো চাপ ছাড়া নিজের মনের মতো একটি সফটওয়্যার প্রজেক্ট নিয়ে সময় কাটানো', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Taking a peaceful nature walk, appreciating biodiversity and resting well', labelBn: 'প্রকৃতির মাঝে ঘুরে আসা, সুস্বাস্থ্যের যত্ন নেওয়া এবং শান্তিতে বিশ্রাম নেওয়া', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Dining at a fine restaurant, networking with high-achievers, and planning investments', labelBn: 'ভালো রেস্তোরাঁয় খাওয়া, সফল মানুষদের সাথে আড্ডা ও নতুন বিনিয়োগের পরিকল্পনা', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 4 } },
    { labelEn: 'Visiting historic architectural monuments, museums, or writing a long essay', labelBn: 'ঐতিহাসিক প্রাচীন স্থাপত্য ও মিউজিয়াম ভ্রমণ অথবা মনের মতো সৃজনশীল রচনা লেখা', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 4 } },
  ]),

  // Section 3: Social Dynamics & Execution Preferences (Q21 - Q30)
  buildPathCQuestion(21, 3, 'In group work, what is the task you naturally gravitate toward?', 'দলগত কাজে আপনি স্বতঃস্ফূর্তভাবে কোন দায়িত্বটি নিজের কাঁধে তুলে নেন?', [
    { labelEn: 'The technical implementation: writing the core engine, formulas, or slides code', labelBn: 'টেকনিক্যাল কাজ: মূল প্রোগ্রাম তৈরি, অ্যালগরিদম ঠিক করা বা ডেটাবেজ সাজানো', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'The research verification: checking facts, scientific citations, and safety accuracy', labelBn: 'তথ্য যাচাই: প্রতিটি তথ্যের বৈজ্ঞানিক নির্ভুলতা ও রেফারেন্স নিশ্চিত করা', weights: { 'Biotechnology & Genetic Engineering': 4, 'Medical / MBBS': 4 } },
    { labelEn: 'The team coordinator: keeping time, assigning tasks, and practicing the presentation', labelBn: 'সমন্বয়কারী: সময় ব্যবস্থাপনা, সবার কাজ ভাগ করে দেওয়া ও ফাইনাল প্রেজেন্টেশন', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'The spokesperson & writer: drafting the final report with persuasive prose and style', labelBn: 'মুখপাত্র ও লেখক: চমৎকার ভাষায় পূর্ণাঙ্গ রিপোর্ট লেখা ও সবার সামনে যুক্তি দেওয়া', weights: { 'Law & Justice (LLB)': 4, 'English & Media Studies': 5 } },
  ]),
  buildPathCQuestion(22, 3, 'How do you prefer spending a rainy afternoon?', 'বৃষ্টিভেজা বিকেলে আপনার কী করতে সবচেয়ে ভালো লাগে?', [
    { labelEn: 'Coding a bot, learning a modern programming framework, or playing strategy games', labelBn: 'কম্পিউটারে কোডিং করা, নতুন ফ্রেমওয়ার্ক শেখা বা স্ট্র্যাটেজি গেম খেলা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Reading biological medical literature or watching surgical video breakthroughs', labelBn: 'মেডিকেল সাইন্সের বই পড়া অথবা অস্ত্রোপচারের শিক্ষণীয় ভিডিও দেখা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Reading business magazines, monitoring investments, or listening to founder podcasts', labelBn: 'বিজনেস ম্যাগাজিন পড়া, মার্কেট মনিটর করা বা উদ্যোক্তাদের পডকাস্ট শোনা', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 4 } },
    { labelEn: 'Listening to rain with a book on constitutional history or sketching building facades', labelBn: 'বৃষ্টির শব্দে আইনি ইতিহাসের বই পড়া অথবা কোনো সুন্দর ভবনের স্কেচ আঁকা', weights: { 'Law & Justice (LLB)': 4, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(23, 3, 'What kind of news story makes you feel genuinely angry and motivated to act?', 'কোন ধরনের সংবাদ শুনলে আপনার ভেতর তীব্র ক্ষোভ ও পরিবর্তনের তাড়না তৈরি হয়?', [
    { labelEn: 'Cyberattacks disabling hospital systems or data breaches violating citizens privacy', labelBn: 'হাসপাতালে সাইবার হামলা হওয়া বা সাধারণ মানুষের ব্যক্তিগত তথ্য চুরি হওয়া', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Patients dying due to counterfeit medicines, medical neglect, or poor sanitation', labelBn: 'ভেজাল ওষুধের কারণে মানুষের মৃত্যু বা হাসপাতালে চিকিৎসার অভাবে ভোগান্তি', weights: { 'Pharmacy': 5, 'Medical / MBBS': 5 } },
    { labelEn: 'Financial scams, corruption, bank embezzlement, and public money looting', labelBn: 'ব্যাংকের টাকা লোপাট, অর্থনৈতিক কেলেঙ্কারি ও দুর্নীতি', weights: { 'Finance & Banking': 5, 'Accounting & Information Systems': 5 } },
    { labelEn: 'Innocent citizens jailed unlawfully without fair trial or historic buildings demolished', labelBn: 'বিনা বিচারে নিরপরাধ মানুষের কারাবাস বা ঐতিহ্যবাহী সুন্দর স্থাপনা ধ্বংস করা', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(24, 3, 'What is your approach to organizing physical or digital assets?', 'আপনার প্রয়োজনীয় জিনিসপত্র ও ফাইল আপনি কীভাবে সাজিয়ে রাখতে পছন্দ করেন?', [
    { labelEn: 'Standardized hierarchical taxonomy, Git version control, and clear config files', labelBn: 'সুশৃঙ্খল ফোল্ডার স্ট্রাকচার, গিট ভার্সন ও ফাইল অনুযায়ী নিখুঁত বিন্যাস', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Sterile, methodical, alphabetized, and prioritized by urgent health utility', labelBn: 'অত্যন্ত পরিপাটি, প্রয়োজনের গুরুত্ব অনুযায়ী সাজানো ও পরিচ্ছন্ন', weights: { 'Medical / MBBS': 4, 'Pharmacy': 4 } },
    { labelEn: 'Financial spreadsheets with tabs for receipts, budget caps, and tax records', labelBn: 'স্প্রেডশিটে ক্যাটাগরি ভাগ করে আয়-ব্যয় ও বাজেটের নিয়মিত ট্র্যাকিং', weights: { 'Accounting & Information Systems': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Visual portfolio folders, indexed legal binders, and artistic color palettes', labelBn: 'সচিত্র পোর্টফোলিও, আইনি ফাইল ইনডেক্স ও আর্ট মেটিরিয়ালের নান্দনিক বিন্যাস', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 4 } },
  ]),
  buildPathCQuestion(25, 3, 'When someone presents an argument that feels wrong, how do you refute it?', 'কেউ অযৌক্তিক কথা বললে আপনি কীভাবে তার ভুল ধরিয়ে দেন?', [
    { labelEn: 'Run a mental logic test and present an empirical counterexample where it breaks', labelBn: 'লজিক্যাল নিয়ম দেখিয়ে প্রমাণ করি কোন পরিস্থিতিতে তাদের যুক্তি কাজ করে না', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Quote verified biological and clinical peer-reviewed medical study results', labelBn: 'প্রমাণিত বৈজ্ঞানিক তথ্য ও মেডিকেল জার্নালের রেফারেন্স তুলে ধরে ভুল ভাঙাই', weights: { 'Medical / MBBS': 4, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Demonstrate with market data, financial balance sheets, and real cost metrics', labelBn: 'মার্কেট ডেটা ও অর্থনৈতিক পরিসংখ্যান দিয়ে বাস্তব সত্যটি তুলে ধরি', weights: { 'Economics': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Deconstruct their premise, cite statutory clauses, and show moral inconsistency', labelBn: 'তাদের মূল যুক্তির অসঙ্গতি ও আইনের স্পষ্ট ধারা উল্লেখ করে খণ্ডন করি', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathCQuestion(26, 3, 'What does the word "innovation" mean to you personally?', '"উদ্ভাবন" (Innovation) শব্দটি আপনার কাছে কী অর্থ বহন করে?', [
    { labelEn: 'Automating laborious human effort through smart algorithms and high-speed software', labelBn: 'স্মার্ট অ্যালগরিদম ও সফটওয়্যারের মাধ্যমে মানুষের পরিশ্রমকে বহুগুণ সহজ করা', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Developing new vaccines, synthetic biological therapies, and surgical cures', labelBn: 'নতুন ভ্যাকসিন আবিষ্কার ও জীবনরক্ষাকারী বৈপ্লবিক চিকিৎসা পদ্ধতির উদ্ভাবন', weights: { 'Biotechnology & Genetic Engineering': 5, 'Medical / MBBS': 4 } },
    { labelEn: 'Disrupting traditional commerce models to create seamless frictionless services', labelBn: 'সনাতন ব্যবসা বদলে দিয়ে মানুষের জন্য দারুণ সাশ্রয়ী ও সহজ সেবা তৈরি করা', weights: { 'BBA / Business Administration': 5 } },
    { labelEn: 'Designing sustainable eco-friendly living architecture and progressive legal protections', labelBn: 'পরিবেশবান্ধব দৃষ্টিনন্দন শহর এবং মানুষের সুরক্ষায় প্রগতিশীল আইনি কাঠামো তৈরি', weights: { 'Architecture': 5, 'Law & Justice (LLB)': 4 } },
  ]),
  buildPathCQuestion(27, 3, 'What kind of documentary series would you binge-watch in one sitting?', 'কোন ধরনের ডকুমেন্টারি সিরিজ আপনি এক বসায় পুরোটা দেখে ফেলতে পারবেন?', [
    { labelEn: 'The story of Silicon Valley, the birth of the Internet, and open-source revolution', labelBn: 'সিলিকন ভ্যালির গল্প, ইন্টারনেটের জন্ম ও ওপেন সোর্স প্রযুক্তির ইতিহাস', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Human anatomy wonders, brain neurosurgery miracles, and biomedical history', labelBn: 'মানবদেহের বিস্ময়, ব্রেন সার্জারির জটিলতা ও চিকিৎসাবিজ্ঞানের সাফল্য', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'The rise of Wall Street, global monetary crises, and venture-backed tech unicorns', labelBn: 'ওয়াল স্ট্রিটের গল্প, বৈশ্বিক অর্থনৈতিক সংকট ও বড় বড় কোম্পানির উত্থান', weights: { 'Finance & Banking': 5, 'Economics': 4 } },
    { labelEn: 'Iconic supreme court civil rights battles or world-famous mega architectural wonders', labelBn: 'ঐতিহাসিক মানবাধিকার রক্ষার আইনি লড়াই অথবা বিশ্বের বিস্ময়কর স্থাপত্য নির্মাণ', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(28, 3, 'How do you handle high-pressure exams or deadlines?', 'পরীক্ষার চাপ বা জরুরি ডেডলাইনের সময় আপনি কীভাবে তা সামলান?', [
    { labelEn: 'Systematic: schedule topics by difficulty, test past papers, and optimize speed', labelBn: 'কৌশলী: কঠিন অংশগুলো চিহ্নিত করে বিগত বছরের প্রশ্ন সলভ ও রিভিশন দেওয়া', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Disciplined: long focused study hours with absolute dedication and persistence', labelBn: 'কঠোর অধ্যবসায়: ঘণ্টার পর ঘণ্টা গভীর মনোযোগে আত্মনিয়োগ করে পড়া', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Prioritization: focus on 80/20 Pareto principle to capture maximum marks efficiently', labelBn: 'বুদ্ধিদীপ্ত: ৮০/২০ নিয়মে যে অংশে সবচেয়ে বেশি নম্বর পাওয়া যায় তা নিশ্চিত করা', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Expressive synthesis: synthesize arguments, make structured outlines and diagrams', labelBn: 'সুন্দর উপস্থাপন: মূল পয়েন্টগুলো হাইলাইট করে পরিষ্কারভাবে লিখে প্রকাশ করা', weights: { 'Law & Justice (LLB)': 4, 'English & Media Studies': 4 } },
  ]),
  buildPathCQuestion(29, 3, 'Which historical personality inspires you the most?', 'কোন ঐতিহাসিক ব্যক্তির জীবন ও কাজ আপনাকে সবচেয়ে বেশি অনুপ্রাণিত করে?', [
    { labelEn: 'Alan Turing, Ada Lovelace, or Linus Torvalds (Pioneers of Computation)', labelBn: 'অ্যালান টুরিং বা লিনাস টরভাল্ডস (কম্পিউটিং ও সফটওয়্যারের অগ্রদূত)', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Louis Pasteur, Alexander Fleming, or Florence Nightingale (Healers of Humanity)', labelBn: 'লুই পাস্তুর বা আলেকজান্ডার ফ্লেমিং (চিকিৎসাবিজ্ঞান ও মানবসেবার পথিকৃৎ)', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Warren Buffett, Adam Smith, or Muhammad Yunus (Architects of Enterprise & Capital)', labelBn: 'ওয়ারেন বাফেট, অ্যাডাম স্মিথ বা প্রফেসর ড. মুহাম্মদ ইউনূস (অর্থনীতি ও উদ্যোক্তা)', weights: { 'Economics': 5, 'Finance & Banking': 4, 'BBA / Business Administration': 4 } },
    { labelEn: 'Nelson Mandela, Ruth Bader Ginsburg, or Zaha Hadid (Defenders of Law & Space)', labelBn: 'নেলসন ম্যান্ডেলা, রুথ বেডার গিন্সবার্গ বা জাহা হাদিদ (আইন ও বিশ্বখ্যাত স্থাপত্য)', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(30, 3, 'When you think about the future of humanity, what is your most profound wish?', 'মানবজাতির ভবিষ্যৎ নিয়ে ভাবলে আপনার মনের সবচেয়ে বড় ইচ্ছাটি কী?', [
    { labelEn: 'That technology empowers every human with limitless knowledge and automation', labelBn: 'প্রযুক্তি যেন প্রতিটি মানুষের হাতে অপার জ্ঞান ও কাজ করার স্বাধীনতা তুলে দেয়', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'That incurable illnesses become a thing of the past and health is universally accessible', labelBn: 'যেন দূরারোগ্য রোগগুলো নির্মূল হয় এবং পৃথিবীর প্রতিটি মানুষ সুচিকিৎসা পায়', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'That economic poverty is wiped out and fair opportunities exist for all nations', labelBn: 'যেন চরম অর্থনৈতিক দারিদ্র্য দূর হয় এবং সবার জন্য ন্যায়সঙ্গত সুযোগ তৈরি হয়', weights: { 'Economics': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'That justice reigns supreme over tyranny and cities live in harmony with nature', labelBn: 'যেন সর্বত্র আইনের শাসন প্রতিষ্ঠিত হয় এবং আধুনিক শহরগুলো প্রকৃতির সাথে মানানসই হয়', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),

  // Section 4: Core Personal Values & Purpose (Q31 - Q40)
  buildPathCQuestion(31, 4, 'What kind of work environment would make you feel most alive?', 'কেমন কাজের পরিবেশ পেলে আপনি প্রতিদিন আগ্রহ নিয়ে কাজ করতে যাবেন?', [
    { labelEn: 'Dual-screen setup, quiet room, high-bandwidth connection, and code repositories', labelBn: 'শান্ত ও নিরিবিলি পরিবেশ, উচ্চগতির ইন্টারনেট এবং কোডিং মনিটর', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'White-coated hospital corridors or advanced bio-pharmaceutical laboratory cleanrooms', labelBn: 'সাদা অ্যাপ্রন পরে হাসপাতালের করিডোর অথবা আধুনিক ল্যাবরেটরি রুম', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Dynamic executive meeting rooms, international travel, and investment negotiations', labelBn: 'কর্পোরেট কনফারেন্স রুম, ব্যবসায়িক সফর এবং ইনভেস্টমেন্ট মিটিং', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Chambers surrounded by thousands of legal books or sunlit open architectural studios', labelBn: 'হাজার হাজার আইনের বইয়ে ঘেরা চেম্বার অথবা আলো ঝলমলে আর্কিটেকচারাল স্টুডিও', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(32, 4, 'If your work had to make an impact on a single person, what would you choose?', 'আপনার কাজের মাধ্যমে যদি কেবল একজন মানুষের উপকার করতে পারেন, কোনটি বাছবেন?', [
    { labelEn: 'Giving an amputee person back their independence through robotic AI prosthetics', labelBn: 'এআই ও রোবোটিক্স প্রযুক্তির মাধ্যমে একজন শারীরিক প্রতিবন্ধী মানুষকে স্বাবলম্বী করা', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 5 } },
    { labelEn: 'Curing a child suffering from a critical congenital illness through surgery', labelBn: 'জটিল জন্মগত রোগে আক্রান্ত একটি শিশুকে চিকিৎসার মাধ্যমে সুস্থ করে তোলা', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Helping a struggling micro-entrepreneur scale their business to feed their family', labelBn: 'একজন সংগ্রামী ছোট উদ্যোক্তাকে পুঁজি ও দিকনির্দেশনা দিয়ে স্বাবলম্বী করা', weights: { 'Economics': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Defending an impoverished innocent person falsely accused and restoring their freedom', labelBn: 'মিথ্যা অভিযোগে অভিযুক্ত একজন অসহায় মানুষকে আইনি লড়াইয়ে নির্দোষ প্রমাণ করা', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathCQuestion(33, 4, 'What is your tolerance for repetitive data entry vs complex abstract thinking?', 'সহজ কিন্তু একঘেয়ে কাজ বনাম জটিল ও চিন্তাশীল কাজ—কোনটি আপনার পছন্দ?', [
    { labelEn: 'Hate repetition: always automate tasks with code so I only solve novel logical puzzles', labelBn: 'একঘেয়ে কাজ অপছন্দ: সবসময় কোড দিয়ে অটোমেট করে নতুন জটিল সমস্যা সমাধানে মন দিই', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Patience for detailed lab protocols: precision in medicine cannot be compromised', labelBn: 'ধৈর্যশীল: চিকিৎসায় রোগীর সুরক্ষার খাতিরে প্রতিটি নিয়ম নিখুঁতভাবে মেনে চলা কর্তব্য', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Commercial pragmatism: do whatever drives growth, efficiency, and profits', labelBn: 'বাণিজ্যিক দৃষ্টিভঙ্গি: যা ব্যবসা ও প্রবৃদ্ধির জন্য দরকার তা গুরুত্বের সাথে সম্পন্ন করি', weights: { 'BBA / Business Administration': 4, 'Finance & Banking': 4 } },
    { labelEn: 'Deep analytical focus: love reading complex statutory clauses and historic precedents', labelBn: 'গভীর বিশ্লেষণ প্রিয়: জটিল আইনি নজির ও ধারা বিশ্লেষণ করা আমার কাছে রোমাঞ্চকর', weights: { 'Law & Justice (LLB)': 5 } },
  ]),
  buildPathCQuestion(34, 4, 'Which university degree title looks most like "home" to you?', 'কোন বিশ্ববিদ্যালয়ের ডিগ্রির নামটি শুনলে আপনার নিজের জায়গা মনে হয়?', [
    { labelEn: 'B.Sc. in Computer Science & Engineering (B.Sc. Engg. CSE)', labelBn: 'বিএসসি ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (সিএসই)', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Bachelor of Medicine & Bachelor of Surgery (MBBS / B.Pharm)', labelBn: 'ব্যাচেলর অব মেডিসিন অ্যান্ড ব্যাচেলর অব সার্জারি (এমবিবিএস / বি.ফার্ম)', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Bachelor of Business Administration (BBA in Finance / Management)', labelBn: 'ব্যাচেলর অব বিজনেস অ্যাডমিনিস্ট্রেশন (বিবিএ ইন ফিন্যান্স / ম্যানেজমেন্ট)', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 5 } },
    { labelEn: 'Bachelor of Laws (LL.B. Honours) or Bachelor of Architecture (B.Arch)', labelBn: 'ব্যাচেলর অব লজ (এলএল.বি অনার্স) অথবা ব্যাচেলর অব আর্কিটেকচার (বি.আর্ক)', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(35, 4, 'When you envision your retirement at age 65, what will make you feel your life mattered?', '৬৫ বছর বয়সে পৌঁছে জীবনের দিকে ফিরে তাকালে কী অর্জন দেখে আপনি শান্তিতে তৃপ্ত হবেন?', [
    { labelEn: 'The digital infrastructure and open technologies that continue powering the world', labelBn: 'আমার তৈরি প্রযুক্তি ও সফটওয়্যার যা এখনো বিশ্বজুড়ে কোটি কোটি মানুষ ব্যবহার করছে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'The thousands of human patients I healed and the lives preserved through my care', labelBn: 'আমার হাতে আরোগ্য লাভ করা হাজার হাজার মানুষ এবং তাদের মুখের হাসি', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'The thriving sustainable institutions and ethical economic wealth created for thousands', labelBn: 'আমার প্রতিষ্ঠিত সফল প্রতিষ্ঠান যা হাজারো মানুষের কর্মসংস্থান ও সমৃদ্ধি সৃষ্টি করেছে', weights: { 'BBA / Business Administration': 5, 'Economics': 4 } },
    { labelEn: 'The landmark legal protections won for human rights and the timeless buildings designed', labelBn: 'নাগরিকের অধিকার সুরক্ষায় প্রতিষ্ঠিত আইনি দৃষ্টান্ত এবং দেশের মাটিতে দাঁড়িয়ে থাকা আমার স্থাপত্য', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(36, 4, 'How do you handle uncertainty and calculated risks?', 'অনিশ্চয়তা ও ঝুঁকি মোকাবিলার ক্ষেত্রে আপনার দৃষ্টিভঙ্গি কেমন?', [
    { labelEn: 'Quantify risks with algorithmic models and build safe backup rollback architectures', labelBn: 'গাণিতিক মডেলে ঝুঁকি পরিমাপ করি এবং সুরক্ষার জন্য ব্যাকআপ সিস্টেম তৈরি রাখি', weights: { 'Computer Science & Engineering (CSE)': 4, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Never gamble with human life: follow proven evidence-based scientific medicine', labelBn: 'মানুষের জীবন নিয়ে ঝুঁকি নয়: সর্বদা বিজ্ঞানসম্মত ও পরীক্ষিত চিকিৎসা পদ্ধতি অনুসরণ করি', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Calculated risk is the mother of return: invest where others are fearful', labelBn: 'ঝুঁকি না নিলে বড় লাভ অসম্ভব: বিচক্ষণতার সাথে লাভজনক জায়গায় বিনিয়োগ করি', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Mitigate risk through rock-solid contracts, legal safeguards, and spatial planning', labelBn: 'আইনি চুক্তিপত্র ও নিখুঁত পরিকল্পনার মাধ্যমে সব ধরনের ঝুঁকি আগেভাগেই প্রতিরোধ করি', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 4 } },
  ]),
  buildPathCQuestion(37, 4, 'Which university club would you join on your very first week of freshman year?', 'বিশ্ববিদ্যালয়ের প্রথম সপ্তাহেই আপনি কোন ক্লাবে সদস্য হতে চাইবেন?', [
    { labelEn: 'Programming & Robotics Club (ACM-ICPC Competitive Coding Chapter)', labelBn: 'প্রোগ্রামিং ও রোবোটিক্স ক্লাব (আইসিপিসি কোডিং অধ্যায়)', weights: { 'Computer Science & Engineering (CSE)': 5, 'Electrical & Electronic Engineering (EEE)': 4 } },
    { labelEn: 'Medical Research & Red Crescent Blood Donation Wing', labelBn: 'মেডিকেল স্টুডেন্টস রিসার্চ ফোরাম ও স্বেচ্ছায় রক্তদান সংস্থা', weights: { 'Medical / MBBS': 5, 'Biotechnology & Genetic Engineering': 4 } },
    { labelEn: 'Business & Entrepreneurship Club / Investment Society', labelBn: 'বিজনেস অ্যান্ড অন্ট্রাপ্রেনিউরশিপ ক্লাব / ইনভেস্টমেন্ট সোসাইটি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Debating Society / Legal Aid Clinic / Architectural Design Forum', labelBn: 'ইউনিভার্সিটি ডিবেটিং সোসাইটি / লিগ্যাল এইড ক্লিনিক / আর্কিটেকচারাল ফোরাম', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(38, 4, 'What kind of work tools feel most natural in your hands?', 'কোন ধরনের কাজের সরঞ্জাম আপনার হাতে থাকলে সবচেয়ে স্বাভাবিক অনুভূতি পান?', [
    { labelEn: 'Keyboard, multi-monitor code terminal, and cloud command line', labelBn: 'কম্পিউটার কিবোর্ড, কোড টার্মিনাল ও ক্লাউড সিস্টেম', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Stethoscope, surgical scalpels, microscope, and clinical diagnostic charts', labelBn: 'স্টেথোস্কোপ, চিকিৎসা সরঞ্জাম, অণুবীক্ষণ যন্ত্র ও ডায়াগনস্টিক রিপোর্ট', weights: { 'Medical / MBBS': 5 } },
    { labelEn: 'Financial modeling spreadsheets, pitch deck presentations, and market graphs', labelBn: 'ফিন্যান্সিয়াল স্প্রেডশিট, প্রজেক্ট প্রেজেন্টেশন ও মার্কেট গ্রাফ', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'Law books, court case folders, architectural drafting pencils, and scales', labelBn: 'আইন বই, কোর্টের কেস ফাইল, আর্কিটেকচারাল ড্রাফটিং পেন্সিল ও স্কেল', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(39, 4, 'What is your core criteria when choosing your university study subject?', 'বিশ্ববিদ্যালয়ে নিজের বিষয় নির্বাচনের সময় আপনার প্রধান বিবেচনা কী?', [
    { labelEn: 'High-paying global tech career, remote work flexibility, and intellectual logic', labelBn: 'উচ্চ আয়ের আন্তর্জাতিক টেক ক্যারিয়ার, বিশ্বজুড়ে রিমোট কাজ ও বুদ্ধিবৃত্তিক আনন্দ', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'Noble human healing profession, clinical authority, and job security for life', labelBn: 'মানুষের প্রাণ বাঁচানোর মহান পেশা, সামাজিক সম্মান ও আজীবন মর্যাদাপূর্ণ ক্যারিয়ার', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'Leadership opportunities, corporate boardrooms, and entrepreneurial freedom', labelBn: 'করপোরেট নেতৃত্বের সুযোগ, ব্যবসায়িক সাফল্য ও অর্থনৈতিক সমৃদ্ধি', weights: { 'BBA / Business Administration': 5, 'Finance & Banking': 4 } },
    { labelEn: 'Upholding constitutional justice, defending citizens, or building majestic architecture', labelBn: 'আইনের সুশাসন প্রতিষ্ঠা, অসহায় মানুষের অধিকার রক্ষা ও দর্শনীয় স্থাপত্য নির্মাণ', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
  buildPathCQuestion(40, 4, 'Final synthesis: If you were gifted a year to build any legacy project, what would it be?', 'চূড়ান্ত ভাবনা: কোনো আর্থিক চিন্তা ছাড়া ১ বছর সময় পেলে আপনি কী তৈরি করবেন?', [
    { labelEn: 'An open-source AI platform that teaches millions of underprivileged students programming', labelBn: 'একটি ফ্রি এআই প্ল্যাটফর্ম যা দেশের লাখ লাখ শিক্ষার্থীকে কোডিং ও প্রযুক্তি শেখাবে', weights: { 'Computer Science & Engineering (CSE)': 5 } },
    { labelEn: 'A specialized charity healthcare hospital and research center for village families', labelBn: 'একটি আধুনিক দাতব্য হাসপাতাল ও গবেষণা কেন্দ্র যা সুবিধাবঞ্চিত রোগীদের চিকিৎসা দেবে', weights: { 'Medical / MBBS': 5, 'Pharmacy': 4 } },
    { labelEn: 'An impact investment fund empowering young Bangladeshi startup founders', labelBn: 'একটি ইনভেস্টমেন্ট ফান্ড যা তরুণ বাংলাদেশি উদ্যোক্তাদের স্টার্টআপ তৈরিতে পুঁজি দেবে', weights: { 'Finance & Banking': 5, 'BBA / Business Administration': 4 } },
    { labelEn: 'A public interest legal foundation winning constitutional rights or an iconic museum building', labelBn: 'একটি গণস্বার্থ আইনি ফাউন্ডেশন অথবা দেশের ঐতিহ্য বহনকারী জাতীয় স্থাপত্যের নিদর্শন', weights: { 'Law & Justice (LLB)': 5, 'Architecture': 5 } },
  ]),
];

// ---------------------------------------------------------------------------
// Evaluators
// ---------------------------------------------------------------------------
export function evaluateCareerDiscoveryQuiz(
  questions: QuizQuestionItem[],
  answers: Record<number, string>,
  quickMode: boolean,
  contextDomain?: CareerDomainId
): QuizRecommendationResult {
  const activeQuestions = quickMode ? questions.slice(0, 20) : questions;
  const scoreMap: Record<string, number> = {};

  for (const q of activeQuestions) {
    const selectedOptId = answers[q.id];
    if (!selectedOptId) continue;
    const opt = q.options.find((o) => o.id === selectedOptId);
    if (!opt) continue;

    for (const [subject, weight] of Object.entries(opt.subjectWeights)) {
      scoreMap[subject] = (scoreMap[subject] || 0) + weight;
    }
  }

  // Domain boost if Path B domain specified
  if (contextDomain) {
    const domainObj = CAREER_DOMAINS.find((d) => d.id === contextDomain);
    if (domainObj) {
      for (const subj of domainObj.popularSubjects) {
        scoreMap[subj] = (scoreMap[subj] || 0) + 8;
      }
    }
  }

  const entries = Object.entries(scoreMap);
  entries.sort((a, b) => b[1] - a[1]);

  const maxScore = entries[0]?.[1] || 1;
  const top3 = entries.slice(0, 3).map(([name, rawScore]) => {
    const pct = Math.min(98, Math.max(72, Math.round((rawScore / maxScore) * 96)));
    let degreeTitle = 'Honours / Undergraduate Track';
    let careerOutlook = 'High demand in public & private sectors across Bangladesh & internationally.';
    let whyItFits = 'Matches your cognitive problem-solving style and natural curiosity.';

    if (name.includes('CSE') || name.includes('Computer')) {
      degreeTitle = 'B.Sc. in Computer Science & Engineering (CSE / AI)';
      careerOutlook = 'Top global remote and local demand across Software Architecture, AI/ML, Cloud & Fintech.';
      whyItFits = 'Your affinity for logical algorithmic decomposition and building functioning technical products makes CSE a prime match.';
    } else if (name.includes('Medical') || name.includes('MBBS')) {
      degreeTitle = 'MBBS (Bachelor of Medicine & Surgery)';
      careerOutlook = 'Lifelong prestigious clinical medical practice, specialized surgery, and global healthcare opportunities.';
      whyItFits = 'Your deep diagnostic curiosity, patience, and empathetic commitment to human healing align perfectly with medical school.';
    } else if (name.includes('BBA') || name.includes('Business')) {
      degreeTitle = 'BBA (Bachelor of Business Administration)';
      careerOutlook = 'Executive leadership, corporate brand management, multinational MNCs, and tech startups.';
      whyItFits = 'Your strategic resourcefulness, negotiation aptitude, and commercial instinct make BBA your natural launchpad.';
    } else if (name.includes('Finance')) {
      degreeTitle = 'BBA in Finance & Banking / Fintech';
      careerOutlook = 'Investment banking, CFA track, asset management, and corporate treasury.';
      whyItFits = 'Your analytical approach to capital, investments, and risk-return calculations aligns with top financial disciplines.';
    } else if (name.includes('Law')) {
      degreeTitle = 'LL.B. (Honours) in Law & Legal Studies';
      careerOutlook = 'Supreme Court advocate, Judicial service, corporate legal counsel, and diplomatic policy.';
      whyItFits = 'Your natural passion for civil justice, persuasive verbal argumentation, and ethical inquiry make Law a standout match.';
    } else if (name.includes('Architecture')) {
      degreeTitle = 'B.Arch (Bachelor of Architecture - 5 Years)';
      careerOutlook = 'Urban planning, sustainable building design, real estate development, and global architecture studios.';
      whyItFits = 'Your spatial visualization talent, eye for structural elegance, and balance of engineering with art make Architecture ideal.';
    } else if (name.includes('Pharmacy') || name.includes('Biotechnology')) {
      degreeTitle = 'B.Pharm / B.Sc. in Biotechnology & Genetic Engineering';
      careerOutlook = 'Pharmaceutical R&D, clinical genetics, drug synthesis, and biotechnology innovation.';
      whyItFits = 'Your strong laboratory focus and fascination with molecular mechanisms make this science track exceptionally fitting.';
    } else if (name.includes('Economics')) {
      degreeTitle = 'B.S.S. / B.Sc. in Economics & Data Analytics';
      careerOutlook = 'Central banks, international development (World Bank, UN), research institutes, and data consulting.';
      whyItFits = 'Your interest in societal incentives, mathematical models, and macro policy makes Economics an outstanding path.';
    } else if (name.includes('EEE')) {
      degreeTitle = 'B.Sc. in Electrical & Electronic Engineering (EEE)';
      careerOutlook = 'Semiconductors, telecommunications, robotics, renewable power grids, and hardware engineering.';
      whyItFits = 'Your interest in microcontrollers, circuits, and physical computing systems makes EEE an outstanding engineering track.';
    }

    return {
      name,
      matchPercentage: pct,
      degreeTitle,
      careerOutlook,
      whyItFits,
    };
  });

  // Default fallback if sparse answers
  if (top3.length === 0) {
    top3.push(
      {
        name: 'Computer Science & Engineering (CSE)',
        matchPercentage: 94,
        degreeTitle: 'B.Sc. in Computer Science & Engineering (CSE / AI)',
        careerOutlook: 'Highest global and local demand across software engineering and AI.',
        whyItFits: 'Strong logical reasoning and structured problem solving capability.',
      },
      {
        name: 'BBA / Business Administration',
        matchPercentage: 88,
        degreeTitle: 'BBA (Finance & Management)',
        careerOutlook: 'Corporate leadership, management consulting, and fintech.',
        whyItFits: 'High adaptability and strategic organizational mindset.',
      },
      {
        name: 'Economics',
        matchPercentage: 85,
        degreeTitle: 'B.S.S. in Economics & Quantitative Analytics',
        careerOutlook: 'Policy research, central banking, and financial analysis.',
        whyItFits: 'Solid quantitative thinking and macro understanding.',
      }
    );
  }

  const identifiedCareerPath = contextDomain
    ? CAREER_DOMAINS.find((d) => d.id === contextDomain)?.titleEn || 'Specialized Professional Honours Track'
    : `${top3[0]?.name} & Applied Honours Stream`;

  const personalitySummary =
    `Based on your responses across ${activeQuestions.length} evaluation points, your cognitive strengths indicate strong aptitude for ${top3.map((t) => t.name).join(', ')}.`;

  return {
    topSubjects: top3,
    identifiedCareerPath,
    personalitySummary,
  };
}
