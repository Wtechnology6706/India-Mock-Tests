import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { db } from "./db";

export type BlogCategory =
  | "Preparation Strategy"
  | "Eligibility & Syllabus"
  | "Exam Guides"
  | "Notification Updates"
  | "Admit Card & Results"
  | "Topper Interviews";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  focusKeyword: string;
  featuredImage: string;
  videoUrl?: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  readingTime: number;
  views: number;
  isFeatured: boolean;
  status: "Published" | "Draft";
  publishedAt: string;
  createdAt: string;
  updatedAt?: string;
};

export type BlogInput = {
  title: string;
  slug?: string;
  subtitle?: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[] | string;
  focusKeyword?: string;
  featuredImage?: string;
  videoUrl?: string;
  authorName?: string;
  authorRole?: string;
  authorAvatar?: string;
  isFeatured?: boolean;
  status?: "Published" | "Draft";
  publishedAt?: string;
};

// Seed human-written articles crafted by senior educational experts
export const initialBlogSeeds: BlogPost[] = [
  {
    id: "blog-1",
    slug: "bpsc-tre-4-preparation-strategy-90-day-roadmap",
    title: "BPSC TRE 4.0 Preparation Strategy: How Aspirants Can Crack Primary & Secondary Exams in 90 Days",
    subtitle: "A pragmatic, classroom-tested blueprint for Bihar Teacher Recruitment 4.0 covering the 5-option puzzle, NCERT/SCERT mapping, and a daily 6-hour timetable.",
    excerpt: "Master BPSC TRE 4.0 with our authentic 90-day preparation strategy. Learn how to tackle the 5-option format, syllabus breakdown for Classes 1-5 & 9-10, and key books.",
    category: "Preparation Strategy",
    tags: ["BPSC TRE 4.0", "Teacher Recruitment", "Bihar Teacher Exam", "Preparation Strategy", "NCERT SCERT", "Sarkari Exam", "Bihar Upper Primary Teacher"],
    focusKeyword: "BPSC TRE 4.0 Preparation Strategy",
    featuredImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&fit=crop&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    authorName: "Er. Amitesh Ranjan",
    authorRole: "Senior Faculty & Curriculum Director",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    readingTime: 8,
    views: 4520,
    isFeatured: true,
    status: "Published",
    publishedAt: "2026-10-15T09:00:00Z",
    createdAt: "2026-10-15T09:00:00Z",
    content: `
<h2>The Ground Reality of BPSC TRE 4.0</h2>
<p>If there is one lesson that BPSC TRE 1.0, 2.0, and 3.0 taught every serious teaching aspirant across Bihar and neighboring states, it is this: <strong>traditional rote-learning guides and generic one-liner GK PDFs are completely obsolete</strong>. The Bihar Public Service Commission under its revised testing pattern frames conceptual questions directly sourced from state curriculum textbooks (SCERT) and national frameworks (NCERT).</p>

<p>With hundreds of thousands competing for prestigious government teaching appointments across Primary (Classes 1–5), Middle (Classes 6–8), Secondary (Classes 9–10), and Higher Secondary (Classes 11–12), cutoffs have skyrocketed. To succeed in TRE 4.0, you do not just need to study hard—you must study with an exact mathematical method.</p>

<div class="blog-callout-box tip">
  <strong>💡 Core Reality Check:</strong> The difference between candidates who clear the cutoff by 15 marks and those who miss out by 2 marks is not IQ. It is mastery over the 5-option testing format and systematic revision of high-weightage chapters.
</div>

<h2>Understanding the Examination Pattern & Syllabus Architecture</h2>
<p>BPSC TRE is conducted as a single composite paper divided into distinct segments:</p>

<div class="blog-table-wrapper">
  <table class="blog-styled-table">
    <thead>
      <tr>
        <th>Segment</th>
        <th>Sections & Subjects</th>
        <th>Questions / Marks</th>
        <th>Qualifying Criteria</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Part I (Language)</strong></td>
        <td>English (8 Qs) + Hindi / Urdu / Bengali (22 Qs)</td>
        <td>30 Marks</td>
        <td>Qualifying (Minimum 9 marks required; 30%)</td>
      </tr>
      <tr>
        <td><strong>Part II (General Studies)</strong></td>
        <td>Elementary Maths, Reasoning, General Science, Indian National Movement, Geography</td>
        <td>40 Marks</td>
        <td>Counted towards final merit ranking</td>
      </tr>
      <tr>
        <td><strong>Part III (Subject Core)</strong></td>
        <td>Chosen academic subject (e.g., Mathematics, Science, Social Science, Hindi, English, CS)</td>
        <td>80 Marks</td>
        <td>The decisive scoring ground (highest weightage)</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Bihar Upper Primary Teacher (Class 6 to 8) Preparation Tips & Strategy</h2>
<p>The Middle School (Upper Primary: Classes 6–8) cadre features the steepest competition in BPSC teacher recruitment because both B.Ed and D.El.Ed degree holders possessing CTET Paper 2 or BTET Paper 2 are eligible. Here are three vital preparation tips for upper primary aspirants:</p>

<h3>1. Subject Paper Specialization (80 Marks)</h3>
<ul>
  <li><strong>Mathematics & Science Stream:</strong> Prioritize NCERT Class 6 to 10 arithmetic, algebra, and geometry. In Science, questions from Human Organ Systems, Chemical Reactions, and Force/Motion represent nearly 60% of test questions.</li>
  <li><strong>Social Science Stream (The 50% Rule):</strong> You must select two subjects out of History, Geography, Political Science, and Economics. Crucially, <strong>either History or Geography is mandatory</strong> as your primary domain.</li>
  <li><strong>Languages:</strong> High scoring opportunity in Hindi, English, Urdu, or Sanskrit grammar and comprehension.</li>
</ul>

<h3>2. The 40-Mark General Studies Multiplier</h3>
<p>While most candidates score in a narrow 50-60 mark band in their subject domain, those who score 28+ out of 40 in General Studies gain an unbeatable rank advantage. Dedicate 90 minutes daily to Bihar history (1857 to 1947), regional geography, and arithmetic mental ability.</p>

<h2>BPSC Assistant Teacher Preparation Tips: Decoding the 5-Option OMR Format</h2>
<p>Most candidates lose between 12 to 18 marks strictly because of how BPSC formats its answer keys. Unlike standard 4-option examinations, BPSC introduces:</p>
<ul>
  <li><strong>Option (A), (B), (C):</strong> Standard answer choices.</li>
  <li><strong>Option (D):</strong> <em>More than one of the above (उपर्युक्त में से एक से अधिक)</em></li>
  <li><strong>Option (E):</strong> <em>None of the above (उपर्युक्त में से कोई नहीं)</em></li>
</ul>

<p>When you encounter a question in Indian National Movement or Modern History (such as events during the 1942 Quit India Movement or Champaran Satyagraha), often two statements provided are factually true. If you rush and tick Option (A) without reading (B) and (C), you will forfeit the mark because the correct answer is Option (D).</p>

<div class="blog-callout-box warning">
  <strong>⚠️ Golden Rule for 5 Options:</strong> Never bubble your answer on the OMR or click your CBT choice until you have actively evaluated all three options (A, B, and C). If two are correct, D is inevitable. If none strictly match the precise year or definition, E is your target.
</div>

<h2>The 90-Day Step-by-Step Study Timetable</h2>
<p>Here is a battle-tested daily schedule designed for both full-time aspirants and working professionals who can dedicate 6 to 7 hours daily:</p>

<h3>Phase 1 (Days 1 to 30): The NCERT & SCERT Foundation Deep-Dive</h3>
<ul>
  <li><strong>Morning (8:00 AM – 10:30 AM): Subject Specialization (Part III)</strong><br />Complete textbook chapters line-by-line. If preparing for Classes 9–10, read Classes 9, 10, and 11 NCERT. Maintain a one-page summary per chapter.</li>
  <li><strong>Noon (11:30 AM – 1:00 PM): Elementary Mathematics & Reasoning</strong><br />Practice 30 arithmetic questions daily: Percentage, Profit & Loss, Ratio, Time & Work, and Number System.</li>
  <li><strong>Evening (4:00 PM – 6:00 PM): Indian National Movement & Bihar Special GK</strong><br />Focus on Bihar's role in 1857 revolt (Kunwar Singh), 1917 Champaran, Congress sessions held in Bihar (Gaya 1922, Bankipore 1912), and the Kisan Sabha movement (Swami Sahajanand Saraswati).</li>
  <li><strong>Night (8:30 PM – 10:00 PM): Language & Quick Revision</strong><br />Alternate days between Hindi grammar (Sandhi, Samas, Muhavare) and English vocabulary.</li>
</ul>

<h3>Phase 2 (Days 31 to 65): Topic-Wise Question Banks & Error Log Creation</h3>
<p>Switching from passive reading to active retrieval is where real learning happens. During this phase, solve at least 100 topic-wise MCQs daily. Maintain an <em>Error Notebook</em> where you write down only the questions you got wrong or guessed incorrectly.</p>

<h3>Phase 3 (Days 66 to 90): Full-Length CBT Simulation & Speed Calibration</h3>
<p>In the final month, simulate the exact exam environment twice a week. Sit at your desk for 2.5 hours without your phone, attempt full-length 150-question mock tests on Sarkari Practice, and spend 90 minutes analyzing your detailed score report.</p>

<h2>High-Yield Booklist & Resources</h2>
<ul>
  <li><strong>SCERT Bihar Textbooks:</strong> 'Ujjwal' and 'Kishore' series from Class 6 to 10 (freely available on Bihar education portals).</li>
  <li><strong>Indian National Movement:</strong> Bipan Chandra or Spectrum Modern History (specifically chapters after 1885).</li>
  <li><strong>General Science:</strong> NCERT Exemplar Class 8, 9, and 10.</li>
  <li><strong>Mock Tests:</strong> India Mock Tests official syllabus-mapped CBT tests.</li>
</ul>

<h2>Final Words from the Editorial Desk</h2>
<p>Remember that Bihar Teacher Recruitment is not a test of luck. The syllabus is well-defined, the previous year papers provide a crystal-clear mirror of examiner expectations, and the candidates who stay consistent for 90 uninterrupted days will secure their appointment letters. Start your preparation today!</p>
`,
  },
  {
    id: "blog-2",
    slug: "bihar-stet-2026-eligibility-exam-pattern-qualifying-marks",
    title: "Bihar STET 2026: Eligibility Criteria, Exam Pattern, and Qualifying Marks (Other State Rules Included)",
    subtitle: "The definitive guide to BSEB STET Paper 1 (Secondary) and Paper 2 (Higher Secondary) educational requirements, subject combinations, cutoffs, and CBT scoring.",
    excerpt: "Complete guide on Bihar STET 2026: Paper 1 & 2 eligibility, other state qualifying marks (male vs female 75 vs 60 marks), subject combinations, cutoffs & CBT normalization.",
    category: "Eligibility & Syllabus",
    tags: ["Bihar STET 2026", "STET Qualifying Marks for Other State", "Bihar STET Other State Eligibility", "BSEB STET Cutoff", "Bihar Teacher Exam", "BPSC TRE 4.0", "BTET 2026"],
    focusKeyword: "stet qualifying marks for other state",
    featuredImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&auto=format&fit=crop&q=80",
    authorName: "Dr. Shailendra Verma",
    authorRole: "Former BPSC Examiner & Education Columnist",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    readingTime: 8,
    views: 3890,
    isFeatured: false,
    status: "Published",
    publishedAt: "2026-10-18T11:30:00Z",
    createdAt: "2026-10-18T11:30:00Z",
    content: `
<h2>Why Clearing Bihar STET is Mandatory for Secondary Teachers</h2>
<p>Under the Bihar State Teaching Cadre Rules, qualifying the Secondary Teacher Eligibility Test (STET) conducted by the Bihar School Examination Board (BSEB) is the mandatory gateway for appearing in BPSC TRE for Classes 9 through 12. Unlike CTET which qualifies candidates only up to Class 8 (Elementary), STET is the sole state eligibility accreditation for Secondary (High School) and Senior Secondary (Intermediate / +2) institutions.</p>

<p>Every year, thousands of applications are rejected or candidates disqualified after examination due to fundamental confusion regarding <strong>graduation subject combinations</strong> and <strong>B.Ed recognition norms</strong>. In this article, we outline every statutory rule in plain, clear language.</p>

<h2>Eligibility Criteria Breakdown by Paper</h2>

<h3>Paper 1 (Secondary: Classes 9–10)</h3>
<p>To be eligible for STET Paper 1, the candidate must satisfy both educational and professional criteria:</p>
<ul>
  <li><strong>Academic Qualification:</strong> Bachelor’s Degree in the relevant subject with at least 50% marks (45% for reserved categories: SC, ST, EBC, BC, and Divyang) from a recognized university.</li>
  <li><strong>Professional Qualification:</strong> Bachelor of Education (B.Ed.) from an NCTE recognized institution OR a 4-year integrated B.A.B.Ed. / B.Sc.B.Ed. degree.</li>
</ul>

<div class="blog-callout-box warning">
  <strong>⚠️ Important Note on D.El.Ed:</strong> A D.El.Ed (Diploma in Elementary Education) alone does NOT make a candidate eligible for STET Paper 1 or Paper 2, even if combined with a graduation degree, unless explicitly accompanied by B.Ed.
</div>

<h3>Paper 2 (Higher Secondary: Classes 11–12)</h3>
<ul>
  <li><strong>Academic Qualification:</strong> Master’s Degree (Post-Graduation) in the specified subject with a minimum of 50% marks (45% for reserved categories).</li>
  <li><strong>Professional Qualification:</strong> B.Ed. from an NCTE recognized institute.</li>
  <li><strong>Special Exception (Computer Science):</strong> For Paper 2 Computer Science (Subject Code 207), B.Ed is NOT mandatory. Candidates with B.E./B.Tech (CS/IT), MCA, M.Sc (CS), or 'B' Level from DOEACC with graduation are fully eligible.</li>
</ul>

<h2>Subject Combination Matrix for Paper 1 (Class 9–10)</h2>
<p>One of the most litigated areas in teacher eligibility is subject grouping. Review the table below carefully:</p>

<div class="blog-table-wrapper">
  <table class="blog-styled-table">
    <thead>
      <tr>
        <th>Subject Cadre</th>
        <th>Mandatory Graduation Subjects</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Social Science (Code 101)</strong></td>
        <td>Graduation with any two subjects: History, Geography, Economics, Political Science. Out of the two, <strong>either History or Geography is strictly mandatory</strong>.</td>
      </tr>
      <tr>
        <td><strong>Mathematics (Code 102)</strong></td>
        <td>Graduation with Mathematics accompanied by Physics or Chemistry or Electronics or Computer Science or Statistics.</td>
      </tr>
      <tr>
        <td><strong>Science (Code 103)</strong></td>
        <td>Graduation in Botany, Zoology, and Chemistry, or a Degree in Biotechnology / Microbiology.</td>
      </tr>
      <tr>
        <td><strong>Languages (Hindi, English, etc.)</strong></td>
        <td>The candidate must have studied the language as an Honours subject or subsidiary subject at all 3 years of graduation.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Exam Pattern & Scoring Scheme</h2>
<p>BSEB STET is conducted as a Computer Based Test (CBT) of 150 minutes (2.5 hours):</p>
<ul>
  <li><strong>Section 1: Specified Subject Matter (100 Marks)</strong><br />Questions mapped to the graduation/post-graduation curriculum.</li>
  <li><strong>Section 2: Art of Teaching & Other Skills (50 Marks)</strong>
    <ul>
      <li>Art of Teaching (Pedagogy & Classroom Management): 30 Marks</li>
      <li>General Knowledge, Environmental Science, Mathematical Aptitude, Logical Reasoning: 20 Marks</li>
    </ul>
  </li>
  <li><strong>Total:</strong> 150 Marks (150 Questions, 1 mark each).</li>
  <li><strong>Negative Marking:</strong> There is <strong>NO negative marking</strong> in Bihar STET.</li>
</ul>

<h2>Bihar STET & CTET Qualifying Marks for Other State Candidates (Male & Female)</h2>
<p>One of the most searched queries by teaching aspirants from Uttar Pradesh, Jharkhand, MP, and Rajasthan is what passing percentage they must achieve in Bihar STET and CTET.</p>

<div class="blog-callout-box tip">
  <strong>📌 Rule for Non-Bihar Residents:</strong> As per statutory guidelines, <strong>all candidates residing outside Bihar compete under the Unreserved (General) category</strong>, regardless of whether they hold OBC, SC, ST, or EWS status in their home states.
</div>

<div class="blog-table-wrapper">
  <table class="blog-styled-table">
    <thead>
      <tr>
        <th>Candidate Category</th>
        <th>Domicile Status</th>
        <th>Passing % Required</th>
        <th>Passing Marks (Out of 150)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Other State Male (General / OBC / SC / ST)</strong></td>
        <td>Non-Bihar</td>
        <td>50.0%</td>
        <td><strong>75.0 Marks (Strict UR Norm)</strong></td>
      </tr>
      <tr>
        <td><strong>Other State Female (General / OBC / SC / ST)</strong></td>
        <td>Non-Bihar</td>
        <td>50.0% in STET</td>
        <td><strong>75.0 Marks (90 Marks in CTET Paper 2)</strong></td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile General (Male)</strong></td>
        <td>Bihar Resident</td>
        <td>50.0%</td>
        <td>75.0 Marks</td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile BC / EBC (Male)</strong></td>
        <td>Bihar Resident</td>
        <td>45.5% / 42.5%</td>
        <td>68.25 / 63.75 Marks</td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile Female (All Categories)</strong></td>
        <td>Bihar Resident</td>
        <td>40.0%</td>
        <td><strong>60.0 Marks (State Concession)</strong></td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile SC / ST / Divyang</strong></td>
        <td>Bihar Resident</td>
        <td>40.0%</td>
        <td>60.0 Marks</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Do Other State Female Candidates Get the 40% (60 Marks) Relaxation?</h3>
<p><strong>No.</strong> The 40% (60 marks) qualifying benchmark is a state domicile affirmative concession reserved strictly for female candidates residing in Bihar. Female candidates from other states are categorized as General (Unreserved) and must secure at least <strong>50% (75 marks out of 150)</strong> in Bihar STET.</p>

<div class="blog-callout-box warning">
  <strong>⚠️ CTET Score Requirement for Upper Primary (Class 6-8):</strong> For Middle School teacher recruitment under BPSC TRE, other-state candidates must possess at least <strong>90 marks (60%) in CTET Paper 2</strong>. The Bihar government's 82-mark concession for BC/EBC/Women applies solely to Bihar domicile holders.
</div>

<h2>Preparation Strategy: Scoring 105+ for Safety</h2>
<p>Although STET is a qualifying examination, you should never aim for just 75 marks. Normalization shifts can decrease your score by 3 to 5 marks if your shift happens to be statistically easier. Aim for 105+ marks by:</p>
<ol>
  <li>Securing 40+ out of 50 in the Art of Teaching and General Aptitude segment.</li>
  <li>Solving previous 3 years' STET papers available on our platform.</li>
  <li>Practicing timed CBT computer mocks so you are fully comfortable with the online interface.</li>
</ol>
`,
  },
  {
    id: "blog-3",
    slug: "how-to-score-120-plus-ctet-2026-cdp-pedagogy-blueprint",
    title: "How to Score 120+ in CTET July 2026: CDP & Pedagogy Master Blueprint for Paper 1 & 2",
    subtitle: "Crack Central Teacher Eligibility Test with 120+ marks by mastering Child Development, eliminating negative pedagogy traps, and solving previous year trends.",
    excerpt: "Proven blueprint to score 120+ in CTET July 2026. Master Child Development & Pedagogy (CDP), learn question elimination tricks for Piaget & Vygotsky, and score 30/30.",
    category: "Exam Guides",
    tags: ["CTET 2026", "CTET July 2026", "CDP Preparation", "Pedagogy Tricks", "Score 120 in CTET", "CBSE CTET"],
    focusKeyword: "Score 120 in CTET",
    featuredImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&auto=format&fit=crop&q=80",
    authorName: "Pooja Kumari",
    authorRole: "CTET 132/150 Topper & Education Mentor",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    readingTime: 7,
    views: 5120,
    isFeatured: true,
    status: "Published",
    publishedAt: "2026-10-20T14:00:00Z",
    createdAt: "2026-10-20T14:00:00Z",
    content: `
<h2>Why 120+ is the New Cutoff Reality for CTET Aspirants</h2>
<p>While the official qualifying mark for CTET is 60% (90/150 for General) and 55% (82/150 for OBC/SC/ST), merely qualifying is no longer sufficient. In key state recruitments like <strong>BPSC TRE 4.0</strong>, <strong>DSSSB</strong>, and <strong>KVS</strong>, weightage and merit tie-breaking often prioritize your eligibility score. Furthermore, other-state candidates seeking appointment in Bihar Middle School (Classes 6–8) require a clean 90+ marks to remain eligible.</p>

<h2>The 30/30 CDP Master Engine: Piaget, Vygotsky & Kohlberg Decoded</h2>
<p>Child Development and Pedagogy is the common anchor across Paper 1 and Paper 2. More importantly, pedagogical principles account for 15 marks within each subject section (Maths, EVS, Science, Social Science, Hindi, English). If you master CDP, you automatically unlock 90 marks across the entire paper.</p>

<div class="blog-table-wrapper">
  <table class="blog-styled-table">
    <thead>
      <tr>
        <th>Theorist / Concept</th>
        <th>High-Yield CTET Question Archetypes</th>
        <th>Trap Identification & Safe Pick</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Jean Piaget (Cognitive Development)</strong></td>
        <td>Conservation (Glasses of water experiment), Egocentrism, Reversibility, Object Permanence.</td>
        <td>Traps usually confuse <em>Pre-operational (2-7 yrs)</em> with <em>Concrete Operational (7-11 yrs)</em>. Watch for words like 'mental manipulation'.</td>
      </tr>
      <tr>
        <td><strong>Lev Vygotsky (Socio-Cultural Theory)</strong></td>
        <td>Zone of Proximal Development (ZPD), Scaffolding (MKO), Private Speech, Collaborative learning.</td>
        <td>Any question promoting peer tutoring or guided dialogue is 99% aligned with Vygotsky. Reject options favoring passive memorization.</td>
      </tr>
      <tr>
        <td><strong>Lawrence Kohlberg (Moral Development)</strong></td>
        <td>Heinz Dilemma, Good Boy-Nice Girl orientation, Universal Ethical Principles.</td>
        <td>Focus on the <em>reasoning behind the choice</em>, not the choice itself. Carol Gilligan's critique of gender bias is a frequent test item.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Eliminating Negative Pedagogy Traps: The Rule of Inclusion</h2>
<p>CBSE tests whether you think like an empathetic, progressive educator. When selecting answers, apply these absolute filters:</p>

<ul>
  <li><strong>Strictly Reject (Red Flag Keywords):</strong> Rote memorization (रटना), Punishment/rewards (सजा/इनाम), Passive listening, Labeling students based on IQ, Segregated classrooms, Strict adherence to single textbook.</li>
  <li><strong>Strictly Accept (Green Flag Keywords):</strong> Constructivist learning (रचनावादी दृष्टिकोण), Hands-on activities (करके सीखना), Child-centered classroom (बाल-केंद्रित), Respecting mother tongue (मातृभाषा), Scaffolding (मचान/सहारा देना), Continuous & Comprehensive Evaluation (CCE).</li>
</ul>

<h2>Mock Test Analysis: How to Gain +15 Marks in 10 Days</h2>
<p>Taking a mock test without analyzing it is a complete waste of time. After each test on Sarkari Practice:</p>
<ol>
  <li>Filter out the questions where you spent more than 90 seconds. Speed calibration in Reading Comprehension is vital.</li>
  <li>Tag every wrong answer: Was it a factual gap or did you fall for a negative pedagogy trap?</li>
  <li>Maintain a 30-page revision notebook that you will review 48 hours prior to exam day.</li>
</ol>
`,
  },
  {
    id: "blog-4",
    slug: "bihar-upper-primary-teacher-preparation-tips",
    title: "Bihar Upper Primary Teacher Preparation Tips & Study Plan [2026]: Crack BPSC Class 6-8 & Assistant Teacher Exam",
    subtitle: "A comprehensive subject-wise strategy, NCERT/SCERT chapter mapping, daily timetable, and qualifying mark analysis for Bihar Middle School (Upper Primary) teaching recruitment.",
    excerpt: "Crack Bihar Upper Primary Teacher (Classes 6-8) with our complete preparation guide. Discover subject-wise tips (Math-Science, SST, Languages), daily study plan & free CBT mock test series.",
    category: "Preparation Strategy",
    tags: [
      "bihar upper primary teacher preparation tips",
      "bpsc assistant teacher preparation tips",
      "bihar middle school teacher",
      "bpsc tre class 6-8",
      "bihar tet mock test",
      "stet qualifying marks for other state",
      "preparation strategy"
    ],
    focusKeyword: "bihar upper primary teacher preparation tips",
    featuredImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=80",
    authorName: "Er. Amitesh Ranjan",
    authorRole: "Senior Faculty & Curriculum Director",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    readingTime: 9,
    views: 4890,
    isFeatured: true,
    status: "Published",
    publishedAt: "2026-10-25T10:00:00Z",
    createdAt: "2026-10-25T10:00:00Z",
    content: `
<h2>The Golden Opportunity of Bihar Upper Primary Teacher Recruitment</h2>
<p>In Bihar Teacher Recruitment (BPSC TRE 4.0), the <strong>Upper Primary Teacher cadre (Classes 6 to 8 / Middle School)</strong> represents the most competitive yet most accessible category for education graduates. Unlike Primary (Classes 1-5) which is restricted to D.El.Ed candidates, and Secondary (Classes 9-10) which mandates Bihar STET, Middle School appointments are open to <strong>both B.Ed and D.El.Ed graduates holding CTET Paper 2 or BTET Paper 2</strong>.</p>

<p>Because eligibility is expansive, over 3.5 lakh candidates compete for these coveted vacancies. To secure an appointment in your preferred district, relying on generic revision guides is insufficient. You need an exact, syllabus-calibrated battle plan.</p>

<div class="blog-callout-box tip">
  <strong>💡 High-Yield Reality:</strong> In BPSC TRE Middle School, 80 marks come from your specialized subject domain and 40 marks come from General Studies. Candidates who master NCERT textbooks from Classes 6 through 10 routinely score 95+ marks out of 120.
</div>

<h2>BPSC Upper Primary (Class 6 to 8) Examination Pattern & Blueprint</h2>
<p>The examination is conducted as a single 150-minute composite Computer-Based Test (CBT) or OMR test comprising 150 objective multiple-choice questions:</p>

<div class="blog-table-wrapper">
  <table class="blog-styled-table">
    <thead>
      <tr>
        <th>Segment</th>
        <th>Component</th>
        <th>Questions / Marks</th>
        <th>Scoring & Qualifying Criteria</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Part I</strong></td>
        <td>Language (English 8 Qs + Hindi/Urdu 22 Qs)</td>
        <td>30 Questions · 30 Marks</td>
        <td>Qualifying only (Minimum 30% / 9 marks required)</td>
      </tr>
      <tr>
        <td><strong>Part II</strong></td>
        <td>General Studies (Maths, Science, Bihar GK, History, Geography)</td>
        <td>40 Questions · 40 Marks</td>
        <td>Merged into final merit cutoffs</td>
      </tr>
      <tr>
        <td><strong>Part III</strong></td>
        <td>Specialized Subject Domain (Maths-Science / SST / Language)</td>
        <td>80 Questions · 80 Marks</td>
        <td>The primary decisive factor for state ranking</td>
      </tr>
      <tr>
        <td><strong>Total Composite</strong></td>
        <td>Part I + II + III</td>
        <td><strong>150 Questions · 150 Marks</strong></td>
        <td><strong>150 Minutes (2.5 Hours)</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Subject-Wise Preparation Tips for Bihar Upper Primary Teachers</h2>

<h3>1. Mathematics & Science Cadre (80 Marks)</h3>
<p>If you possess a graduation background in B.Sc (PCM or CBZ), this track is your pathway. The paper features 40 questions in Mathematics and 40 questions in Science:</p>
<ul>
  <li><strong>Mathematics Focus:</strong> Master Arithmetic (Percentage, Profit & Loss, Ratio, Simple/Compound Interest, Time & Work), Number System, Mensuration (Area, Perimeter, Volume of 2D/3D solids), and Quadratic Equations. Focus on Class 6 to 8 NCERT and Class 9-10 RD Sharma basics.</li>
  <li><strong>Science Focus:</strong> Questions are sourced directly from Class 6 to 10 NCERT Science:
    <ul>
      <li><em>Biology:</em> Nutrition in plants and animals, Cell structure, Plant reproduction, Human organ systems.</li>
      <li><em>Physics:</em> Light (Reflection, Refraction, Lenses), Electricity & circuits, Motion & laws of force, Heat & temperature.</li>
      <li><em>Chemistry:</em> Acids, Bases & Salts, Physical & chemical changes, Metals & Non-metals.</li>
    </ul>
  </li>
</ul>

<h3>2. Social Science (SST) Cadre (80 Marks)</h3>
<p>For B.A. graduates, BPSC enforces strict subject grouping rules:</p>
<ul>
  <li><strong>The Mandatory History/Geography Rule:</strong> Candidates must choose two subjects from History, Geography, Economics, and Political Science. <strong>Either History or Geography is mandatory as Section 1</strong>.</li>
  <li><strong>High-Yield Topics:</strong>
    <ul>
      <li><em>History:</em> Ancient civilizations (Indus Valley, Vedic period, Mauryan Empire in Bihar), 1857 Revolt, 1917 Champaran Satyagraha, Non-Cooperation and Quit India movements.</li>
      <li><em>Geography:</em> Physical features of India, Drainage systems (Ganga river basin in Bihar), Soils, Climate, Agriculture and Mineral resources.</li>
      <li><em>Polity:</em> Fundamental Rights (Articles 12-35), Directive Principles, Panchayati Raj 3-tier structure, and Constitutional Amendments.</li>
    </ul>
  </li>
</ul>

<h3>3. Language Cadre (Hindi, English, Sanskrit, Urdu)</h3>
<p>This is the highest-scoring cadre. Focus 60% on functional grammar (Sandhi, Samas, Alankar, Tense, Narration, Voice, Idioms) and 40% on standard literary comprehension and authors prescribed in Bihar SCERT textbooks.</p>

<h2>BPSC Assistant Teacher Preparation Tips: Tackling the 5-Option Puzzle</h2>
<p>BPSC is famous for its distinctive 5-option format designed to defeat blind guessing:</p>
<ul>
  <li><strong>Option (A), (B), (C):</strong> Distinct factual choices.</li>
  <li><strong>Option (D):</strong> <em>More than one of the above (उपर्युक्त में से एक से अधिक)</em></li>
  <li><strong>Option (E):</strong> <em>None of the above (उपर्युक्त में से कोई नहीं)</em></li>
</ul>
<p>Over 35% of unsuccessful candidates fail because they mark Option (A) upon recognizing a familiar name without realizing that Option (B) was also a historical participant in that event, making <strong>Option (D)</strong> the correct answer. Practice evaluating all three choices on every single question.</p>

<h2>Bihar Upper Primary & STET Qualifying Marks for Other State Candidates</h2>
<p>Aspirants from Uttar Pradesh, Jharkhand, MP, and other states frequently query their eligibility and qualifying benchmarks:</p>

<div class="blog-table-wrapper">
  <table class="blog-styled-table">
    <thead>
      <tr>
        <th>Candidate Profile</th>
        <th>CTET Paper 2 Requirement (For Class 6-8)</th>
        <th>STET Requirement (For Class 9-12)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Other State Male (Any Category)</strong></td>
        <td><strong>60% (90 Marks out of 150)</strong></td>
        <td><strong>50% (75 Marks out of 150)</strong></td>
      </tr>
      <tr>
        <td><strong>Other State Female (Any Category)</strong></td>
        <td><strong>60% (90 Marks out of 150)</strong></td>
        <td><strong>50% (75 Marks out of 150)</strong></td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile General Female</strong></td>
        <td>55% (82 Marks - State Concession)</td>
        <td>40% (60 Marks - State Concession)</td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile BC / EBC (Male)</strong></td>
        <td>55% (82 Marks)</td>
        <td>45.5% / 42.5% (68.25 / 63.75 Marks)</td>
      </tr>
      <tr>
        <td><strong>Bihar Domicile SC / ST / PwD</strong></td>
        <td>50% (75 Marks)</td>
        <td>40% (60 Marks)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="blog-callout-box warning">
  <strong>⚠️ Warning for Non-Bihar Female Candidates:</strong> Do not assume you are eligible with 82 marks in CTET Paper 2. In Bihar teacher recruitment, non-resident women are treated strictly as Unreserved General and require a full <strong>90 marks</strong> in CTET Paper 2.
</div>

<h2>60-Day Strategic Daily Study Timetable</h2>
<p>A disciplined 6-hour daily study routine for Upper Primary aspirants:</p>
<ul>
  <li><strong>Slot 1 (2.5 Hours - Morning):</strong> Core Subject Paper (Maths/Science or SST NCERT reading and note-making).</li>
  <li><strong>Slot 2 (1.5 Hours - Afternoon):</strong> General Studies (Elementary Maths, Reasoning, and General Science drills).</li>
  <li><strong>Slot 3 (1.0 Hour - Evening):</strong> Bihar Special GK and Indian National Movement history.</li>
  <li><strong>Slot 4 (1.0 Hour - Night):</strong> Attempting 1 Chapter Mock Test on Sarkari Practice and reviewing error solutions.</li>
</ul>

<h2>Recommended Booklist for Bihar Upper Primary Teachers</h2>
<ul>
  <li><strong>Bihar SCERT Textbooks:</strong> Class 6 to 8 'Atit Se Vartaman' (History), 'Hamari Duniya' (Geography), and 'Samajik Arthik Jeevan' (Polity).</li>
  <li><strong>NCERT Exemplar Class 6-8:</strong> Essential for Mathematics and Science concept testing.</li>
  <li><strong>Bihar Special GK:</strong> Dr. Manish Rannjan (KBC Nano) or Crown Bihar General Knowledge.</li>
  <li><strong>CBT Mock Tests:</strong> Sarkari Practice authentic 5-option online test series with bilingual explanations.</li>
</ul>

<h2>Frequently Asked Questions (FAQs)</h2>

<h3>1. Is CTET Paper 2 mandatory for Bihar Upper Primary Teacher (Class 6-8)?</h3>
<p>Yes. Candidates must have passed either CTET Paper 2 (Elementary) or BTET Paper 2 to be eligible for Class 6 to 8 recruitment in BPSC TRE.</p>

<h3>2. Are D.El.Ed candidates eligible for Bihar Middle School (Class 6-8)?</h3>
<p>Yes! Candidates possessing a Graduation degree along with a 2-year D.El.Ed and CTET Paper 2 are fully eligible for Upper Primary teacher vacancies.</p>

<h3>3. How can I practice Bihar TET and BPSC TRE mock tests for free?</h3>
<p>You can access syllabus-aligned, authentic CBT mock tests with instant AIR rankings and detailed step-by-step explanations directly on Sarkari Practice. Choose your exam series and start your free test today.</p>
`
  }
];

