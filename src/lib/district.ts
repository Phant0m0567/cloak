import { IMAGES } from "./images";

/* ------------------------------------------------------------------ */
/* District identity                                                   */
/* ------------------------------------------------------------------ */

export const DISTRICT = {
  name: "Cedar Grove Area School District",
  shortName: "CGASD",
  motto: "Rooted in Community. Growing Toward Tomorrow.",
  established: 1956,
  address: "401 Orchard Street",
  city: "Cedar Grove",
  state: "PA",
  zip: "18845",
  phone: "(570) 555-0100",
  fax: "(570) 555-0101",
  email: "info@cgasd.org",
  hours: "Monday-Friday, 7:30 AM - 4:30 PM",
  mascot: "Eagles",
  colors: ["Navy Blue", "Gold"],
  classification: "PIAA District 4, Class AAAA",
  county: "Bradford County",
  websiteTagline: "A rural public school district serving the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships",
};

export const FAST_FACTS = [
  { label: "Students Enrolled", value: "2,964", note: "2026-27 October headcount" },
  { label: "Schools", value: "4", note: "Two elementary, one middle, one high" },
  { label: "Classrooms Teachers", value: "218", note: "Average of 14.6 years experience" },
  { label: "Graduation Rate", value: "94.7%", note: "Class of 2026" },
  { label: "Bus Routes", value: "48", note: "142 square miles served daily" },
  { label: "Square Miles", value: "142", note: "Largest district by area in the county" },
];

export const LEADERSHIP = [
  {
    name: "Dr. Alan Whitfield",
    title: "Superintendent of Schools",
    bio: "Dr. Whitfield joined Cedar Grove in 2008 as principal of Cedar Grove Area High School and was appointed superintendent in 2020. A graduate of Bucknell University, he holds a doctorate in educational leadership from Penn State. He and his wife, a retired district reading specialist, live in Chestnut Township.",
    photo: IMAGES.superintendent,
  },
  {
    name: "Dr. Marlene Kowalski",
    title: "Assistant Superintendent",
    bio: "Dr. Kowalski oversees curriculum, instruction, and assessment across all four schools. She previously served as director of elementary education in the district and began her career as a third-grade teacher in Scranton.",
    photo: null,
  },
  {
    name: "Robert Hollis",
    title: "Business Manager & Board Secretary",
    bio: "Mr. Hollis manages the district's $54.3 million general fund budget, transportation, food service, and facilities operations. He has served Cedar Grove since 2011.",
    photo: null,
  },
  {
    name: "Gregory Marsh",
    title: "Principal, Cedar Grove Area High School",
    bio: "A Cedar Grove graduate himself (Class of 1998), Mr. Marsh returned to lead the high school in 2019 after administrative roles in two neighboring districts.",
    photo: IMAGES.hsPrincipal,
  },
];

/* ------------------------------------------------------------------ */
/* Schools                                                             */
/* ------------------------------------------------------------------ */

export type School = {
  slug: string;
  name: string;
  shortName: string;
  site: string;
  grades: string;
  level: "Elementary" | "Middle" | "High";
  principal: string;
  principalTitle: string;
  assistant?: string;
  address: string;
  phone: string;
  fax: string;
  hours: string;
  bellSchedule: { label: string; time: string }[];
  enrollment: number;
  built: string;
  image: string;
  blurb: string;
  description: string[];
  highlights: string[];
  programs: { name: string; desc: string }[];
  colors: string;
  mascotNote: string;
};

