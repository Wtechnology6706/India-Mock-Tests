export type JobCategory =
  | "Teaching"
  | "Civil Services & PSC"
  | "Police & Defense"
  | "SSC & Staff"
  | "Banking & Finance"
  | "Railway"
  | "Other State / Central";

export type JobStatus =
  | "Upcoming"
  | "Apply Online"
  | "Closing Soon"
  | "Admit Card"
  | "Answer Key"
  | "Result Declared"
  | "Closed";

export type ApplicationFee = {
  general: string;
  scStPwD: string;
  female: string;
  paymentMode?: string;
};

export type JobUpdate = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  organization: string;
  postName: string;
  category: JobCategory;
  status: JobStatus;
  badgeText: string;
  startDate: string;
  lastDate: string;
  lastDateFee?: string;
  examDate?: string;
  admitCardDate?: string;
  eligibilitySummary: string;
  totalVacancies: string;
  ageLimit: string;
  applicationFee: ApplicationFee;
  imageUrl: string;
  applyOnlineUrl?: string;
  notificationPdfUrl?: string;
  officialWebsiteUrl?: string;
  mockTestUrl?: string;
  fullDetails: string;
  isFeatured: boolean;
  published: boolean;
  views: number;
  createdAt: string;
  updatedAt?: string;
};

export type JobUpdateInput = {
  title: string;
  slug?: string;
  shortTitle?: string;
  organization: string;
  postName: string;
  category: JobCategory;
  status: JobStatus;
  badgeText?: string;
  startDate: string;
  lastDate: string;
  lastDateFee?: string;
  examDate?: string;
  admitCardDate?: string;
  eligibilitySummary: string;
  totalVacancies: string;
  ageLimit?: string;
  applicationFee?: ApplicationFee;
  imageUrl?: string;
  applyOnlineUrl?: string;
  notificationPdfUrl?: string;
  officialWebsiteUrl?: string;
  mockTestUrl?: string;
  fullDetails?: string;
  isFeatured?: boolean;
  published?: boolean;
};

export type JobTemplate = {
  id: string;
  label: string;
  category: JobCategory;
  defaultData: Partial<JobUpdateInput>;
};