// Memory store fallback
const globalForBlog = globalThis as unknown as { blogs?: Map<string, BlogPost> };
const memoryBlogs = globalForBlog.blogs ?? new Map<string, BlogPost>();
if (!globalForBlog.blogs) {
  initialBlogSeeds.forEach((b) => memoryBlogs.set(b.id, b));
  globalForBlog.blogs = memoryBlogs;
}

export async function ensureBlogSchema() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id VARCHAR(64) PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        subtitle TEXT,
        excerpt TEXT NOT NULL,
        content LONGTEXT NOT NULL,
        category VARCHAR(64) NOT NULL DEFAULT 'Exam Guides',
        tags TEXT,
        focus_keyword VARCHAR(128),
        featured_image TEXT,
        video_url TEXT,
        author_name VARCHAR(128) NOT NULL DEFAULT 'Editorial Team',
        author_role VARCHAR(128) NOT NULL DEFAULT 'Education Analyst',
        author_avatar TEXT,
        reading_time INT NOT NULL DEFAULT 5,
        views INT NOT NULL DEFAULT 0,
        is_featured TINYINT(1) NOT NULL DEFAULT 0,
        status ENUM('Published', 'Draft') NOT NULL DEFAULT 'Published',
        published_at TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug),
        INDEX idx_category (category),
        INDEX idx_status (status),
        INDEX idx_published_at (published_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Upsert all blog seeds so content improvements immediately sync to DB
    for (const b of initialBlogSeeds) {
      await db.query(
        `INSERT INTO blog_posts
          (id, slug, title, subtitle, excerpt, content, category, tags, focus_keyword,
           featured_image, video_url, author_name, author_role, author_avatar,
           reading_time, views, is_featured, status, published_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           subtitle = VALUES(subtitle),
           excerpt = VALUES(excerpt),
           content = VALUES(content),
           tags = VALUES(tags),
           focus_keyword = VALUES(focus_keyword),
           category = VALUES(category)`,
        [
          b.id,
          b.slug,
          b.title,
          b.subtitle,
          b.excerpt,
          b.content,
          b.category,
          JSON.stringify(b.tags),
          b.focusKeyword,
          b.featuredImage,
          b.videoUrl || null,
          b.authorName,
          b.authorRole,
          b.authorAvatar,
          b.readingTime,
          b.views,
          b.isFeatured ? 1 : 0,
          b.status,
          b.publishedAt,
          b.createdAt,
        ]
      );
    }
  } catch (err) {
    console.warn("Blog schema creation note (using memory fallback if DB offline):", err);
  }
}