export const SCHOOLS: School[] = [
  {
    slug: "willow-lane-elementary",
    site: "https://wles.aurelium-on.top",
    name: "Willow Lane Elementary School",
    shortName: "Willow Lane",
    grades: "K-5",
    level: "Elementary",
    principal: "Denise Caldwell",
    principalTitle: "Principal",
    assistant: "Colin Murphy, Assistant Principal",
    address: "742 Willow Lane Road, Cedar Grove, PA 18845",
    phone: "(570) 555-0153",
    fax: "(570) 555-0154",
    hours: "8:50 AM - 3:35 PM",
    bellSchedule: [
      { label: "Doors Open / Breakfast", time: "8:35 AM" },
      { label: "Morning Announcements", time: "8:50 AM" },
      { label: "Instructional Day Begins", time: "8:55 AM" },
      { label: "Lunch & Recess Blocks", time: "11:15 AM - 1:00 PM" },
      { label: "Dismissal (Walkers & Bus)", time: "3:35 PM" },
      { label: "Staff Dismissal", time: "3:55 PM" },
    ],
    enrollment: 612,
    built: "1998 (additions 2007, 2019)",
    image: IMAGES.willowBuilding,
    blurb: "A neighborhood school serving the western side of the Borough, home of the Willow Lane Foxes.",
    description: [
      "Willow Lane Elementary opened its doors in 1998 to relieve crowding at Fox Meadow and today serves approximately 612 students in kindergarten through fifth grade. The school's 62,000-square-foot footprint includes a full-size gymnasium, a 12,000-volume library, and a nature trail maintained in partnership with the Cedar Grove Conservation Society.",
      "Willow Lane teachers use the district's adopted literacy curriculum alongside daily intervention blocks, ensuring every student receives targeted support in reading and mathematics. The school hosts the district's Autism Support classroom program and operates an on-site pre-K counts classroom in partnership with the Cedar Grove Early Learning Center.",
      "Home of the Willow Lane Foxes, the school's annual One School, One Book program, Autumn Trail Fest, and fifth-grade Wax Museum are among the community's most cherished traditions.",
    ],
    highlights: [
      "Full-day kindergarten with a play-based focus",
      "One School, One Book family literacy program (10 years running)",
      "On-site pre-K Counts classroom",
      "Autism Support and Learning Support programs",
      "Outdoor nature trail & pollinator garden",
      "Active PTO with 214 family members",
    ],
    programs: [
      { name: "Reading Wonders Curriculum", desc: "Core literacy instruction with daily 30-minute intervention blocks in grades K-5." },
      { name: "Everyday Mathematics", desc: "Hands-on, discussion-based math instruction adopted districtwide in 2021." },
      { name: "Positive Behavior (PBIS)", desc: "Schoolwide 'PAWS' expectations: Practice safety, Act kindly, Work hard, Show respect." },
      { name: "Strings Program", desc: "Optional violin and cello instruction beginning in fourth grade." },
    ],
    colors: "#2f6b3a",
    mascotNote: "Foxes",
  },
  {
    slug: "fox-meadow-elementary",
    site: "https://fmes.aurelium-on.top",
    name: "Fox Meadow Elementary School",
    shortName: "Fox Meadow",
    grades: "K-5",
    level: "Elementary",
    principal: "Andrea Whitcomb",
    principalTitle: "Principal",
    assistant: "Lois Hendricks, Office Manager",
    address: "115 Fox Meadow Drive, Cedar Grove, PA 18845",
    phone: "(570) 555-0156",
    fax: "(570) 555-0157",
    hours: "8:35 AM - 3:20 PM",
    bellSchedule: [
      { label: "Doors Open / Breakfast", time: "8:20 AM" },
      { label: "Announcements & Flag Salute", time: "8:35 AM" },
      { label: "Instructional Day Begins", time: "8:40 AM" },
      { label: "Lunch & Recess Blocks", time: "11:00 AM - 12:45 PM" },
      { label: "Dismissal (Walkers & Bus)", time: "3:20 PM" },
      { label: "Staff Dismissal", time: "3:40 PM" },
    ],
    enrollment: 548,
    built: "1962 (renovated 2015)",
    image: IMAGES.foxBuilding,
    blurb: "The district's original elementary school, serving the eastern Borough and Chestnut Township since 1962.",
    description: [
      "Fox Meadow Elementary is the district's oldest school, first opened in 1962 and comprehensively renovated in 2015 with new geothermal heating, a secure entry, and a restored 400-seat cafetorium. Today it serves approximately 548 students in kindergarten through fifth grade from the eastern side of the Borough and Chestnut Township.",
      "Fox Meadow is home to the district's English Learner program center and hosts itinerant services for students across the region. Its Reading Room, staffed by four certified reading specialists, was endowed by the family of longtime first-grade teacher Eleanor Vance.",
      "The school's courtyard garden — planted each spring by every grade — supplies the cafeteria's 'Harvest Day' salads each September, a tradition dating to 1996.",
    ],
    highlights: [
      "District center for English Learner (EL) services",
      "Eleanor Vance Reading Room with four reading specialists",
      "Courtyard garden & annual Harvest Day",
      "Geothermal building renovation (2015)",
      "Third-grade recorder program & fifth-grade chorus",
      "Partnership with Cedar Grove Public Library for monthly story walks",
    ],
    programs: [
      { name: "EL Program", desc: "Direct instruction and push-in support for 61 multilingual learners across five languages." },
      { name: "Junior Great Books", desc: "Shared inquiry discussion program for identified students in grades 3-5." },
      { name: "Art & Music Rotation", desc: "Weekly art, music, library, and physical education for every grade." },
      { name: "Fox Meadow Friends", desc: "Cross-grade mentoring pairing fifth graders with kindergarten buddies." },
    ],
    colors: "#7a1f2b",
    mascotNote: "Meadowlarks",
  },
  {
    slug: "cedar-grove-middle-school",
    site: "https://cgms.aurelium-on.top",
    name: "Cedar Grove Middle School",
    shortName: "CGMS",
    grades: "6-8",
    level: "Middle",
    principal: "Dr. Samuel Okafor",
    principalTitle: "Principal",
    assistant: "Meredith Foust, Assistant Principal",
    address: "205 Chestnut Boulevard, Cedar Grove, PA 18845",
    phone: "(570) 555-0150",
    fax: "(570) 555-0151",
    hours: "7:55 AM - 2:50 PM",
    bellSchedule: [
      { label: "Doors Open", time: "7:40 AM" },
      { label: "First Period", time: "7:55 AM" },
      { label: "Eagle Time (Advisory)", time: "9:42 AM - 10:14 AM" },
      { label: "Lunch Periods (3 waves)", time: "10:45 AM - 12:50 PM" },
      { label: "Final Period", time: "2:05 PM" },
      { label: "Dismissal", time: "2:50 PM" },
      { label: "Activity Bus (Tue-Thu)", time: "4:30 PM" },
    ],
    enrollment: 723,
    built: "2004 (STEM wing under construction, opens 2027)",
    image: IMAGES.msBuilding,
    blurb: "Serving grades 6-8 with team-based instruction, 14 interscholastic sports, and a new STEM wing opening in 2027.",
    description: [
      "Cedar Grove Middle School opened in 2004 as part of the district's grade reorganization and serves approximately 723 students on interdisciplinary teams. Students in grades 6-8 belong to a grade-level 'house' led by a counselor and a core team of teachers, ensuring no student is anonymous during the critical middle years.",
      "Every middle schooler takes quarter-long rotations in art, music, technology education, family & consumer science, and health, alongside year-long core academics. Algebra I, Spanish I, and French I are available for high school credit beginning in eighth grade.",
      "A 24,000-square-foot STEM wing — funded under the district's 2024 capital plan — will open for the 2027-28 school year, adding three laboratory classrooms and a fabrication lab. Construction began in November 2026.",
    ],
    highlights: [
      "Grade-level houses with dedicated counselors",
      "Eagle Time daily advisory & organization support",
      "1:1 Chromebook program with take-home access",
      "14 interscholastic sports and 18 clubs",
      "Middle school band, chorus, and jazz ensemble",
      "New STEM wing opening August 2026",
    ],
    programs: [
      { name: "Team House Model", desc: "Sixth, seventh, and eighth graders each belong to a house with its own counselor and core team." },
      { name: "High School Credit Courses", desc: "Algebra I, Spanish I, and French I offered for credit in grade 8." },
      { name: "STEM Rotation", desc: "Quarter-long modules in robotics, coding, design & modeling, and media production." },
      { name: "Eagle Time", desc: "Daily advisory period for goal setting, organization, and community building." },
    ],
    colors: "#1f4d5c",
    mascotNote: "Falcons",
  },
  {
    slug: "cedar-grove-area-high-school",
    site: "https://cgahs.aurelium-on.top",
    name: "Cedar Grove Area High School",
    shortName: "CGAHS",
    grades: "9-12",
    level: "High",
    principal: "Gregory Marsh",
    principalTitle: "Principal",
    assistant: "Tanya Osei, Assistant Principal; David Krol, Assistant Principal / Athletic Director",
    address: "405 Orchard Street, Cedar Grove, PA 18845",
    phone: "(570) 555-0142",
    fax: "(570) 555-0143",
    hours: "7:50 AM - 2:40 PM",
    bellSchedule: [
      { label: "Doors Open", time: "7:30 AM" },
      { label: "First Period", time: "7:50 AM" },
      { label: "Eagle Period (Flex)", time: "9:35 AM - 10:10 AM" },
      { label: "Lunch Periods (3 waves)", time: "10:55 AM - 12:55 PM" },
      { label: "Final Period", time: "1:50 PM" },
      { label: "Dismissal", time: "2:40 PM" },
      { label: "Activity Period Bus", time: "4:15 PM" },
    ],
    enrollment: 1081,
    built: "1956 (renovated 2019)",
    image: IMAGES.hsBuilding,
    blurb: "The district's flagship high school — 13 Advanced Placement courses, championship athletics, and a 94.7% graduation rate.",
    description: [
      "Cedar Grove Area High School first opened in 1956, the founding building of the consolidated district, and was thoroughly renovated in 2019 with a new media center, auxiliary gymnasium, and 750-seat auditorium. Approximately 1,081 students attend in grades 9-12.",
      "The school offers 13 Advanced Placement courses, a dual-enrollment partnership with Susquehanna Valley Community College, and career pathways through the Cedar Ridge Technical Academy. Students can earn both a standard and an Honors diploma designation, and the Class of 2026 earned $4.2 million in scholarship offers.",
      "Beyond the classroom, students choose from 26 varsity sports, a nationally recognized marching band, award-winning theater and journalism programs, and more than 40 chartered clubs. The Eagles compete in PIAA District 4, Class AAAA.",
    ],
    highlights: [
      "13 Advanced Placement courses and 4 dual-enrollment offerings",
      "National Merit Semifinalists in 2024, 2025, and 2026",
      "$4.2M in scholarship offers earned by the Class of 2026",
      "26 varsity sports; District 4-AAAA football champions (2026)",
      "Nationally recognized marching band & jazz program",
      "Cedar Ridge Technical Academy partnership for grades 10-12",
    ],
    programs: [
      { name: "Advanced Placement", desc: "13 AP courses including Calculus BC, Chemistry, and Computer Science A." },
      { name: "Dual Enrollment", desc: "College courses at Susquehanna Valley Community College at reduced tuition." },
      { name: "Cedar Ridge Tech Academy", desc: "Half-day technical programs in healthcare, engineering, culinary, and trades." },
      { name: "Eagle Period", desc: "Daily flex time for clubs, tutoring, and enrichment." },
    ],
    colors: "#1b3a2a",
    mascotNote: "Eagles",
  },
];

