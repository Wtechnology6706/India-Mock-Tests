import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { db } from "./db";
import type {
  JobCategory,
  JobStatus,
  ApplicationFee,
  JobUpdate,
  JobUpdateInput,
  JobTemplate,
} from "./job-types";

export * from "./job-types";

// Initial realistic seed jobs covering high-intent search queries
export const defaultJobUpdates: JobUpdate[] = [
  {
    id: "job-1",
    slug: "bpsc-tre-4-teacher-recruitment-2026",
    title: "BPSC TRE 4.0 Teacher Recruitment 2026 Online Application Form",
    shortTitle: "BPSC TRE 4.0 (Primary, Middle, TGT, PGT)",
    organization: "Bihar Public Service Commission (BPSC)",
    postName: "School Teacher (Classes 1-5, 6-8, 9-10 & 11-12)",
    category: "Teaching",
    status: "Apply Online",
    badgeText: "🔥 87,000+ Posts",
    startDate: "15 Nov 2026",
    lastDate: "10 Dec 2026",
    lastDateFee: "12 Dec 2026",
    examDate: "January 2027",
    admitCardDate: "10 Days before Exam",
    eligibilitySummary: "Graduation + B.Ed / D.El.Ed with CTET / Bihar STET Paper 1 or 2 as per relevant teaching cadre.",
    totalVacancies: "87,774 Posts",
    ageLimit: "18-37 Years (Male), 18-40 Years (Female / BC / EBC)",
    applicationFee: {
      general: "₹750",
      scStPwD: "₹200",
      female: "₹200 (Bihar Resident)",
      paymentMode: "Online via Debit/Credit Card, Net Banking or UPI",
    },
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&auto=format&fit=crop&q=80",
    applyOnlineUrl: "https://onlinebpsc.bihar.gov.in",
    notificationPdfUrl: "https://bpsc.bih.nic.in",
    officialWebsiteUrl: "https://bpsc.bih.nic.in",
    mockTestUrl: "/exams/bpsc-tre-4",
    fullDetails: `
<div class="job-notification-content">
  <h3>BPSC TRE 4.0 Teacher Vacancy 2026: Official Details</h3>
  <p>The Bihar Public Service Commission (BPSC) has announced the commencement of the online application process for the 4th Phase of the Teacher Recruitment Examination (TRE 4.0). Over 87,000 vacancies will be filled across Government Schools in Bihar.</p>

  <h4>Key Highlights & Important Dates</h4>
  <ul>
    <li><strong>Notification Release:</strong> November 2026</li>
    <li><strong>Application Start Date:</strong> 15 November 2026</li>
    <li><strong>Last Date for Form Submission:</strong> 10 December 2026</li>
    <li><strong>Exam Dates:</strong> January 2027</li>
  </ul>

  <h4>Cadre-Wise Eligibility Breakdown</h4>
  <ul>
    <li><strong>Primary Teacher (Class 1–5):</strong> 10+2 with 50% + 2-Year D.El.Ed + CTET Paper 1 / BTET Paper 1.</li>
    <li><strong>Middle School (Class 6–8):</strong> Graduation + B.Ed or D.El.Ed + CTET Paper 2 / BTET Paper 2.</li>
    <li><strong>Secondary Teacher (Class 9–10):</strong> Graduation in subject + B.Ed + Bihar STET Paper 1.</li>
    <li><strong>Higher Secondary (Class 11–12):</strong> Master's Degree + B.Ed + Bihar STET Paper 2.</li>
  </ul>
</div>
`,
    isFeatured: true,
    published: true,
    views: 12450,
    createdAt: "2026-11-01T08:00:00Z",
  },
  {
    id: "job-2",
    slug: "bihar-stet-2026-online-form",
    title: "Bihar STET 2026 Notification, Eligibility & Online Application Form",
    shortTitle: "Bihar STET 2026 (Paper 1 & Paper 2)",
    organization: "Bihar School Examination Board (BSEB)",
    postName: "Secondary & Senior Secondary Eligibility Test",
    category: "Teaching",
    status: "Upcoming",
    badgeText: "High Demand",
    startDate: "01 Dec 2026",
    lastDate: "24 Dec 2026",
    lastDateFee: "26 Dec 2026",
    examDate: "February 2027",
    admitCardDate: "January 2027",
    eligibilitySummary: "Paper 1: Bachelor's Degree in relevant subject with 50% + B.Ed. Paper 2: Master's Degree with 50% + B.Ed.",
    totalVacancies: "State Eligibility Certification",
    ageLimit: "21-37 Years (Male), 21-40 Years (Female / BC / EBC)",
    applicationFee: {
      general: "Single: ₹960 | Both: ₹1440",
      scStPwD: "Single: ₹760 | Both: ₹1140",
      female: "As per category rules",
      paymentMode: "Online via BSEB Gateway",
    },
    imageUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&auto=format&fit=crop&q=80",
    applyOnlineUrl: "https://secondary.biharboardonline.com",
    notificationPdfUrl: "https://secondary.biharboardonline.com",
    officialWebsiteUrl: "https://secondary.biharboardonline.com",
    mockTestUrl: "/exams/bihar-stet",
    fullDetails: `
<div class="job-notification-content">
  <h3>BSEB Bihar STET 2026 Examination Notification</h3>
  <p>The Bihar School Examination Board (BSEB) conducts STET annually for aspirants aspiring to qualify for High School (Classes 9–10) and Intermediate School (Classes 11–12) teaching posts.</p>
</div>
`,
    isFeatured: true,
    published: true,
    views: 9820,
    createdAt: "2026-11-02T09:30:00Z",
  },
  {
    id: "job-3",
    slug: "cbse-ctet-july-2026-online-application",
    title: "CBSE CTET 2026 July Exam Notification: Apply Online, Dates & Eligibility",
    shortTitle: "CTET 2026 (Paper 1 & Paper 2)",
    organization: "Central Board of Secondary Education (CBSE)",
    postName: "Central Teacher Eligibility Test (Primary & Elementary)",
    category: "Teaching",
    status: "Closing Soon",
    badgeText: "Last 5 Days",
    startDate: "20 Oct 2026",
    lastDate: "15 Nov 2026",
    lastDateFee: "16 Nov 2026",
    examDate: "December 2026",
    admitCardDate: "First Week of Dec 2026",
    eligibilitySummary: "Paper 1: 12th Pass with 50% + D.El.Ed. Paper 2: Graduation with 50% + B.Ed or D.El.Ed.",
    totalVacancies: "National Eligibility Certificate (Lifetime Validity)",
    ageLimit: "Minimum 18 Years (No Upper Age Limit)",
    applicationFee: {
      general: "Single: ₹1000 | Both: ₹1200",
      scStPwD: "Single: ₹500 | Both: ₹600",
      female: "As per caste category",
      paymentMode: "Online via Debit/Credit Card / Net Banking",
    },
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&auto=format&fit=crop&q=80",
    applyOnlineUrl: "https://ctet.nic.in",
    notificationPdfUrl: "https://ctet.nic.in",
    officialWebsiteUrl: "https://ctet.nic.in",
    mockTestUrl: "/exams/ctet",
    fullDetails: `
<div class="job-notification-content">
  <h3>CBSE CTET July 2026 Notification</h3>
  <p>The Central Teacher Eligibility Test (CTET) is conducted by the CBSE to determine the eligibility of candidates for appointment as teachers in Central Government schools.</p>
</div>
`,
    isFeatured: true,
    published: true,
    views: 11200,
    createdAt: "2026-10-20T10:00:00Z",
  },
  {
    id: "job-4",
    slug: "bihar-police-daroga-sub-inspector-2026",
    title: "Bihar Police SI (Daroga) & Sergeant Recruitment 2026: Apply for 1,829 Posts",
    shortTitle: "Bihar Police SI (Daroga) 2026",
    organization: "Bihar Police Sub-ordinate Services Commission (BPSSC)",
    postName: "Sub Inspector (Police Daroga)",
    category: "Police & Defense",
    status: "Upcoming",
    badgeText: "1,829 Vacancies",
    startDate: "25 Nov 2026",
    lastDate: "28 Dec 2026",
    lastDateFee: "28 Dec 2026",
    examDate: "March 2027",
    admitCardDate: "February 2027",
    eligibilitySummary: "Graduation Degree in any stream from a recognized university. Physical Fitness (PST/PET) as per BPSSC norms.",
    totalVacancies: "1,829 Posts",
    ageLimit: "20-37 Yrs (General Male), 20-40 Yrs (BC/EBC/UR Female), 20-42 Yrs (SC/ST)",
    applicationFee: {
      general: "₹700",
      scStPwD: "₹400",
      female: "₹400",
      paymentMode: "Online Net Banking / Debit Card",
    },
    imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=200&auto=format&fit=crop&q=80",
    applyOnlineUrl: "https://bpssc.bih.nic.in",
    notificationPdfUrl: "https://bpssc.bih.nic.in",
    officialWebsiteUrl: "https://bpssc.bih.nic.in",
    mockTestUrl: "/exams",
    fullDetails: `
<div class="job-notification-content">
  <h3>Bihar Police Sub Inspector Recruitment Details</h3>
  <p>BPSSC is releasing the notification for recruitment of Sub-Inspectors in the Bihar Police Department. Prelims examination will consist of 100 questions of General Knowledge & Current Affairs.</p>
</div>
`,
    isFeatured: false,
    published: true,
    views: 6400,
    createdAt: "2026-11-01T12:00:00Z",
  },
];