// 7 Predefined Admin Templates for rapid 1-click exam setup
export const jobTemplates: JobTemplate[] = [
  {
    id: "template-bpsc-tre",
    label: "🏫 BPSC TRE Teacher Recruitment (Classes 1–12)",
    category: "Teaching",
    defaultData: {
      organization: "Bihar Public Service Commission (BPSC)",
      postName: "School Teacher (Primary 1-5, Middle 6-8, Secondary 9-10, PGT 11-12)",
      category: "Teaching",
      status: "Apply Online",
      badgeText: "🔥 87,000+ Vacancies",
      totalVacancies: "87,774 Posts (Tentative)",
      ageLimit: "Min: 18/21 Yrs | Max: 37 Yrs (UR Male), 40 Yrs (BC/EBC/UR Female), 42 Yrs (SC/ST)",
      eligibilitySummary: "Graduation + B.Ed / D.El.Ed & CTET Paper 1/2 or Bihar STET Paper 1/2 as per class cadre.",
      applicationFee: {
        general: "₹750",
        scStPwD: "₹200",
        female: "₹200 (Bihar Resident)",
        paymentMode: "Online via Debit/Credit Card, Net Banking or UPI",
      },
      imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://bpsc.bih.nic.in",
      mockTestUrl: "/exams/bpsc-tre-4",
      fullDetails: `
<h3>BPSC TRE 4.0 Teacher Recruitment Vacancy Details</h3>
<p>The Bihar Public Service Commission is inviting online applications from qualified male and female aspirants for appointment across Primary, Middle, Secondary, and Higher Secondary government schools in Bihar.</p>

<h4>Cadre-Wise Eligibility Breakdown</h4>
<ul>
  <li><strong>Primary Teacher (Class 1–5):</strong> 10+2 with 50% + 2-Year D.El.Ed + CTET Paper 1 / BTET Paper 1 qualified.</li>
  <li><strong>Middle School Teacher (Class 6–8):</strong> Graduation + B.Ed or D.El.Ed + CTET Paper 2 / BTET Paper 2 qualified.</li>
  <li><strong>Secondary Teacher (Class 9–10):</strong> Graduation in relevant subject + B.Ed + Bihar STET Paper 1 qualified.</li>
  <li><strong>Higher Secondary Teacher (Class 11–12):</strong> Post-Graduation in relevant subject + B.Ed + Bihar STET Paper 2 qualified.</li>
</ul>

<h4>How to Apply</h4>
<ol>
  <li>Visit the official BPSC portal (onlinebpsc.bihar.gov.in).</li>
  <li>Complete candidate OTR (One-Time Registration) with Aadhaar and educational certificates.</li>
  <li>Pay the requisite application fee and upload live photo & bilingual signature.</li>
  <li>Take a printout of the final submitted application form for future reference.</li>
</ol>
`,
    },
  },
  {
    id: "template-bihar-stet",
    label: "📜 Bihar STET (State Teacher Eligibility Test)",
    category: "Teaching",
    defaultData: {
      organization: "Bihar School Examination Board (BSEB)",
      postName: "Secondary (Paper 1) & Higher Secondary (Paper 2) Eligibility Test",
      category: "Teaching",
      status: "Upcoming",
      badgeText: "State Eligibility CBT",
      totalVacancies: "Eligibility Accreditation (No Vacancy Limit)",
      ageLimit: "Min: 21 Yrs | Max: 37 Yrs (UR Male), 40 Yrs (Female/BC/EBC), 42 Yrs (SC/ST)",
      eligibilitySummary: "Paper 1: Graduation with 50% + B.Ed. Paper 2: Post-Graduation with 50% + B.Ed.",
      applicationFee: {
        general: "Single Paper: ₹960 | Both Papers: ₹1440",
        scStPwD: "Single Paper: ₹760 | Both Papers: ₹1140",
        female: "As per category rules",
        paymentMode: "Online via Payment Gateway",
      },
      imageUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://secondary.biharboardonline.com",
      mockTestUrl: "/exams/bihar-stet",
      fullDetails: `
<h3>Bihar STET 2026 Examination Overview</h3>
<p>Bihar STET is conducted by BSEB as a Computer Based Test (CBT) across Bihar. Passing STET is mandatory for appearing in BPSC Teacher Recruitment for Classes 9 to 12.</p>
<h4>Examination Pattern</h4>
<ul>
  <li>150 Questions · 150 Marks · 150 Minutes duration.</li>
  <li>Part I: Subject Domain (100 Marks) | Part II: Art of Teaching & General Aptitude (50 Marks).</li>
  <li>No Negative Marking.</li>
</ul>
`,
    },
  },
  {
    id: "template-ctet",
    label: "🇮🇳 CTET (Central Teacher Eligibility Test - CBSE)",
    category: "Teaching",
    defaultData: {
      organization: "Central Board of Secondary Education (CBSE)",
      postName: "Central Teacher Eligibility Test (Paper 1 & Paper 2)",
      category: "Teaching",
      status: "Apply Online",
      badgeText: "National Gateway",
      totalVacancies: "All India Eligibility Certificate",
      ageLimit: "Minimum 18 Years, No Upper Age Limit",
      eligibilitySummary: "Paper 1 (PRT): 12th with 50% + D.El.Ed. Paper 2 (TGT/Middle): Graduation + B.Ed / D.El.Ed.",
      applicationFee: {
        general: "Single Paper: ₹1000 | Both Papers: ₹1200",
        scStPwD: "Single Paper: ₹500 | Both Papers: ₹600",
        female: "As per caste category",
        paymentMode: "Online Debit/Credit Card/Net Banking",
      },
      imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://ctet.nic.in",
      mockTestUrl: "/exams/ctet",
      fullDetails: `
<h3>CBSE CTET 2026 National Eligibility Certification</h3>
<p>CTET qualification is accepted by Central Government schools (KVS, NVS, Central Tibetan Schools) and State Government recruitments including BPSC TRE Classes 1 to 8.</p>
`,
    },
  },
  {
    id: "template-police",
    label: "👮 Police & Defense (Constable / Sub-Inspector)",
    category: "Police & Defense",
    defaultData: {
      organization: "Bihar Police Sub-ordinate Services Commission (BPSSC / CSBC)",
      postName: "Police Sub-Inspector (Daroga) & Constable",
      category: "Police & Defense",
      status: "Upcoming",
      badgeText: "Uniform Service",
      totalVacancies: "2,000+ Posts",
      ageLimit: "Min: 20 Yrs | Max: 37 Yrs (UR Male), 40 Yrs (BC/EBC), 42 Yrs (SC/ST)",
      eligibilitySummary: "SI: Graduation Degree in any stream. Constable: 10+2 Intermediate + Physical Standards.",
      applicationFee: {
        general: "₹700",
        scStPwD: "₹400",
        female: "₹400",
        paymentMode: "Online Net Banking / Cards",
      },
      imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://bpssc.bih.nic.in",
      mockTestUrl: "/exams",
      fullDetails: `
<h3>Police Sub-Inspector (SI) Recruitment Details</h3>
<p>Selection process involves Preliminary Written Examination (200 marks), Main Written Examination (General Hindi + General Studies), and Physical Efficiency Test (PET: Running, High Jump, Long Jump, Shot Put).</p>
`,
    },
  },
  {
    id: "template-state-psc",
    label: "🏛️ State Civil Services (BPSC Combined Competitive)",
    category: "Civil Services & PSC",
    defaultData: {
      organization: "Bihar Public Service Commission (BPSC)",
      postName: "Sub-Divisional Officer (SDO), DSP, Revenue Officer & Admin Cadre",
      category: "Civil Services & PSC",
      status: "Upcoming",
      badgeText: "Prestigious Gazetted",
      totalVacancies: "900+ Vacancies",
      ageLimit: "Min: 20/21/22 Yrs | Max: 37 Yrs (UR Male), 40 Yrs (BC/EBC/UR Female), 42 Yrs (SC/ST)",
      eligibilitySummary: "Bachelor's Degree in any discipline from a UGC recognized university.",
      applicationFee: {
        general: "₹600",
        scStPwD: "₹150",
        female: "₹150 (Bihar Domicile)",
        paymentMode: "Online via BPSC Gateway",
      },
      imageUrl: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://bpsc.bih.nic.in",
      mockTestUrl: "/exams",
      fullDetails: `
<h3>State Public Service Commission Combined Competitive Exam</h3>
<p>Prestigious recruitment for Administrative Services, Police Service, Commercial Tax Officer, and Revenue Service.</p>
<h4>Selection Stages</h4>
<ol>
  <li>Preliminary Exam (150 Marks Objective MCQ with Negative Marking)</li>
  <li>Mains Written Examination (General Hindi, GS Paper 1, GS Paper 2, Essay, Optional)</li>
  <li>Personal Interview (120 Marks)</li>
</ol>
`,
    },
  },
  {
    id: "template-ssc",
    label: "💼 Staff Selection Commission (SSC CGL / CHSL)",
    category: "SSC & Staff",
    defaultData: {
      organization: "Staff Selection Commission (SSC)",
      postName: "Assistant Section Officer, Inspector, Tax Assistant, DEO",
      category: "SSC & Staff",
      status: "Apply Online",
      badgeText: "Central Govt Ministries",
      totalVacancies: "15,000+ Posts",
      ageLimit: "18 to 30/32 Years (Relaxation as per central government norms)",
      eligibilitySummary: "Graduation for CGL, 10+2 Intermediate for CHSL, 10th Matric for MTS.",
      applicationFee: {
        general: "₹100",
        scStPwD: "Exempted (₹0)",
        female: "Exempted (₹0)",
        paymentMode: "Online BHIM UPI, Net Banking, Cards",
      },
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://ssc.gov.in",
      mockTestUrl: "/exams",
      fullDetails: `
<h3>SSC Central Ministries & Departments Recruitment</h3>
<p>National recruitment covering Ministries of External Affairs, Finance, Railways, CBDT, CBIC, and Central Vigilance Commission.</p>
`,
    },
  },
  {
    id: "template-banking",
    label: "🏦 Banking Recruitment (IBPS PO / Clerk / SBI)",
    category: "Banking & Finance",
    defaultData: {
      organization: "Institute of Banking Personnel Selection (IBPS)",
      postName: "Probationary Officer (PO) & Customer Service Associate (Clerk)",
      category: "Banking & Finance",
      status: "Apply Online",
      badgeText: "Public Sector Banks",
      totalVacancies: "10,000+ Posts",
      ageLimit: "20 to 28/30 Years as per cadre",
      eligibilitySummary: "Degree (Graduation) in any discipline with computer operating knowledge.",
      applicationFee: {
        general: "₹850",
        scStPwD: "₹175",
        female: "As per caste category",
        paymentMode: "Online Net Banking/Cards/UPI",
      },
      imageUrl: "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=200&auto=format&fit=crop&q=80",
      officialWebsiteUrl: "https://www.ibps.in",
      mockTestUrl: "/exams",
      fullDetails: `
<h3>Public Sector Bank Recruitment (IBPS / SBI)</h3>
<p>Two-tier online examination (Prelims + Mains) followed by Interview for PO vacancies in 11 participating public sector banks.</p>
`,
    },
  },
];