/* ------------------------------------------------------------------ */
/* Board of Education                                                  */
/* ------------------------------------------------------------------ */

export const BOARD_MEMBERS = [
  { name: "Ellen Vozza", role: "Board President", region: "Region II", termEnd: "2029", yearsOfService: 14, email: "evozza@cgasd.org" },
  { name: "Charles Hendrickson", role: "Vice President", region: "Region I", termEnd: "2027", yearsOfService: 9, email: "chendrickson@cgasd.org" },
  { name: "Marie Salcedo-Grady", role: "Board Member", region: "Region II", termEnd: "2027", yearsOfService: 6, email: "msalcedogrady@cgasd.org" },
  { name: "Peter Landon", role: "Board Member", region: "Region II", termEnd: "2027", yearsOfService: 11, email: "plandon@cgasd.org" },
  { name: "Thomas Wiggs", role: "Board Member", region: "Region I", termEnd: "2027", yearsOfService: 4, email: "twiggs@cgasd.org" },
  { name: "Sandra McKay-Hughes", role: "Board Member", region: "Region I", termEnd: "2029", yearsOfService: 8, email: "smckayhughes@cgasd.org" },
  { name: "Dr. Priya Natarajan", role: "Board Member", region: "Region III", termEnd: "2029", yearsOfService: 5, email: "pnatarajan@cgasd.org" },
  { name: "William Kraft", role: "Board Member", region: "Region III", termEnd: "2029", yearsOfService: 12, email: "wkraft@cgasd.org" },
  { name: "Angela Hosler", role: "Board Member", region: "Region III", termEnd: "2027", yearsOfService: 3, email: "ahosler@cgasd.org" },
];

export const BOARD_MEETING_INFO = {
  schedule: "Regular meetings are held on the second Tuesday of each month at 7:00 PM, with work sessions on the fourth Tuesday (subject to holiday adjustments).",
  location: "Administration Board Room, 401 Orchard Street — enter via the rear parking lot doors.",
  publicComment: "Residents may address the Board during the public comment period at the beginning of each regular meeting. Speakers are asked to sign in before 6:55 PM; comments are limited to three minutes.",
  agenda: "Board agendas are posted to the district website by 4:00 PM the Friday before each meeting. Minutes are posted following board approval at the subsequent meeting.",
  minutes2025: [
    { date: "November 17, 2026", note: "Regular Meeting — 2027-28 calendar adopted 8-1" },
    { date: "November 3, 2026", note: "Work Session — preliminary 2027-28 budget introduced" },
    { date: "October 13, 2026", note: "Regular Meeting — superintendent retirement accepted" },
    { date: "October 6, 2026", note: "Work Session — STEM wing change order review" },
    { date: "September 8, 2026", note: "Regular Meeting — food service contract renewed" },
    { date: "August 11, 2026", note: "Regular Meeting — student handbooks approved" },
  ],
};

/* ------------------------------------------------------------------ */
/* Athletics                                                           */
/* ------------------------------------------------------------------ */

export type Team = { sport: string; level: string; season: "Fall" | "Winter" | "Spring"; coach: string };

