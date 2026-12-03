/* Generates the district's public PDF forms and documents into /public/documents. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const outDir = join(root, "public/documents");
mkdirSync(outDir, { recursive: true });

function esc(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

type Doc = { file: string; title: string; subtitle: string; lines: string[] };

function makePdf(doc: Doc): Buffer {
  const footer =
    "Cedar Grove Area School District  ·  401 Orchard Street, Cedar Grove, PA 18845  ·  (570) 555-0100  ·  www.cgasd.org";
  const content: string[] = [];
  content.push(`BT /F1 17 Tf 50 745 Td (${esc(doc.title)}) Tj ET`);
  content.push(`BT /F2 10.5 Tf 50 726 Td (${esc(doc.subtitle)}) Tj ET`);
  content.push("0.105 0.188 0.329 RG 2 w 50 716 m 562 716 l S");
  let y = 694;
  for (const line of doc.lines) {
    if (y < 90) break;
    if (line === "") {
      y -= 7;
      continue;
    }
    if (line.startsWith("## ")) {
      y -= 6;
      content.push(`BT /F1 12 Tf 50 ${y} Td (${esc(line.slice(3))}) Tj ET`);
      y -= 18;
    } else if (line.startsWith("- ")) {
      content.push(`BT /F2 10.5 Tf 62 ${y} Td (- ${esc(line.slice(2))}) Tj ET`);
      y -= 15;
    } else {
      content.push(`BT /F2 10.5 Tf 50 ${y} Td (${esc(line)}) Tj ET`);
      y -= 15;
    }
  }
  content.push(`BT /F2 8 Tf 50 62 Td (${esc(footer)}) Tj ET`);
  const stream = content.join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefStart = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) pdf += `${off.toString().padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return Buffer.from(pdf, "binary");
}

const docs: Doc[] = [
  {
    file: "district-calendar-2026-27.pdf",
    title: "2026-27 District Calendar (One-Page Summary)",
    subtitle: "Adopted by the Board of School Directors, March 9, 2026",
    lines: [
      "## First Semester",
      "- August 25 (Tue) — First Day of School, Grades K-12",
      "- September 7 (Mon) — Labor Day, No School",
      "- October 12 (Mon) — Act 80 Day, Two-Hour Early Dismissal",
      "- November 26-30 (Thu-Mon) — Thanksgiving Recess, No School",
      "- December 11 (Fri) — Teacher In-Service, Two-Hour Early Dismissal",
      "- December 23 - January 1 — Winter Recess, No School",
      "## Second Semester",
      "- January 4 (Mon) — School Resumes",
      "- January 18 (Mon) — Martin Luther King Jr. Day, No School",
      "- February 12-15 (Fri-Mon) — Mid-Winter Recess, No School",
      "- March 29 - April 2 (Mon-Fri) — Spring Recess, No School",
      "- May 25 (Mon) — CGAHS Class of 2027 Commencement, Eagle Stadium, 6:00 PM",
      "- May 29 (Fri) — Last Day of School, Early Dismissal All Buildings",
      "- June 1-3 — Act 80 Days / Staff Reporting",
      "Snow make-up days will be taken, in order, from June 1, June 2, and June 3.",
    ],
  },
  {
    file: "student-handbook-2026-27.pdf",
    title: "Student & Family Handbook 2026-27",
    subtitle: "Excerpt: Table of Contents and Key Policies",
    lines: [
      "## Section 1 — Welcome",
      "- A Message from the Superintendent and Building Principals",
      "- District Mission, Vision, and Shared Values",
      "## Section 2 — Academics",
      "- Grading Scale, Honor Roll, and Academic Recognition",
      "- Keystone Exam and PSSA Testing Windows",
      "- Advanced Placement and Dual-Enrollment Partnerships",
      "## Section 3 — Attendance",
      "- Compulsory Attendance Law and Documentation of Absences",
      "- Educational Family Trip Request Procedure",
      "## Section 4 — Student Services",
      "- Health Office, Medication Policy, and Immunization Requirements",
      "- Student Assistance Program (SAP) Referrals",
      "## Section 5 — Conduct",
      "- Code of Conduct and Progressive Discipline",
      "- Acceptable Internet and Device Use (Policy 815)",
      "- Bus Conduct and Transportation Safety Rules",
      "The complete handbook is distributed at registration and posted in each building office.",
    ],
  },
  {
    file: "free-reduced-meals-application.pdf",
    title: "Household Application for Free & Reduced-Price Meals",
    subtitle: "School Year 2026-27  ·  Food & Nutrition Services",
    lines: [
      "All families are encouraged to apply at any time during the school year.",
      "Household circumstances (income changes, new household members) may qualify",
      "your students at any point. One application covers all students in a household.",
      "",
      "## What to Complete",
      "- Part A: List all students in the household and their building",
      "- Part B: Report all household income by frequency (weekly / bi-weekly / monthly)",
      "- Part C: Last four digits of the household SNAP or TANF number, if applicable",
      "- Part D: Signature of an adult household member and last four SSN (optional)",
      "## Where to Return",
      "- Any building office, attention: Food & Nutrition Services, or",
      "- Mail to 401 Orchard Street, Cedar Grove, PA 18845",
      "Applications are processed within ten operating days. Families will receive a",
      "notification letter by U.S. Mail. Questions: (570) 555-0114 or meals@cgasd.org.",
    ],
  },
  {
    file: "board-agenda-december-2026.pdf",
    title: "Board of School Directors — Regular Meeting Agenda",
    subtitle: "Monday, December 14, 2026  ·  7:00 PM  ·  District Board Room",
    lines: [
      "1. Call to Order and Roll Call",
      "2. Pledge of Allegiance",
      "3. Approval of Minutes: November 9, 2026 (Regular) and November 16, 2026 (Work Session)",
      "4. Treasurer's Report and Payment of Bills",
      "5. Superintendent's Report",
      "   5a. Enrollment and Personnel Update",
      "   5b. FIRST Tech Challenge State Championship Travel Approval",
      "6. Committee Reports: Facilities, Finance, Policy, and Activities",
      "7. Action Items",
      "   7a. Approval of 2027-28 Academic Calendar (First Reading November)",
      "   7b. Bus Route Consolidation, Routes 14 and 27 (Effective January 5)",
      "   7c. Acceptance of Bradford County Community Foundation Grant, $18,400",
      "8. Public Comment (Three-Minute Limit Per Speaker)",
      "9. Executive Session (Personnel / Legal, as Needed)",
      "10. Adjournment",
    ],
  },
  {
    file: "annual-report-2025-26.pdf",
    title: "Annual Report to the Community 2025-26",
    subtitle: "Highlights, Finance Summary, and Academic Results",
    lines: [
      "## Enrollment & Staffing",
      "- 2,941 students enrolled across four buildings (October 2025 headcount)",
      "- 216 professional staff; average classroom experience 14.1 years",
      "## Academic Results",
      "- Class of 2026 graduation rate: 94.7%",
      "- 61 graduates earned industry certifications through CTE programs",
      "- 148 students earned college credit via AP or dual enrollment (2,910 credits)",
      "## Finance",
      "- General fund expenditures: $48.6 million",
      "- Local 54% / State 42% / Federal 4%",
      "- Millage rate: 12.84 mills, no tax increase for the fourth consecutive year",
      "## Facilities & Transportation",
      "- Stadium turf replacement and HS roof restoration completed under budget",
      "- 48 daily routes; 312,000 miles traveled; on-time rate 97.2%",
      "The full report with audit statements is available in the District Office and at the",
      "Cedar Grove Borough Library.",
    ],
  },
  {
    file: "transportation-stop-request.pdf",
    title: "Alternate Transportation Stop Request Form",
    subtitle: "Transportation Department  ·  Form T-4 (Rev. 8/2026)",
    lines: [
      "Use this form to request a permanent change to your student's assigned stop or to",
      "arrange consistent care-provider transportation. Requests are honored only when the",
      "alternate stop lies on an existing route and capacity allows.",
      "",
      "## Complete for Each Student",
      "- Student name and grade; assigned building",
      "- Current assigned stop and route number",
      "- Requested alternate stop, route, and effective date",
      "- Reason for request (childcare, custody arrangement, relocation)",
      "- Signature of parent or legal guardian",
      "Submit at least ten operating days in advance to the Transportation Office at",
      "412 Depot Road, or by email to buses@cgasd.org. Denials may be appealed in writing",
      "to the Superintendent within fifteen days. Questions: (570) 555-0118.",
    ],
  },
  {
    file: "acceptable-use-policy.pdf",
    title: "Policy 815 — Acceptable Use of Technology Resources",
    subtitle: "Summary for Students and Families  ·  Adopted August 2026",
    lines: [
      "## Purpose",
      "The district provides networks, devices, and accounts to support instruction.",
      "Access is a privilege conditioned on responsible use.",
      "## Student Responsibilities",
      "- Use district accounts and devices for school-related purposes only",
      "- Keep credentials private; report lost devices within one school day",
      "- Respect copyright and cite digital sources",
      "- Report suspicious messages, bullying, or unsafe content to a trusted adult",
      "## Prohibited Uses",
      "- Attempting to bypass content filtering or access another user's files",
      "- Recording individuals without consent, including on buses and in classrooms",
      "- Installing software, extensions, or VPNs on district devices",
      "## Consequences and Appeals",
      "Violations follow the progressive discipline ladder in the Student Handbook.",
      "Families may appeal building-level decisions to the Superintendent in writing.",
    ],
  },
  {
    file: "volunteer-clearance-packet.pdf",
    title: "Volunteer Clearance Packet",
    subtitle: "Required for Chaperones, Coaches' Helpers, and Event Volunteers",
    lines: [
      "Thank you for volunteering with Cedar Grove students. Pennsylvania law requires the",
      "following clearances on file before any unsupervised contact with students.",
      "",
      "## Required Clearances",
      "- PA State Police Criminal Record Check (Act 34) — free for volunteers",
      "- PA Child Abuse History Clearance (Act 151) — free for volunteers",
      "- FBI Fingerprint Check (Act 114) — only if you have lived outside PA in the past 10 years",
      "## District Forms",
      "- Volunteer Application and Disclosure Statement (Form HR-9)",
      "- Tuberculosis screening attestation",
      "## Submission",
      "Bring originals to the District Office, Monday-Friday, 7:30 AM - 4:30 PM.",
      "Clearances remain valid for five years from the date of issue. Questions:",
      "(570) 555-0110 or volunteer@cgasd.org.",
    ],
  },
];

for (const doc of docs) {
  writeFileSync(join(outDir, doc.file), makePdf(doc));
  console.log(`wrote ${doc.file}`);
}
console.log(`${docs.length} documents generated in public/documents`);