// In-memory fallback
const globalForJobs = globalThis as unknown as { jobUpdates?: Map<string, JobUpdate> };
const memoryJobs = globalForJobs.jobUpdates ?? new Map<string, JobUpdate>();
if (!globalForJobs.jobUpdates) {
  defaultJobUpdates.forEach((j) => memoryJobs.set(j.id, j));
  globalForJobs.jobUpdates = memoryJobs;
}

export async function ensureJobUpdatesSchema(): Promise<void> {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS job_updates (
        id VARCHAR(64) PRIMARY KEY,
        slug VARCHAR(191) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        short_title VARCHAR(255),
        organization VARCHAR(128) NOT NULL,
        post_name VARCHAR(128) NOT NULL,
        category VARCHAR(64) NOT NULL DEFAULT 'Teaching',
        status VARCHAR(64) NOT NULL DEFAULT 'Apply Online',
        badge_text VARCHAR(64),
        start_date VARCHAR(64),
        last_date VARCHAR(64),
        last_date_fee VARCHAR(64),
        exam_date VARCHAR(64),
        admit_card_date VARCHAR(64),
        eligibility_summary TEXT,
        total_vacancies VARCHAR(64),
        age_limit VARCHAR(128),
        application_fee TEXT,
        image_url TEXT,
        apply_online_url TEXT,
        notification_pdf_url TEXT,
        official_website_url TEXT,
        mock_test_url TEXT,
        full_details LONGTEXT,
        is_featured TINYINT(1) NOT NULL DEFAULT 0,
        published TINYINT(1) NOT NULL DEFAULT 1,
        views INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug),
        INDEX idx_category (category),
        INDEX idx_status (status),
        INDEX idx_published (published)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Upsert default seed jobs
    for (const j of defaultJobUpdates) {
      await db.query(
        `INSERT INTO job_updates
          (id, slug, title, short_title, organization, post_name, category, status, badge_text,
           start_date, last_date, last_date_fee, exam_date, admit_card_date, eligibility_summary,
           total_vacancies, age_limit, application_fee, image_url, apply_online_url,
           notification_pdf_url, official_website_url, mock_test_url, full_details,
           is_featured, published, views, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           short_title = VALUES(short_title),
           organization = VALUES(organization),
           post_name = VALUES(post_name),
           category = VALUES(category),
           status = VALUES(status),
           badge_text = VALUES(badge_text),
           start_date = VALUES(start_date),
           last_date = VALUES(last_date),
           eligibility_summary = VALUES(eligibility_summary),
           total_vacancies = VALUES(total_vacancies)`,
        [
          j.id,
          j.slug,
          j.title,
          j.shortTitle,
          j.organization,
          j.postName,
          j.category,
          j.status,
          j.badgeText,
          j.startDate,
          j.lastDate,
          j.lastDateFee || null,
          j.examDate || null,
          j.admitCardDate || null,
          j.eligibilitySummary,
          j.totalVacancies,
          j.ageLimit,
          JSON.stringify(j.applicationFee),
          j.imageUrl,
          j.applyOnlineUrl || null,
          j.notificationPdfUrl || null,
          j.officialWebsiteUrl || null,
          j.mockTestUrl || null,
          j.fullDetails,
          j.isFeatured ? 1 : 0,
          j.published ? 1 : 0,
          j.views,
          j.createdAt,
        ]
      );
    }
  } catch (err) {
    console.warn("Job updates schema warning (using memory fallback):", err);
  }
}