export const ATHLETICS = {
  title: "Cedar Grove Eagles Athletics",
  intro:
    "The Eagles compete in PIAA District 4 across 26 varsity programs, with junior varsity, freshman, and middle school counterparts in most sports. Home athletic events are free for district students with ID; adults $5 ($3 for seniors).",
  homeVenue: "Eagle Stadium (3,400 capacity), Orchard Street Campus",
  director: "David Krol, Athletic Director — (570) 555-0144, dkrol@cgasd.org",
  teams: [
    { sport: "Football", level: "Varsity / JV / Freshman", season: "Fall", coach: "Tom Kowalick" },
    { sport: "Soccer - Boys", level: "Varsity / JV / MS", season: "Fall", coach: "Rudy Vasquez" },
    { sport: "Soccer - Girls", level: "Varsity / JV / MS", season: "Fall", coach: "Jill Vandermolen" },
    { sport: "Field Hockey", level: "Varsity / JV", season: "Fall", coach: "Erin McCauley" },
    { sport: "Cross Country", level: "Varsity / MS", season: "Fall", coach: "Bill Martz" },
    { sport: "Golf", level: "Varsity", season: "Fall", coach: "Sean Casey" },
    { sport: "Volleyball - Girls", level: "Varsity / JV / MS", season: "Fall", coach: "Katie Yun" },
    { sport: "Tennis - Girls", level: "Varsity / JV", season: "Fall", coach: "Diane Whitaker" },
    { sport: "Cheerleading", level: "Varsity / MS", season: "Fall", coach: "Brooke Santoni" },
    { sport: "Basketball - Boys", level: "Varsity / JV / 9th / MS", season: "Winter", coach: "Andre Dixon" },
    { sport: "Basketball - Girls", level: "Varsity / JV / 9th / MS", season: "Winter", coach: "Karen Sturgis" },
    { sport: "Wrestling", level: "Varsity / JV / MS", season: "Winter", coach: "Lou Prosser" },
    { sport: "Swim & Dive", level: "Varsity", season: "Winter", coach: "Marge Hanley" },
    { sport: "Indoor Track", level: "Varsity", season: "Winter", coach: "Bill Martz" },
    { sport: "Bowling", level: "Varsity", season: "Winter", coach: "Frank Rinaldi" },
    { sport: "Ice Hockey (club)", level: "Varsity", season: "Winter", coach: "Brian Deering" },
    { sport: "Baseball", level: "Varsity / JV / 9th", season: "Spring", coach: "Pete Bucci" },
    { sport: "Softball", level: "Varsity / JV", season: "Spring", coach: "Dana Hetrick" },
    { sport: "Track & Field", level: "Varsity / MS", season: "Spring", coach: "Bill Martz" },
    { sport: "Tennis - Boys", level: "Varsity / JV", season: "Spring", coach: "Diane Whitaker" },
    { sport: "Volleyball - Boys", level: "Varsity / JV", season: "Spring", coach: "Katie Yun" },
    { sport: "Lacrosse - Boys (club)", level: "Varsity", season: "Spring", coach: "Zach Feldman" },
    { sport: "Lacrosse - Girls (club)", level: "Varsity", season: "Spring", coach: "Cora Lindstrom" },
  ] as Team[],
  recentResults: [
    { date: "Nov 13, 2026", result: "Football defeats Milton Area 28-21 — District 4-AAAA Champions", highlight: true },
    { date: "Nov 7, 2026", result: "Girls Soccer falls 2-1 in overtime to Danville in District semifinal" },
    { date: "Oct 31, 2026", result: "Boys Soccer advances to District 4-AAA semifinal" },
    { date: "Oct 24, 2026", result: "Cross Country sweeps NTL championships; Torres & McAllister individual titles" },
    { date: "Oct 17, 2026", result: "Volleyball clinches NTL Division I title, 14-2" },
  ],
  scheduleUpcoming: [
    { date: "Fri, Dec 4", time: "7:00 PM", sport: "Boys Basketball (Scrimmage)", opponent: "vs. Hughesville", venue: "HS Main Gym" },
    { date: "Sat, Dec 5", time: "1:00 PM", sport: "Wrestling (Duals)", opponent: "vs. Milton Area & Central Columbia", venue: "HS Aux Gym" },
    { date: "Tue, Dec 8", time: "7:00 PM", sport: "Boys Basketball", opponent: "vs. Loyalsock Twp.", venue: "HS Main Gym" },
    { date: "Wed, Dec 9", time: "7:00 PM", sport: "Girls Basketball", opponent: "at Warrior Run", venue: "Away" },
    { date: "Fri, Dec 11", time: "6:00 PM", sport: "Swim & Dive", opponent: "vs. Williamsport", venue: "HS Natatorium" },
    { date: "Sat, Dec 12", time: "10:00 AM", sport: "Wrestling (Tournament)", opponent: "Cedar Grove Invitational", venue: "HS Aux Gym" },
    { date: "Tue, Dec 15", time: "7:00 PM", sport: "Girls Basketball", opponent: "vs. Bloomsburg", venue: "HS Main Gym" },
    { date: "Fri, Dec 18", time: "7:30 PM", sport: "Boys Basketball", opponent: "at Southern Columbia", venue: "Away" },
  ],
};

/* ------------------------------------------------------------------ */
/* Academics                                                           */
/* ------------------------------------------------------------------ */

export const ACADEMICS = {
  departments: [
    { name: "English Language Arts", chair: "Rebecca Torres-Hill", grades: "K-12", note: "Wonders (K-5), StudySync (6-12); annual district writing portfolio in grades 3, 5, 8, 11." },
    { name: "Mathematics", chair: "Dr. Lisa Feng", grades: "K-12", note: "Everyday Mathematics (K-5), Illustrative Mathematics (6-8); full four-year high school sequence through AP Calculus BC." },
    { name: "Science", chair: "Aaron Kuehn", grades: "K-12", note: "NGSS-aligned sequence; earth, life, and physical science culminating in Physics or AP options in grade 12." },
    { name: "Social Studies", chair: "William O'Hara", grades: "K-12", note: "Civics in grade 8 (required by Act 35); world cultures, U.S. history, government, and economics." },
    { name: "Visual & Performing Arts", chair: "Angela Petrelli", grades: "K-12", note: "Band, chorus, orchestra, jazz, theater, and studio art at every level." },
    { name: "Health & Physical Education", chair: "Ken Delaney", grades: "K-12", note: "Weekly PE K-8; required HS wellness course including CPR/AED certification." },
    { name: "World Languages", chair: "Ines Dufour", grades: "6-12", note: "Spanish, French, and American Sign Language; grade 8 offerings earn high school credit." },
    { name: "Business & Computer Science", chair: "Raj Malhotra", grades: "6-12", note: "Personal finance (required), entrepreneurship, coding, cybersecurity, and AP Computer Science A." },
    { name: "Special Education", chair: "Marcus Bell", grades: "K-12", note: "Full continuum of services under IDEA; 412 students currently served (13.9%)." },
    { name: "Library & Media", chair: "Victor Okafor", grades: "K-12", note: "Certified librarians at every school; information literacy curriculum and media production labs." },
  ],
  gradRequirements: [
    { subject: "English", credits: 4.0 },
    { subject: "Mathematics (incl. Algebra I & II, Geometry)", credits: 4.0 },
    { subject: "Science (incl. Biology, Chemistry or Physics)", credits: 3.0 },
    { subject: "Social Studies (incl. U.S. History, Civics/Gov't)", credits: 3.0 },
    { subject: "Health & Physical Education", credits: 1.5 },
    { subject: "Arts & Humanities", credits: 2.0 },
    { subject: "Personal Finance", credits: 0.5 },
    { subject: "Career Readiness & Electives", credits: 7.5 },
  ],
  apCourses: [
    "AP English Language & Composition",
    "AP English Literature & Composition",
    "AP Calculus AB",
    "AP Calculus BC",
    "AP Statistics",
    "AP Biology",
    "AP Chemistry",
    "AP Physics 1",
    "AP U.S. History",
    "AP U.S. Government & Politics",
    "AP Psychology",
    "AP Computer Science A",
    "AP Spanish Language & Culture",
  ],
  specialPrograms: [
    { name: "Eagle Scholars Honors Pathway", desc: "Designated honors diploma requiring 6+ AP/dual-enrollment credits, 40 service hours, and a capstone portfolio defense." },
    { name: "Gifted Education (Chapter 16)", desc: "Enrichment and acceleration plans (GIEPs) for 148 identified students, K-12." },
    { name: "STEM Academy", desc: "Application-based two-year pathway for grades 7-8 culminating in the fabrication lab capstone." },
    { name: "Cedar Ridge Technical Academy", desc: "Half-day programs for grades 10-12: health sciences, engineering, culinary, construction trades, and IT." },
    { name: "Dual Enrollment", desc: "Susquehanna Valley Community College courses taught at CGAHS or on campus at reduced tuition." },
    { name: "English Learner Program", desc: "Direct and push-in services for 61 multilingual learners across five home languages." },
    { name: "Summer Bridge", desc: "Free four-week summer program for students in grades K-8 focused on literacy and math readiness." },
    { name: "Response to Intervention (MTSS)", desc: "Tiered supports with universal screening three times yearly in grades K-8." },
  ],
  testingCalendar: [
    { window: "October", assessment: "PSAT/NMSQT (grades 10-11)" },
    { window: "January", assessment: "Keystone Exams — Literature (winter makeups)" },
    { window: "March", assessment: "PSSA English Language Arts (grades 3-8)" },
    { window: "April", assessment: "PSSA Mathematics & Science (grades 3-8)" },
    { window: "May", assessment: "AP Examinations (all courses)" },
    { window: "May", assessment: "Keystone Exams — Algebra I, Biology, Literature" },
  ],
};