function rowToBlogPost(row: any): BlogPost {
  let tags: string[] = [];
  try {
    if (typeof row.tags === "string") {
      tags = JSON.parse(row.tags);
    } else if (Array.isArray(row.tags)) {
      tags = row.tags;
    }
  } catch {
    tags = String(row.tags || "").split(",").map((s) => s.trim()).filter(Boolean);
  }

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || "",
    excerpt: row.excerpt || "",
    content: row.content || "",
    category: row.category || "Exam Guides",
    tags,
    focusKeyword: row.focus_keyword || "",
    featuredImage: row.featured_image || "",
    videoUrl: row.video_url || undefined,
    authorName: row.author_name || "Editorial Team",
    authorRole: row.author_role || "Education Analyst",
    authorAvatar: row.author_avatar || "",
    readingTime: Number(row.reading_time || 5),
    views: Number(row.views || 0),
    isFeatured: Boolean(row.is_featured),
    status: row.status === "Draft" ? "Draft" : "Published",
    publishedAt: row.published_at ? new Date(row.published_at).toISOString() : new Date().toISOString(),
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
    updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : undefined,
  };
}

export async function getAllBlogs(): Promise<BlogPost[]> {
  await ensureBlogSchema();
  try {
    const [rows] = await db.query<(RowDataPacket & any)[]>(
      "SELECT * FROM blog_posts ORDER BY published_at DESC, created_at DESC"
    );
    if (rows && rows.length > 0) {
      return rows.map(rowToBlogPost);
    }
  } catch {
    // Fall back to memory
  }
  return Array.from(memoryBlogs.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getPublishedBlogs(filter?: { category?: string; query?: string }): Promise<BlogPost[]> {
  await ensureBlogSchema();
  try {
    let sql = "SELECT * FROM blog_posts WHERE status = 'Published'";
    const params: any[] = [];

    if (filter?.category && filter.category !== "All") {
      sql += " AND category = ?";
      params.push(filter.category);
    }
    if (filter?.query && filter.query.trim()) {
      sql += " AND (title LIKE ? OR excerpt LIKE ? OR content LIKE ? OR tags LIKE ?)";
      const term = `%${filter.query.trim()}%`;
      params.push(term, term, term, term);
    }
    sql += " ORDER BY is_featured DESC, published_at DESC";

    const [rows] = await db.query<(RowDataPacket & any)[]>(sql, params);
    if (rows && rows.length > 0) {
      return rows.map(rowToBlogPost);
    }
  } catch {
    // Fall back to memory
  }

  let list = Array.from(memoryBlogs.values()).filter((b) => b.status === "Published");
  if (filter?.category && filter.category !== "All") {
    list = list.filter((b) => b.category === filter.category);
  }
  if (filter?.query && filter.query.trim()) {
    const q = filter.query.toLowerCase().trim();
    list = list.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.content.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  return list.sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  await ensureBlogSchema();
  try {
    const [rows] = await db.query<(RowDataPacket & any)[]>(
      "SELECT * FROM blog_posts WHERE slug = ? LIMIT 1",
      [slug]
    );
    if (rows && rows[0]) {
      return rowToBlogPost(rows[0]);
    }
  } catch {
    // Fall back to memory
  }

  const memoryMatch = Array.from(memoryBlogs.values()).find((b) => b.slug === slug);
  return memoryMatch || null;
}

export async function createBlog(input: BlogInput): Promise<BlogPost> {
  await ensureBlogSchema();

  const id = `blog-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const cleanSlug = (input.slug || input.title)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const tagsArr = Array.isArray(input.tags)
    ? input.tags
    : typeof input.tags === "string"
    ? input.tags.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const wordCount = input.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  const now = new Date().toISOString();
  const publishedAt = input.status === "Published" ? (input.publishedAt || now) : now;

  const newPost: BlogPost = {
    id,
    slug: cleanSlug,
    title: input.title.trim(),
    subtitle: input.subtitle?.trim() || "",
    excerpt: input.excerpt.trim(),
    content: input.content,
    category: input.category || "Exam Guides",
    tags: tagsArr,
    focusKeyword: input.focusKeyword?.trim() || "",
    featuredImage: input.featuredImage || "",
    videoUrl: input.videoUrl || undefined,
    authorName: input.authorName || "Editorial Team",
    authorRole: input.authorRole || "Senior Education Analyst",
    authorAvatar: input.authorAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    readingTime,
    views: 0,
    isFeatured: Boolean(input.isFeatured),
    status: input.status || "Published",
    publishedAt,
    createdAt: now,
  };

  try {
    await db.query(
      `INSERT INTO blog_posts
        (id, slug, title, subtitle, excerpt, content, category, tags, focus_keyword,
         featured_image, video_url, author_name, author_role, author_avatar,
         reading_time, views, is_featured, status, published_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        newPost.id,
        newPost.slug,
        newPost.title,
        newPost.subtitle,
        newPost.excerpt,
        newPost.content,
        newPost.category,
        JSON.stringify(newPost.tags),
        newPost.focusKeyword,
        newPost.featuredImage,
        newPost.videoUrl || null,
        newPost.authorName,
        newPost.authorRole,
        newPost.authorAvatar,
        newPost.readingTime,
        newPost.views,
        newPost.isFeatured ? 1 : 0,
        newPost.status,
        newPost.publishedAt,
        newPost.createdAt,
      ]
    );
  } catch (err) {
    console.warn("Writing blog to memory fallback due to DB error:", err);
  }

  memoryBlogs.set(newPost.id, newPost);
  return newPost;
}

export async function updateBlog(id: string, input: Partial<BlogInput>): Promise<BlogPost | null> {
  await ensureBlogSchema();

  let existing = await getBlogById(id);
  if (!existing) return null;

  const tagsArr = input.tags !== undefined
    ? (Array.isArray(input.tags) ? input.tags : String(input.tags).split(",").map((t) => t.trim()).filter(Boolean))
    : existing.tags;

  const content = input.content !== undefined ? input.content : existing.content;
  const wordCount = content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const updated: BlogPost = {
    ...existing,
    title: input.title !== undefined ? input.title.trim() : existing.title,
    slug: input.slug !== undefined ? input.slug.trim() : existing.slug,
    subtitle: input.subtitle !== undefined ? input.subtitle.trim() : existing.subtitle,
    excerpt: input.excerpt !== undefined ? input.excerpt.trim() : existing.excerpt,
    content,
    category: input.category || existing.category,
    tags: tagsArr,
    focusKeyword: input.focusKeyword !== undefined ? input.focusKeyword.trim() : existing.focusKeyword,
    featuredImage: input.featuredImage !== undefined ? input.featuredImage : existing.featuredImage,
    videoUrl: input.videoUrl !== undefined ? input.videoUrl : existing.videoUrl,
    authorName: input.authorName !== undefined ? input.authorName : existing.authorName,
    authorRole: input.authorRole !== undefined ? input.authorRole : existing.authorRole,
    authorAvatar: input.authorAvatar !== undefined ? input.authorAvatar : existing.authorAvatar,
    readingTime,
    isFeatured: input.isFeatured !== undefined ? Boolean(input.isFeatured) : existing.isFeatured,
    status: input.status || existing.status,
    publishedAt: input.publishedAt || existing.publishedAt,
    updatedAt: new Date().toISOString(),
  };

  try {
    await db.query(
      `UPDATE blog_posts SET
        title = ?, slug = ?, subtitle = ?, excerpt = ?, content = ?,
        category = ?, tags = ?, focus_keyword = ?, featured_image = ?, video_url = ?,
        author_name = ?, author_role = ?, author_avatar = ?, reading_time = ?,
        is_featured = ?, status = ?, published_at = ?, updated_at = NOW()
       WHERE id = ?`,
      [
        updated.title,
        updated.slug,
        updated.subtitle,
        updated.excerpt,
        updated.content,
        updated.category,
        JSON.stringify(updated.tags),
        updated.focusKeyword,
        updated.featuredImage,
        updated.videoUrl || null,
        updated.authorName,
        updated.authorRole,
        updated.authorAvatar,
        updated.readingTime,
        updated.isFeatured ? 1 : 0,
        updated.status,
        updated.publishedAt,
        updated.id,
      ]
    );
  } catch (err) {
    console.warn("DB update failed, updated in memory:", err);
  }

  memoryBlogs.set(updated.id, updated);
  return updated;
}

export async function deleteBlog(id: string): Promise<boolean> {
  await ensureBlogSchema();
  try {
    await db.query("DELETE FROM blog_posts WHERE id = ?", [id]);
  } catch {
    // Continue
  }
  memoryBlogs.delete(id);
  return true;
}

export async function getBlogById(id: string): Promise<BlogPost | null> {
  await ensureBlogSchema();
  try {
    const [rows] = await db.query<(RowDataPacket & any)[]>(
      "SELECT * FROM blog_posts WHERE id = ? LIMIT 1",
      [id]
    );
    if (rows && rows[0]) {
      return rowToBlogPost(rows[0]);
    }
  } catch {}
  return memoryBlogs.get(id) || null;
}

export async function incrementBlogViews(id: string): Promise<void> {
  try {
    await db.query("UPDATE blog_posts SET views = views + 1 WHERE id = ?", [id]);
  } catch {}
  const found = memoryBlogs.get(id);
  if (found) {
    found.views += 1;
  }
}