function rowToJobUpdate(row: any): JobUpdate {
  let fee: ApplicationFee = { general: "₹0", scStPwD: "₹0", female: "₹0" };
  try {
    if (typeof row.application_fee === "string") {
      fee = JSON.parse(row.application_fee);
    } else if (row.application_fee && typeof row.application_fee === "object") {
      fee = row.application_fee;
    }
  } catch { }

  return {
    id: String(row.id),
    slug: row.slug,
    title: row.title,
    shortTitle: row.short_title || row.title,
    organization: row.organization,
    postName: row.post_name,
    category: row.category as JobCategory,
    status: row.status as JobStatus,
    badgeText: row.badge_text || "",
    startDate: row.start_date || "",
    lastDate: row.last_date || "",
    lastDateFee: row.last_date_fee || undefined,
    examDate: row.exam_date || undefined,
    admitCardDate: row.admit_card_date || undefined,
    eligibilitySummary: row.eligibility_summary || "",
    totalVacancies: row.total_vacancies || "See Notification",
    ageLimit: row.age_limit || "",
    applicationFee: fee,
    imageUrl: row.image_url || "",
    applyOnlineUrl: row.apply_online_url || undefined,
    notificationPdfUrl: row.notification_pdf_url || undefined,
    officialWebsiteUrl: row.official_website_url || undefined,
    mockTestUrl: row.mock_test_url || undefined,
    fullDetails: row.full_details || "",
    isFeatured: Boolean(row.is_featured),
    published: Boolean(row.published),
    views: Number(row.views || 0),
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
    updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : undefined,
  };
}