/* ------------------------------------------------------------------ */
/* Enrollment                                                          */
/* ------------------------------------------------------------------ */

export const ENROLLMENT = {
  steps: [
    { title: "Confirm Residency", desc: "Students must reside in the Borough of Cedar Grove or Chestnut, Fox, or Willow Townships. If you live outside these boundaries, see our enrollment options below." },
    { title: "Gather Documents", desc: "Birth certificate, two proofs of residency (deed/lease plus utility bill), immunization records, and custody documentation if applicable." },
    { title: "Complete Online Registration", desc: "Register through the Family Portal. Paper packets are available at any school office or the Administration Center." },
    { title: "Schedule a Placement Appointment", desc: "Elementary: building secretary will confirm teacher placement. High school: call the counseling office at (570) 555-0146 for a course selection meeting." },
    { title: "Attend Orientation", desc: "New family orientations are held in August; kindergarten families receive a separate spring invitation after registration." },
  ],
  documents: [
    "Child's original birth certificate",
    "Two proofs of residency (deed or signed lease AND current utility bill)",
    "Pennsylvania State Immunization Requirements (see Health Services)",
    "Photo ID of parent/guardian",
    "Custody order or protection order (if applicable)",
    "Most recent report card / transcript (grades 1-12)",
    "IEP, 504 plan, or GIEP (if applicable)",
  ],
  kindergartenInfo: {
    cutoff: "Children must be five years old on or before September 1, 2027 to enter kindergarten for the 2027-28 school year.",
    opens: "Registration opens February 2, 2027 via the Family Portal.",
    screening: "Kindergarten screenings are held in March at both elementary schools; families choose the school serving their attendance zone.",
  },
  faqs: [
    { q: "Which school will my child attend?", a: "Attendance zones follow township/Borough boundaries: Willow Lane serves the western Borough and Willow Township; Fox Meadow serves the eastern Borough, Fox, and Chestnut Townships. Verify with the registrar at (570) 555-0158." },
    { q: "Can non-resident students attend?", a: "The district accepts a limited number of tuition students when grade-level capacity allows. Contact the superintendent's office at (570) 555-0101 for current availability and tuition rates ($9,850 for 2026-27)." },
    { q: "Is transportation provided?", a: "All students living more than 1.5 miles from their assigned school receive bus transportation. Elementary students living along designated hazard routes qualify regardless of distance." },
    { q: "What is the district's average class size?", a: "Elementary averages 21 students per section (kindergarten 19); middle school 23; high school core courses 24." },
    { q: "Do you offer before/after school care?", a: "The Cedar Grove YMCA operates CHAMPS before- and after-school care at both elementary schools, 6:45-8:30 AM and 3:35-6:00 PM. Fees apply; financial assistance is available." },
    { q: "How do I register a student mid-year?", a: "Families may register at any time. Building secretaries will coordinate placement within three school days of completing registration." },
  ],
};

/* ------------------------------------------------------------------ */
/* Parents / Community resources                                       */
/* ------------------------------------------------------------------ */

export const PARENT_RESOURCES = [
  { name: "Family Portal", desc: "Grades, attendance, cafeteria balances, transportation, and district messaging.", link: "#/parents", badge: "Login" },
  { name: "Cafeteria Menus & Payments", desc: "Monthly menus, Free/Reduced Meal application, and CafER balances.", link: "#/nutrition" },
  { name: "Transportation & Bus Routes", desc: "Route stop times, bus conduct rules, and weather delay procedures.", link: "#/transportation" },
  { name: "Student Handbooks", desc: "2026-27 handbooks for each school, including the Code of Conduct.", link: "#/parents" },
  { name: "Health Services Forms", desc: "Medication authorization, physical and dental forms, immunization requirements.", link: "#/parents" },
  { name: "Technology Acceptable Use", desc: "Policy 815, device care guides, and Chromebook insurance program.", link: "#/parents" },
  { name: "Special Education & Section 504", desc: "Procedural safeguards and contacts for the Special Education office.", link: "#/parents" },
  { name: "Volunteer Clearances", desc: "Act 153 clearance requirements and submission instructions.", link: "#/community" },
];

export const COMMUNITY = {
  about:
    "Cedar Grove Area School District sits in the rolling Susquehanna valley of north-central Pennsylvania, serving the Borough of Cedar Grove and the townships of Chestnut, Fox, and Willow. The district's 142 square miles are home to 11,200 residents, four schools, and one fiercely loyal community of Eagle supporters.",
  programs: [
    { name: "Community Education Catalog", desc: "Evening classes in woodworking, conversational Spanish, and boater safety; winter catalog mails January 2." },
    { name: "Facility Use & Rental", desc: "Gymnasiums, auditoriums, and the stadium are available for community groups under Policy 707. Apply online; fees waived for youth nonprofits." },
    { name: "Golden Eagle Pass", desc: "District residents 65+ receive free admission to all home athletic events and concerts. Apply at any school office." },
    { name: "Cedar Grove Education Foundation", desc: "The independent foundation has granted $412,000 to district classrooms since 2009." },
    { name: "Annual Report to the Community", desc: "Published each October; includes audit summary, achievement data, and capital plan status." },
    { name: "District Newsletter", desc: "The Cedar Grove Citizen mails to every household quarterly. Submit items to communications@cgasd.org." },
  ],
  town: {
    population: "11,204 (2020 census, district boundary area)",
    medianAge: "41.2",
    schoolsInTown: "4 public schools, 1 parochial school (St. Ambrose), 1 branch of the Cedar Grove Public Library",
    economy: "Healthcare, light manufacturing, agriculture, and the Susquehanna Valley Community College satellite campus",
  },
};

export const QUICK_LINKS = [
  { label: "Family Portal", href: "#/parents", icon: "portal" },
  { label: "Enrollment", href: "#/enrollment", icon: "enroll" },
  { label: "Employment", href: "#/about", icon: "jobs" },
  { label: "Contact Us", href: "#/contact", icon: "contact" },
];

export const DISTRICT_HISTORY = [
  { year: "1956", text: "Four township schools consolidate to form the Cedar Grove Joint School System; the original high school opens on Orchard Street." },
  { year: "1962", text: "Fox Meadow Elementary opens to serve the growing eastern side of the Borough." },
  { year: "1971", text: "The district adopts its current name, Cedar Grove Area School District, following the state's reorganization plan." },
  { year: "1998", text: "Willow Lane Elementary opens; the district moves to a K-5, 6-8, 9-12 grade structure." },
  { year: "2004", text: "Cedar Grove Middle School opens on Chestnut Boulevard." },
  { year: "2015", text: "Fox Meadow completes a geothermal renovation; district launches 1:1 device pilot at the high school." },
  { year: "2019", text: "Comprehensive $21M renovation of Cedar Grove Area High School is completed." },
  { year: "2024", text: "Board adopts the $32.4M capital plan, including the CGMS STEM wing." },
  { year: "2026", text: "Eagles football wins its first District 4-AAAA title since 2016; district enrollment passes 2,900 for the first time." },
];

export const MISSION = {
  mission:
    "The Cedar Grove Area School District, in partnership with families and community, provides every student a rigorous, compassionate, and well-rounded education that prepares them for college, career, and citizenship.",
  vision:
    "By 2030, every student who begins kindergarten in Cedar Grove will graduate with a plan — whether that plan leads to college, the workforce, the military, or the trades.",
  values: [
    { name: "Every Student Known", desc: "Small enough to know every child by name; large enough to offer real opportunity." },
    { name: "Rigor With Roots", desc: "High expectations grounded in our rural community's work ethic and character." },
    { name: "Fiscal Stewardship", desc: "Transparent budgeting and respect for every tax dollar entrusted to us." },
    { name: "Partnership", desc: "Families, businesses, churches, and civic groups as genuine partners in education." },
  ],
};

export const EMPLOYMENT = {
  openings: [
    { title: "Long-Term Substitute — Middle School Mathematics", building: "Cedar Grove Middle School", type: "Full-time | Jan 4 - Jun 4, 2027", posted: "Nov 19, 2026" },
    { title: "Paraprofessional — Autism Support", building: "Willow Lane Elementary", type: "Full-time, 6.5 hrs/day", posted: "Nov 16, 2026" },
    { title: "Head Varsity Softball Coach", building: "Cedar Grove Area High School", type: "Spring season stipend position", posted: "Nov 11, 2026" },
    { title: "Substitute Bus Drivers (CDL required)", building: "Transportation Center", type: "On-call, training provided", posted: "Oct 29, 2026" },
    { title: "Cafeteria Worker (3.5 hrs/day)", building: "Fox Meadow Elementary", type: "Part-time", posted: "Oct 20, 2026" },
  ],
  benefits: "Certificated positions include enrollment in the Pennsylvania School Employees Retirement System, district-paid health insurance (PSEOS-HDPO PPO), tuition reimbursement up to 30 credits, and 10 sick days annually.",
  apply: "Apply through PA-Educator.net or email a letter of interest, resume, certifications, and three references to employment@cgasd.org. EOE.",
};

/* ------------------------------------------------------------------ */
/* Nutrition services                                                   */
/* ------------------------------------------------------------------ */

export const NUTRITION = {
  prices: [
    { label: "Elementary Student Lunch", value: "$2.75" },
    { label: "Middle / High Student Lunch", value: "$3.00" },
    { label: "Student Breakfast (All Schools)", value: "Free — CEP", note: "Universal free breakfast began Nov 2, 2026" },
    { label: "Adult Lunch", value: "$4.50" },
    { label: "Milk (a la carte)", value: "$0.60" },
  ],
  note: "Cedar Grove Area SD participates in the National School Lunch Program and School Breakfast Program under the Community Eligibility Provision (CEP). Household meal applications are not required; complete breakfast is free to all students. Reduced-price lunch fees were eliminated statewide beginning 2023-24 (SB 690).",
  contacts: {
    director: "Sandra Ruiz, Director of Food Service",
    email: "meals@cgasd.org",
    phone: "(570) 555-0107",
  },
  menus: [
    { week: "December 1-5", days: [
      { day: "Mon", lunch: "Chicken patty sandwich, oven fries, steamed broccoli, peach cup", alt: "Yogurt & cheese stick meal" },
      { day: "Tue", lunch: "Spaghetti with meat sauce, garlic toast, green beans, applesauce", alt: "Chef salad with roll" },
      { day: "Wed", lunch: "Walking taco (beef), corn, salsa cup, diced pears", alt: "Ham & cheese wrap" },
      { day: "Thu", lunch: "Roast turkey with gravy, mashed potatoes, dinner roll, cranberry sauce", alt: "Turkey club wrap" },
      { day: "Fri", lunch: "Cheese pizza or pepperoni pizza, tossed salad, carrot coins, fruit slushie", alt: "Pizza munchable" },
    ]},
    { week: "December 8-12", days: [
      { day: "Mon", lunch: "Popcorn chicken bowl with mashed potatoes and gravy, dinner roll, corn, mandarin oranges", alt: "Chicken caesar salad" },
      { day: "Tue", lunch: "Beefy nachos with cheese sauce, refried beans, lettuce cup, cinnamon apples", alt: "Bean & cheese quesadilla" },
      { day: "Wed", lunch: "Hot dog on bun, baked beans, carrot sticks, mixed fruit", alt: "PBJ meal with cheese stick" },
      { day: "Thu", lunch: "Chicken alfredo over noodles, broccoli, breadstick, pineapple tidbits", alt: "Alfredo noodles (meatless)" },
      { day: "Fri", lunch: "Stuffed crust cheese pizza, garden salad, steamed peas, holiday cookie", alt: "Yogurt parfait meal" },
    ]},
    { week: "December 15-19", days: [
      { day: "Mon", lunch: "Breakfast-for-lunch: pancakes with syrup, sausage links, hash brown patty, 100% juice", alt: "Yogurt & granola meal" },
      { day: "Tue", lunch: "Beef ravioli with meat sauce, steamed spinach, breadstick, peach cup", alt: "Cheese ravioli (meatless)" },
      { day: "Wed", lunch: "Chicken nuggets with dipping sauce, oven potatoes, green beans, applesauce", alt: "Chicken caesar wrap" },
      { day: "Thu", lunch: "Meatball sub with marinara, roasted carrots, side salad, banana", alt: "Veggie meatball sub" },
      { day: "Fri", lunch: "Fun fish shapes with tartar sauce, oven fries, coleslaw, fruit crispie", alt: "Grilled cheese with tomato soup" },
    ]},
    { week: "December 22-23 (early dismissal days)", days: [
      { day: "Mon", lunch: "French toast sticks with syrup, sausage patty, oven potatoes, chilled pears", alt: "Cereal & yogurt meal" },
      { day: "Tue", lunch: "No lunch served — early dismissal. Grab-and-go bags available.", alt: "" },
    ]},
  ],
  breakfastNote: "Breakfast is served daily 8:20-8:45 AM at both elementary schools and 7:20-7:45 AM at the middle and high school. Grab-and-go bags available at bus drop-off doors.",
  wellness: "The district's Student Wellness Policy (Policy 246) limits competitive-food sales, requires 20 minutes of seated lunch time, and directs nutrition standards for classroom celebrations. The wellness committee meets each March; community members may join by contacting the food service office.",
};