export async function getAllJobUpdates(): Promise<JobUpdate[]> {
  await ensureJobUpdatesSchema();
  try {
    const [rows] = await db.query<(RowDataPacket & any)[]>(
      "SELECT * FROM job_updates ORDER BY is_featured DESC, created_at DESC"
    );
    if (rows && rows.length > 0) {
      return rows.map(rowToJobUpdate);
    }
  } catch { }
  return Array.from(memoryJobs.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedJobUpdates(filter?: {
  category?: string;
  status?: string;
  query?: string;
}): Promise<JobUpdate[]> {
  await ensureJobUpdatesSchema();
  try {
    let sql = "SELECT * FROM job_updates WHERE published = 1";
    const params: any[] = [];

    if (filter?.category && filter.category !== "All") {
      sql += " AND category = ?";
      params.push(filter.category);
    }
    if (filter?.status && filter.status !== "All") {
      sql += " AND status = ?";
      params.push(filter.status);
    }
    if (filter?.query && filter.query.trim()) {
      sql += " AND (title LIKE ? OR post_name LIKE ? OR organization LIKE ? OR eligibility_summary LIKE ?)";
      const term = `%${filter.query.trim()}%`;
      params.push(term, term, term, term);
    }
    sql += " ORDER BY is_featured DESC, created_at DESC";

    const [rows] = await db.query<(RowDataPacket & any)[]>(sql, params);
    if (rows && rows.length > 0) {
      return rows.map(rowToJobUpdate);
    }
  } catch { }

  let list = Array.from(memoryJobs.values()).filter((j) => j.published);
  if (filter?.category && filter.category !== "All") {
    list = list.filter((j) => j.category === filter.category);
  }
  if (filter?.status && filter.status !== "All") {
    list = list.filter((j) => j.status === filter.status);
  }
  if (filter?.query && filter.query.trim()) {
    const q = filter.query.toLowerCase().trim();
    list = list.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.postName.toLowerCase().includes(q) ||
        j.organization.toLowerCase().includes(q) ||
        j.eligibilitySummary.toLowerCase().includes(q)
    );
  }
  return list.sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export async function getJobUpdateBySlug(slug: string): Promise<JobUpdate | null> {
  await ensureJobUpdatesSchema();
  try {
    const [rows] = await db.query<(RowDataPacket & any)[]>(
      "SELECT * FROM job_updates WHERE slug = ? LIMIT 1",
      [slug]
    );
    if (rows && rows[0]) {
      return rowToJobUpdate(rows[0]);
    }
  } catch { }
  return Array.from(memoryJobs.values()).find((j) => j.slug === slug) || null;
}

export async function getJobUpdateById(id: string): Promise<JobUpdate | null> {
  await ensureJobUpdatesSchema();
  try {
    const [rows] = await db.query<(RowDataPacket & any)[]>(
      "SELECT * FROM job_updates WHERE id = ? LIMIT 1",
      [id]
    );
    if (rows && rows[0]) {
      return rowToJobUpdate(rows[0]);
    }
  } catch { }
  return memoryJobs.get(id) || null;
}

export async function createJobUpdate(input: JobUpdateInput): Promise<JobUpdate> {
  await ensureJobUpdatesSchema();

  const id = `job-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const cleanSlug = (input.slug || input.title)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const now = new Date().toISOString();
  const fee: ApplicationFee = input.applicationFee || { general: "₹0", scStPwD: "₹0", female: "₹0" };

  const newJob: JobUpdate = {
    id,
    slug: cleanSlug,
    title: input.title.trim(),
    shortTitle: (input.shortTitle || input.title).trim(),
    organization: input.organization.trim(),
    postName: input.postName.trim(),
    category: input.category || "Teaching",
    status: input.status || "Apply Online",
    badgeText: input.badgeText?.trim() || "",
    startDate: input.startDate?.trim() || "",
    lastDate: input.lastDate?.trim() || "",
    lastDateFee: input.lastDateFee?.trim() || undefined,
    examDate: input.examDate?.trim() || undefined,
    admitCardDate: input.admitCardDate?.trim() || undefined,
    eligibilitySummary: input.eligibilitySummary.trim(),
    totalVacancies: input.totalVacancies.trim(),
    ageLimit: input.ageLimit?.trim() || "",
    applicationFee: fee,
    imageUrl: input.imageUrl?.trim() || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&auto=format&fit=crop&q=80",
    applyOnlineUrl: input.applyOnlineUrl?.trim() || undefined,
    notificationPdfUrl: input.notificationPdfUrl?.trim() || undefined,
    officialWebsiteUrl: input.officialWebsiteUrl?.trim() || undefined,
    mockTestUrl: input.mockTestUrl?.trim() || undefined,
    fullDetails: input.fullDetails || "",
    isFeatured: Boolean(input.isFeatured),
    published: input.published !== undefined ? Boolean(input.published) : true,
    views: 0,
    createdAt: now,
  };

  try {
    await db.query(
      `INSERT INTO job_updates
        (id, slug, title, short_title, organization, post_name, category, status, badge_text,
         start_date, last_date, last_date_fee, exam_date, admit_card_date, eligibility_summary,
         total_vacancies, age_limit, application_fee, image_url, apply_online_url,
         notification_pdf_url, official_website_url, mock_test_url, full_details,
         is_featured, published, views, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        newJob.id,
        newJob.slug,
        newJob.title,
        newJob.shortTitle,
        newJob.organization,
        newJob.postName,
        newJob.category,
        newJob.status,
        newJob.badgeText,
        newJob.startDate,
        newJob.lastDate,
        newJob.lastDateFee || null,
        newJob.examDate || null,
        newJob.admitCardDate || null,
        newJob.eligibilitySummary,
        newJob.totalVacancies,
        newJob.ageLimit,
        JSON.stringify(newJob.applicationFee),
        newJob.imageUrl,
        newJob.applyOnlineUrl || null,
        newJob.notificationPdfUrl || null,
        newJob.officialWebsiteUrl || null,
        newJob.mockTestUrl || null,
        newJob.fullDetails,
        newJob.isFeatured ? 1 : 0,
        newJob.published ? 1 : 0,
        newJob.views,
        newJob.createdAt,
      ]
    );
  } catch (err) {
    console.warn("DB insert job failed, storing in memory:", err);
  }

  memoryJobs.set(newJob.id, newJob);
  return newJob;
}