/* ------------------------------------------------------------------ */
/* Transportation                                                       */
/* ------------------------------------------------------------------ */

export const TRANSPORTATION = {
  provider: "Cedar Grove Transit, Inc. — district-operated fleet of 48 buses and 6 vans",
  contact: "Doug Ellsworth, Transportation Coordinator — (570) 555-0108 — bussing@cgasd.org",
  office: "Transportation Center, 820 Quarry Road, Cedar Grove. Office hours 5:30 AM - 5:30 PM on school days.",
  rules: [
    "Be at your assigned stop five minutes early — buses cannot wait or return.",
    "Remain seated; keep the aisle clear and all body parts inside the bus.",
    "Electronics with headphones only; sound audible only through headphones.",
    "Eating, drinking, and glass containers are prohibited on all routes.",
    "Students ride only their assigned bus and stop; changes require a signed note to the building office by 1:00 PM.",
    "Video and audio recording is active on all district buses (Policy 810.2).",
  ],
  delayProcedure: "When weather or mechanical issues require a 2-hour delay, morning pick-up times shift exactly two hours later (e.g., a 7:42 AM pick-up becomes 9:42 AM). Afternoon drop-offs are unaffected unless noted in the district alert. Notifications go out via Family Portal push, local radio (WBRF 98.1, WGZR 104.7), and the district website banner by 5:45 AM.",
  routes: [
    { number: "Route 1", area: "Borough — Maple, Chestnut & Church Streets", driver: "K. Sparrow (#112)", stops: ["Maple & Third — 7:38 AM", "Chestnut & Church — 7:42 AM", "Chestnut Blvd & Orchard — 7:46 AM"], school: "CGAHS / CGMS" },
    { number: "Route 2", area: "Borough — Second Street & Walnut", driver: "R. Faus (#118)", stops: ["Second & Walnut — 7:31 AM", "Walnut & Orchard — 7:35 AM", "Orchard St & District Office — 7:40 AM"], school: "CGAHS / CGMS" },
    { number: "Route 7", area: "Willow Township — Willow Rd & Quarry Rd", driver: "D. Wertman (#121)", stops: ["Quarry Rd & State Rte 3013 — 7:18 AM", "Willow Rd & Tannery Ln — 7:26 AM", "Willow Lane Elementary loop — 7:44 AM"], school: "Willow Lane / CGMS / CGAHS" },
    { number: "Route 9", area: "Willow Township — Mill Creek & Covered Bridge", driver: "T. Vough (#127)", stops: ["Covered Bridge Rd — 7:14 AM", "Mill Creek & Rte 3011 — 7:22 AM", "Hemlock Grove Church lot — 7:29 AM"], school: "Willow Lane / CGMS / CGAHS" },
    { number: "Route 14", area: "Fox Township — Fox Hill & Bassett", driver: "J. Hunsinger (#133)", stops: ["Fox Hill Rd & Bassett Run — 7:11 AM", "Fox Hill Community Hall — 7:19 AM", "Fox Meadow Elementary loop — 7:52 AM"], school: "Fox Meadow / CGMS / CGAHS" },
    { number: "Route 18", area: "Chestnut Township — Rte 6 & Cheatwood", driver: "M. Huffmaster (#141)", stops: ["Rte 6 & Cheatwood Rd — 7:16 AM", "Chestnut Twp Building — 7:24 AM", "Orchard St transfer — 7:41 AM"], school: "All Schools" },
    { number: "Route 21", area: "Chestnut Township — Sugar Run & Shanty Rd", driver: "C. Strope (#146)", stops: ["Sugar Run Rd & Rte 6 — 7:12 AM", "Shanty Rd & Sugar Run — 7:20 AM", "Orchard St transfer — 7:43 AM"], school: "All Schools" },
    { number: "Route 26", area: "Kindergarten & Spec. Ed midday shuttle", driver: "A. Wilson (#152)", stops: ["Morning K: 11:15 AM departure loop", "Afternoon K: 12:20 PM arrival loop", "Special program runs 1:45 PM"], school: "Elementary Schools" },
    { number: "Route 31", area: "Northern Tier Career Center (AM/PM)", driver: "B. Waltman (#158)", stops: ["CGAHS lot 7:35 AM", "NTCC Towanda 8:05 AM start", "Return 3:10 PM"], school: "CGAHS (grades 10-12)" },
    { number: "Route 35", area: "Activities shuttle (Mon-Thu)", driver: "K. Sparrow (#112)", stops: ["CGAHS 5:30 PM", "CGMS 5:45 PM", "Borough stops 6:00-6:20 PM"], school: "Activity students" },
  ],
  note: "Stop times are reviewed twice yearly and may shift by several minutes during the year. Families will be notified by letter of any change greater than five minutes.",
};

/* ------------------------------------------------------------------ */
/* Assessment results (PA School Performance Profile style)             */
/* ------------------------------------------------------------------ */

export const ASSESSMENT_RESULTS = {
  note: "Pennsylvania System of School Assessment (PSSA) and Keystone Exam results, spring 2026 administration. Percentages represent the share of tested students scoring Proficient or Advanced. District results are reported to the Pennsylvania Department of Education through the Future Ready PA Index.",
  pssa: [
    { test: "ELA — Grade 3", proficient: 68, advanced: 14, state: 61 },
    { test: "ELA — Grade 4", proficient: 64, advanced: 12, state: 62 },
    { test: "ELA — Grade 5", proficient: 61, advanced: 10, state: 61 },
    { test: "ELA — Grade 6", proficient: 59, advanced: 9, state: 60 },
    { test: "ELA — Grade 7", proficient: 62, advanced: 11, state: 61 },
    { test: "ELA — Grade 8", proficient: 57, advanced: 8, state: 60 },
    { test: "Math — Grade 3", proficient: 71, advanced: 18, state: 66 },
    { test: "Math — Grade 4", proficient: 67, advanced: 16, state: 64 },
    { test: "Math — Grade 5", proficient: 58, advanced: 12, state: 60 },
    { test: "Math — Grade 6", proficient: 49, advanced: 10, state: 55 },
    { test: "Math — Grade 7", proficient: 46, advanced: 8, state: 54 },
    { test: "Math — Grade 8", proficient: 38, advanced: 6, state: 50 },
    { test: "Science — Grade 4", proficient: 72, advanced: 20, state: 66 },
    { test: "Science — Grade 8", proficient: 64, advanced: 15, state: 65 },
  ],
  keystone: [
    { test: "Keystone Literature", proficient: 73, advanced: 12, state: 71 },
    { test: "Keystone Algebra I", proficient: 66, advanced: 18, state: 64 },
    { test: "Keystone Biology", proficient: 69, advanced: 14, state: 63 },
  ],
  highlights: [
    "Grade 3 math exceeds the state average by nine percentage points, continuing a five-year trend attributed to the district's elementary math intervention program.",
    "Keystone Algebra I proficiency has risen eleven points since 2022 following the adoption of a double-period Algebra block at the middle school.",
    "The district's ELA results remain at or above the state average in every tested grade except Grade 8, which is a targeted focus of the secondary literacy plan.",
  ],
};

/* ------------------------------------------------------------------ */
/* Budget & taxes                                                       */
/* ------------------------------------------------------------------ */

export const BUDGET = {
  total: "$52.9M",
  year: "2026-27 General Fund",
  perPupil: "$17,846",
  revenue: [
    { source: "Local taxes & revenue", pct: 52 },
    { source: "State basic education subsidy", pct: 38 },
    { source: "Federal programs & grants", pct: 5 },
    { source: "Other (tuition, investment, gifts)", pct: 5 },
  ],
  expenditure: [
    { source: "Instruction", pct: 62 },
    { source: "Support services & administration", pct: 17 },
    { source: "Operation & maintenance", pct: 11 },
    { source: "Pupil transportation", pct: 5 },
    { source: "Debt service & capital", pct: 5 },
  ],
  millage: [
    { unit: "Borough of Cedar Grove", mills: "12.84", change: "+0.12" },
    { unit: "Chestnut Township", mills: "12.84", change: "+0.12" },
    { unit: "Fox Township", mills: "12.84", change: "+0.12" },
    { unit: "Willow Township", mills: "12.84", change: "+0.12" },
  ],
  taxNotes: [
    "The 2026-27 budget includes a 0.12-mill increase, within the Act 1 index of 3.4% set by PDE for districts of our market value index.",
    "Earned income tax (1%) and per-capita tax ($5) are collected by Keystone Collection Group; property tax discount is 2% if paid by August 31.",
    "Senior citizens 65+ may qualify for the property tax rebate program through the Bradford County Treasurer's office.",
    "The district's Comprehensive Annual Financial Report (AFR) is filed with PDE each September 30 and posted here following audit acceptance.",
  ],
  calendar: [
    { event: "Budget workshop (public)", date: "March 9, 2027, 7:00 PM" },
    { event: "Proposed final budget displayed 30 days", date: "April 6, 2027" },
    { event: "Final budget adoption & tax levy", date: "May 13, 2027, 7:00 PM" },
    { event: "Tax bills mailed", date: "July 1, 2027" },
  ],
};

/* ------------------------------------------------------------------ */
/* Board policies & employment clearances                               */
/* ------------------------------------------------------------------ */

export const BOARD_POLICIES = [
  { number: "000", title: "Local Board Procedures", section: "Board Governance" },
  { number: "006", title: "Meetings", section: "Board Governance" },
  { number: "113.2", title: "Driving Records", section: "Employees" },
  { number: "114", title: "Gifts to Staff", section: "Employees" },
  { number: "122", title: "Extracurricular Activities", section: "Programs" },
  { number: "123", title: "Interscholastic Athletics", section: "Programs" },
  { number: "130", title: "Homework", section: "Programs" },
  { number: "138", title: "Language Instruction Educational Program", section: "Programs" },
  { number: "142", title: "Arts Education", section: "Programs" },
  { number: "200", title: "Pupils", section: "Students" },
  { number: "204", title: "Attendance", section: "Students" },
  { number: "226", title: "Searches", section: "Students" },
  { number: "235", title: "Student Rights and Responsibilities", section: "Students" },
  { number: "236", title: "Student Assistance Program", section: "Students" },
  { number: "237", title: "Electronic Devices", section: "Students" },
  { number: "246", title: "School Tobacco and Vaping Devices", section: "Students" },
  { number: "247", title: "Hazing", section: "Students" },
  { number: "249", title: "Bullying / Cyberbullying", section: "Students" },
  { number: "252", title: "Concussion Management", section: "Students" },
  { number: "810", title: "Transportation", section: "Operations" },
  { number: "810.2", title: "Video and Audio Recording on Buses", section: "Operations" },
  { number: "815", title: "Acceptable Use / Internet Safety Policy", section: "Operations" },
  { number: "819", title: "Pest Management", section: "Operations" },
  { number: "824", title: "Maintenance of Records", section: "Operations" },
  { number: "904", title: "Public Attendance at Meetings", section: "Community" },
  { number: "906", title: "Public Records / Right-to-Know", section: "Community" },
  { number: "916", title: "Volunteers", section: "Community" },
];

export const CLEARANCES = [
  { name: "PA Criminal Record Check (Act 34)", detail: "Pennsylvania State Police PATCH system. Free for volunteers; $22 for employment.", time: "Results often within minutes online" },
  { name: "PA Child Abuse History Clearance (Act 151)", detail: "Pennsylvania Department of Human Services, COMpass portal. Free for volunteers.", time: "Up to 14 days; most clear faster" },
  { name: "FBI Fingerprint (Act 114)", detail: "IdentoGO service code 1KG6XN for school employees; volunteers only if they have lived outside PA for 10 years.", time: "Appointment + 5-10 business days" },
  { name: "Mandated Reporter Training (Act 126)", detail: "Three-hour child abuse recognition course, required for all employees and volunteers with direct student contact.", time: "Free online module" },
  { name: "TB Test (Act 82)", detail: "Tuberculosis test within 90 days before employment for all paid positions.", time: "Physician or county health clinic" },
];