export async function updateJobUpdate(id: string, input: Partial<JobUpdateInput>): Promise<JobUpdate | null> {
  await ensureJobUpdatesSchema();

  const existing = await getJobUpdateById(id);
  if (!existing) return null;

  const updated: JobUpdate = {
    ...existing,
    title: input.title !== undefined ? input.title.trim() : existing.title,
    slug: input.slug !== undefined ? input.slug.trim() : existing.slug,
    shortTitle: input.shortTitle !== undefined ? input.shortTitle.trim() : existing.shortTitle,
    organization: input.organization !== undefined ? input.organization.trim() : existing.organization,
    postName: input.postName !== undefined ? input.postName.trim() : existing.postName,
    category: input.category || existing.category,
    status: input.status || existing.status,
    badgeText: input.badgeText !== undefined ? input.badgeText.trim() : existing.badgeText,
    startDate: input.startDate !== undefined ? input.startDate.trim() : existing.startDate,
    lastDate: input.lastDate !== undefined ? input.lastDate.trim() : existing.lastDate,
    lastDateFee: input.lastDateFee !== undefined ? input.lastDateFee.trim() : existing.lastDateFee,
    examDate: input.examDate !== undefined ? input.examDate.trim() : existing.examDate,
    admitCardDate: input.admitCardDate !== undefined ? input.admitCardDate.trim() : existing.admitCardDate,
    eligibilitySummary: input.eligibilitySummary !== undefined ? input.eligibilitySummary.trim() : existing.eligibilitySummary,
    totalVacancies: input.totalVacancies !== undefined ? input.totalVacancies.trim() : existing.totalVacancies,
    ageLimit: input.ageLimit !== undefined ? input.ageLimit.trim() : existing.ageLimit,
    applicationFee: input.applicationFee !== undefined ? input.applicationFee : existing.applicationFee,
    imageUrl: input.imageUrl !== undefined ? input.imageUrl.trim() : existing.imageUrl,
    applyOnlineUrl: input.applyOnlineUrl !== undefined ? input.applyOnlineUrl.trim() : existing.applyOnlineUrl,
    notificationPdfUrl: input.notificationPdfUrl !== undefined ? input.notificationPdfUrl.trim() : existing.notificationPdfUrl,
    officialWebsiteUrl: input.officialWebsiteUrl !== undefined ? input.officialWebsiteUrl.trim() : existing.officialWebsiteUrl,
    mockTestUrl: input.mockTestUrl !== undefined ? input.mockTestUrl.trim() : existing.mockTestUrl,
    fullDetails: input.fullDetails !== undefined ? input.fullDetails : existing.fullDetails,
    isFeatured: input.isFeatured !== undefined ? Boolean(input.isFeatured) : existing.isFeatured,
    published: input.published !== undefined ? Boolean(input.published) : existing.published,
    updatedAt: new Date().toISOString(),
  };

  try {
    await db.query(
      `UPDATE job_updates SET
        title = ?, slug = ?, short_title = ?, organization = ?, post_name = ?,
        category = ?, status = ?, badge_text = ?, start_date = ?, last_date = ?,
        last_date_fee = ?, exam_date = ?, admit_card_date = ?, eligibility_summary = ?,
        total_vacancies = ?, age_limit = ?, application_fee = ?, image_url = ?,
        apply_online_url = ?, notification_pdf_url = ?, official_website_url = ?,
        mock_test_url = ?, full_details = ?, is_featured = ?, published = ?, updated_at = NOW()
       WHERE id = ?`,
      [
        updated.title,
        updated.slug,
        updated.shortTitle,
        updated.organization,
        updated.postName,
        updated.category,
        updated.status,
        updated.badgeText,
        updated.startDate,
        updated.lastDate,
        updated.lastDateFee || null,
        updated.examDate || null,
        updated.admitCardDate || null,
        updated.eligibilitySummary,
        updated.totalVacancies,
        updated.ageLimit,
        JSON.stringify(updated.applicationFee),
        updated.imageUrl,
        updated.applyOnlineUrl || null,
        updated.notificationPdfUrl || null,
        updated.officialWebsiteUrl || null,
        updated.mockTestUrl || null,
        updated.fullDetails,
        updated.isFeatured ? 1 : 0,
        updated.published ? 1 : 0,
        updated.id,
      ]
    );
  } catch (err) {
    console.warn("DB update job failed, updating in memory:", err);
  }

  memoryJobs.set(updated.id, updated);
  return updated;
}

export async function deleteJobUpdate(id: string): Promise<boolean> {
  await ensureJobUpdatesSchema();
  try {
    await db.query("DELETE FROM job_updates WHERE id = ?", [id]);
  } catch { }
  memoryJobs.delete(id);
  return true;
}

export async function incrementJobViews(id: string): Promise<void> {
  try {
    await db.query("UPDATE job_updates SET views = views + 1 WHERE id = ?", [id]);
  } catch { }
  const found = memoryJobs.get(id);
  if (found) found.views += 1;
}
