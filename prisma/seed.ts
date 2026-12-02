import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const IMG = {
  hero: "/images/heroDistrict.jpg",
  hs: "/images/hsBuilding.jpg",
  ms: "/images/msBuilding.jpg",
  willow: "/images/willowBuilding.jpg",
  fox: "/images/foxBuilding.jpg",
  classroom: "/images/classroom.jpg",
  library: "/images/library.jpg",
  science: "/images/science.jpg",
  graduation: "/images/graduation.jpg",
  stadium: "/images/stadium.jpg",
  theater: "/images/theater.jpg",
  buses: "/images/buses.jpg",
  computers: "/images/computers.jpg",
  cafeteria: "/images/cafeteria.jpg",
  cafeteriaLine: "/images/cafeteriaLine.webp",
  busFleet: "/images/busFleet.jpg",
  cteWorkshop: "/images/cteWorkshop.jpg",
  staffHelpingStudent: "/images/staffHelpingStudent.jpeg",
  gym: "/images/gym.jpg",
  soccer: "/images/soccer.jpg",
  track: "/images/track.jpg",
  boardRoom: "/images/boardRoom.jpg",
  playground: "/images/playground.jpg",
};

async function main() {
  await db.contactMessage.deleteMany();
  await db.jobPosting.deleteMany();
  await db.announcement.deleteMany();
  await db.staffMember.deleteMany();
  await db.event.deleteMany();
  await db.newsArticle.deleteMany();

  // ---------- Announcements ----------
  await db.announcement.createMany({
    data: [
      { text: "Winter Recess: December 23, 2026 - January 1, 2027. Classes resume Monday, January 4, 2027.", active: true },
      { text: "Kindergarten Registration for the 2027-28 school year opens February 2, 2027.", href: "#/enrollment", active: true },
      { text: "The Eagles Football team captured the District 4-AAAA title on Nov. 13. State playoff information will be posted as it becomes available.", href: "#/athletics", active: true },
      { text: "CGAHS Commencement for the Class of 2027 is scheduled for Friday, May 21, 2027 at Eagle Stadium.", active: true },
      { text: "The next School Board Work Session is Tuesday, December 15, 2026 at 7:00 PM in the Administration Board Room.", href: "#/board", active: true },
    ],
  });

  // ---------- News ----------
  const news = [
    {
      slug: "football-captures-district-title",
      title: "Eagles Football Captures District 4-AAAA Championship",
      excerpt:
        "Behind a career night from quarterback Caden Miller, the Cedar Grove Area High School Eagles defeated the Milton Area Panthers 28-21 on Friday to claim the program's first district title since 2016.",
      category: "Athletics",
      image: IMG.stadium,
      author: "CGASD Athletics Department",
      date: new Date("2026-11-13T22:30:00"),
      featured: true,
      body: `CEDAR GROVE, Pa. — Under the lights at Eagle Stadium on Friday night, the Cedar Grove Area High School Eagles football team completed a perfect district run, defeating the Milton Area Panthers 28-21 to capture the PIAA District 4 Class AAAA championship.

The Eagles (11-1) opened the scoring midway through the first quarter when senior quarterback Caden Miller connected with tight end Jalen Reeves on a 14-yard strike. Milton answered twice in the second quarter, but a 41-yard field goal from kicker Mateo Delgado as time expired in the first half sent the teams into the locker room tied at 14.

"We talked all week about composure," said head coach Tom Kowalick, now in his tenth season. "These seniors have set a standard for this program, and tonight they refused to let go of it."

Miller finished 19-of-26 for 247 yards and two touchdowns, adding 63 rushing yards. The game-sealing play came with 1:52 remaining, when linebacker Evan Torres intercepted a pass at the Eagles' 8-yard line.

The championship is the program's first since 2016. Cedar Grove will advance to the PIAA Class AAAA state playoffs, hosting the District 2 runner-up next Saturday, November 21, at 7:00 PM at Eagle Stadium. Tickets will be available through the athletics office and online at the district's GoFan page beginning Tuesday at noon.

The athletics department reminds spectators that district passes are not valid for PIAA playoff contests and that clear-bag procedures will be in effect.`,
    },
    {
      slug: "board-approves-2027-28-calendar",
      title: "School Board Approves 2027-28 Instructional Calendar",
      excerpt:
        "The Board of School Directors voted 8-1 Tuesday night to adopt next year's instructional calendar, which includes a full week of Winter Recess, a February in-service day, and a June 10 last student day.",
      category: "School Board",
      image: IMG.hero,
      author: "Office of the Superintendent",
      date: new Date("2026-11-17T18:45:00"),
      featured: true,
      body: `CEDAR GROVE, Pa. — The Cedar Grove Area School District Board of School Directors has approved the instructional calendar for the 2027-28 school year following a month of public comment and two revisions proposed by the district's Calendar Advisory Committee.

Under the adopted calendar, the first student day will be Tuesday, September 7, 2027, with teacher in-service days held August 25-27. Winter Recess will run from December 24 through January 1, and Spring Recess is scheduled for March 27-31, 2028.

The calendar preserves 181 instructional days and includes six built-in snow make-up days, the first of which is February 16, 2028. Additional make-up days, if needed, will be taken from the Spring Recess beginning March 27.

Board members debated the placement of the high school's midyear final exams, which will conclude January 21, 2028, before the semester change on January 24, 2028.

"I appreciate the committee's work balancing the instructional needs of our students with the realities of our region's weather," said Board President Ellen Vozza. "Families can now plan their year with confidence."

The full 2027-28 calendar, including early dismissal days and grading windows, is available on the district website and will be mailed to all district households with the January issue of the Cedar Grove Citizen newsletter.`,
    },
    {
      slug: "national-merit-semifinalist",
      title: "CGAHS Senior Named National Merit Semifinalist",
      excerpt:
        "High school senior Priya Raghavan is one of approximately 16,000 students nationwide to earn Semifinalist standing in the 2027 National Merit Scholarship Program.",
      category: "Academics",
      image: IMG.science,
      author: "CGAHS Counseling Office",
      date: new Date("2026-11-11T09:15:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Cedar Grove Area High School is proud to announce that senior Priya Raghavan has been named a Semifinalist in the 2027 National Merit Scholarship Program, placing her among approximately 16,000 academically talented high school seniors nationwide.

Priya earned the distinction by scoring in the top one percent of Pennsylvania students on the 2025 Preliminary SAT/National Merit Scholarship Qualifying Test (PSAT/NMSQT). She carries a 4.31 weighted GPA while serving as president of the Science National Honor Society and captain of the district's Scholastic Scrimmage team.

"Priya represents the very best of Cedar Grove," said principal Gregory Marsh. "Her curiosity is matched only by her generosity in the classroom — she tutors underclassmen in calculus every Wednesday morning."

To advance to Finalist standing, Priya must complete a detailed scholarship application, maintain an outstanding academic record, and earn qualifying SAT scores. Finalists will be announced in February, and roughly half of all Finalists will win a National Merit Scholarship.

Priya intends to study biomedical engineering and lists Case Western Reserve, Carnegie Mellon, and the University of Pittsburgh among her prospective schools. She is the daughter of Suresh and Anjali Raghavan of Chestnut Township.

The counseling office will host a National Merit information session for juniors and families on Thursday, December 3, at 6:30 PM in the high school LGI room.`,
    },
    {
      slug: "stem-wing-groundbreaking",
      title: "Groundbreaking Set for New STEM Wing at Cedar Grove Middle School",
      excerpt:
        "Construction begins this month on a 24,000-square-foot STEM wing featuring three laboratory classrooms, a fabrication lab, and expanded band facilities, funded by the district's capital plan approved in 2024.",
      category: "District",
      image: IMG.ms,
      author: "CGASD Communications",
      date: new Date("2026-10-27T14:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The district will break ground on a new STEM wing at Cedar Grove Middle School during a public ceremony on Thursday, November 5, at 4:00 PM. The community is invited to attend.

The 24,000-square-foot addition will house three project-based laboratory classrooms, a fabrication lab with 3D printers, laser cutters, and hand tools, two collaborative breakout rooms, and expanded storage for the middle school band program. A reconfigured main entrance will also improve visitor screening and accessibility.

The project is the first major capital investment funded under the $32.4 million capital plan the Board adopted in May 2024, and is expected to be completed in time for the start of the 2027-28 school year. No tax increase is associated with the project; the work is financed through the district's capital reserve fund and a 15-year qualified zone academy bond.

"Middle school is exactly the moment when students decide whether science and design are 'for them,'" said middle school principal Dr. Samuel Okafor. "This wing gives every sixth grader in Cedar Grove the chance to build something real, with their hands, in their own school."

During construction, the sixth-grade wing will relocate temporarily to the former Chestnut Elementary building, which the district has maintained as swing space. Bus routes affected by the relocation will be communicated directly to families in November.`,
    },
    {
      slug: "music-program-national-recognition",
      title: "District Music Program Earns 'Best Communities' Designation for 12th Year",
      excerpt:
        "The NAMM Foundation has again named Cedar Grove Area SD among its Best Communities for Music Education, recognizing the district's instrumental, choral, and general music offerings from kindergarten through graduation.",
      category: "Arts",
      image: IMG.theater,
      author: "CGASD Communications",
      date: new Date("2026-11-20T11:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — For the twelfth consecutive year, the National Association of Music Merchants (NAMM) Foundation has named the Cedar Grove Area School District to its list of "Best Communities for Music Education," an honor recognizing outstanding efforts by teachers, administrators, parents, and community leaders who emphasize access to music learning.

The designation surveys districts across the country on funding, graduation requirements, music class participation, instruction time, facilities, and community music-making programs. Cedar Grove was one of 1,002 districts nationwide — and one of just 64 in Pennsylvania — to receive the 2027 designation.

From full-day kindergarten music to the high school's four curricular ensembles, jazz program, and extracurricular marching band, music education in Cedar Grove reaches nearly every student. This fall, 71 percent of middle school students participate in at least one music offering.

District music coordinator Angela Petrelli credited the community's long-standing support: "Twelve years in a row is a reflection of families who show up to concerts, a board that funds instruments, and teachers who treat every fourth-grade flutist like a professional."

The winter concert season opens December 8 with the Willow Lane grades K-2 holiday choral concert, followed by Fox Meadow on December 10 and the combined middle school bands and chorus on December 17. All performances are free and open to the public.`,
    },
    {
      slug: "superintendent-announces-retirement",
      title: "Superintendent Dr. Whitfield Announces Retirement Effective June 2027",
      excerpt:
        "After 18 years in the district — the last six as superintendent — Dr. Alan Whitfield informed the Board that he will retire at the conclusion of the 2026-27 school year.",
      category: "District",
      image: IMG.classroom,
      author: "Office of the Superintendent",
      date: new Date("2026-10-13T17:30:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Dr. Alan Whitfield, superintendent of the Cedar Grove Area School District, announced his retirement at Tuesday night's board meeting, effective June 30, 2027.

Whitfield came to Cedar Grove in 2008 as principal of Cedar Grove Area High School, later serving as assistant superintendent before assuming the district's top role in 2020. Across his tenure, the district launched its 1:1 device program, expanded full-day kindergarten to both elementary schools, and completed major renovations to Eagle Stadium and the high school auditorium.

"Serving the families of this community has been the privilege of my professional life," Whitfield told the board. "We have built something durable here — a district where a child who arrives in kindergarten at Willow Lane can graduate from the high school having been known, challenged, and cared for at every step."

Board President Ellen Vozza thanked Whitfield for his service and announced that the Board will formally begin a superintendent search in January. Community input sessions on the qualities the district should seek in its next leader will be held in February.

Whitfield and his wife, a retired district reading specialist, plan to remain in Cedar Grove.`,
    },
    {
      slug: "willow-lane-one-school-one-book",
      title: "Willow Lane Celebrates 10th Year of 'One School, One Book'",
      excerpt:
        "Every Willow Lane family received a copy of 'The One and Only Ivan' this month as the elementary school's beloved all-school reading program marked a decade.",
      category: "Schools",
      image: IMG.library,
      author: "Willow Lane Elementary",
      date: new Date("2026-11-06T13:20:00"),
      featured: false,
      body: `WILLOW LANE — For the tenth consecutive fall, every student at Willow Lane Elementary School — and every family — opened the same book on the same night.

This year's selection, Katherine Applegate's "The One and Only Ivan," was revealed to students during a Monday morning assembly featuring guest readers from the high school football team and the Cedar Grove Public Library. Families received a copy, a reading schedule, and discussion questions in English and Spanish.

"One School, One Book turns reading into a community event," said principal Denise Caldwell. "Our bus drivers quote the book. Our cafeteria staff ask second graders about gorilla habitats. That's the magic."

The program culminates December 18 with a family literacy night featuring puppet shows, trivia, and a visit from the library's mobile unit. Each classroom will also decorate a door inspired by a chapter, a Willow Lane tradition.

The program is funded through the Willow Lane PTO and a grant from the Cedar Grove Community Foundation, which has supported the initiative since its founding in 2016.`,
    },
    {
      slug: "hs-theater-our-town",
      title: "CGAHS Theater Presents Thornton Wilder's 'Our Town' November 19-21",
      excerpt:
        "The fall mainstage production runs three evenings in the high school auditorium. Tickets are $8 for adults and $5 for students and seniors.",
      category: "Arts",
      image: IMG.theater,
      author: "CGAHS Drama Club",
      date: new Date("2026-10-29T16:45:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The Cedar Grove Area High School Theater Program will present Thornton Wilder's Pulitzer Prize-winning play "Our Town" on Thursday, Friday, and Saturday, November 19-21, at 7:00 PM in the high school auditorium.

Directed by theater director and English teacher Molly Scanlan, the production features a cast of 24 students and a stage crew of 11. Senior Evelyn Marsh leads the company as the Stage Manager, joined by juniors Theo Barnes (George Gibbs) and Adaora Nwosu (Emily Webb).

"'Our Town' is deceptively simple," Scanlan said. "It asks our students — and our audience — to notice the ordinary. After 25 years of teaching, I still cry in Act III every time."

Tickets are available at the door ($8 adults, $5 students and seniors) and online through the district box office. Thursday's performance is Community Night, with free admission for district residents 65 and older.

The spring musical, "Into the Woods," will be announced at the December 15 board work session, with auditions scheduled for January.`,
    },
    {
      slug: "parent-portal-launch",
      title: "District Launches Upgraded Family Portal for Grades, Attendance, and Messaging",
      excerpt:
        "The new Family Portal replaces the former parent access system and provides a single sign-in for report cards, transportation details, cafeteria balances, and district messages.",
      category: "District",
      image: IMG.computers,
      author: "CGASD Technology Department",
      date: new Date("2026-09-02T10:10:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Families across the district now have access to a single, upgraded Family Portal that consolidates report cards, attendance, transportation information, cafeteria balances, and school messaging in one place.

The portal replaces the district's previous parent access system, which had been in place since 2017. All family accounts were migrated automatically using the primary email address on file; families who did not receive activation instructions should contact their child's school office.

Key features include real-time attendance notifications, in-app translation in five languages, direct teacher messaging for grades 6-12, and mobile pickup authorization for elementary dismissal changes submitted before 1:30 PM.

"Our old systems asked families to keep track of five different logins," said technology director Priyanka Shah. "The new portal is one login, one place, with the information that matters most."

Tutorials in English and Spanish are posted on the Parents page, and each school will offer drop-in help sessions during open house weeks. The district help desk can be reached at portalhelp@cgasd.org or (570) 555-0126, weekdays 7:30 AM to 4:00 PM.`,
    },
    {
      slug: "boys-soccer-ntl-champions",
      title: "Boys Soccer Clinches Northern Tier League Title",
      excerpt:
        "The Eagles boys soccer team finished league play 10-1-2 to claim the Northern Tier League championship, the program's first league title since 2019.",
      category: "Athletics",
      image: IMG.soccer,
      author: "CGASD Athletics Department",
      date: new Date("2026-10-24T19:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The Cedar Grove Area High School boys soccer team defeated Williamson 4-0 on Saturday morning to secure the Northern Tier League championship, finishing league play 10-1-2 overall.\n\nSenior striker Logan Dietrich scored twice in the first half, giving him a team-leading 19 goals on the season, and senior keeper Owen Haberle recorded his ninth shutout of the fall.\n\n\"This group set a standard of how we want to play — together, all 80 minutes,\" said head coach Jill Vandermolen, whose program earned its first league crown since 2019. \"We've been building toward this for three years.\"\n\nThe Eagles earned the No. 2 seed in the PIAA District 4 Class AA tournament and will host a first-round playoff match on Tuesday, November 3, at 6:00 PM. Admission is $6; district activity passes are not valid for postseason contests.`,
    },
    {
      slug: "board-briefs-october",
      title: "Board Briefs: October Regular Meeting Summary",
      excerpt:
        "A monthly summary of actions taken by the Board of School Directors, including the transportation contract renewal, the 2026-27 audit engagement, and three personnel items.",
      category: "School Board",
      image: IMG.boardRoom,
      author: "Office of the Board Secretary",
      date: new Date("2026-10-16T08:30:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The Board of School Directors convened in regular session on Tuesday, October 13, 2026. All eight members present. The following is a summary of principal actions; complete minutes are posted following Board approval.\n\nPERSONNEL — The Board approved a field trip overnight itinerary for the FFA National Convention in Indianapolis (four staff chaperones, 22 students), the appointment of Bill Reino as head varsity wrestling coach, and the resignation of cafeteria worker L. Newman effective October 30, with thanks for eleven years of service.\n\nBUSINESS — Renewal of the district's pupil transportation contract with Cedar Grove Transit, Inc. for the 2027-28 and 2027-29 school years at a 3.1% rate adjustment, consistent with the Act 37 index. The Board also engaged the firm of Zelenak & Sluzis, CPAs for the FY2026-27 audit.\n\nCURRICULUM — Approved the second reading of the revised Program of Studies for 2027-28, including the new \"Data Science I\" elective at the high school.\n\nPOLICY — Policy 246 (School Tobacco and Vaping Devices) adopted as revised. First reading of Policy 815 (Acceptable Use) is scheduled for the January meeting.\n\nThe next regular meeting is Tuesday, November 10, at 7:00 PM. Public comment procedures appear on each posted agenda.`,
    },
    {
      slug: "free-breakfast-expansion",
      title: "District Expands Free Breakfast to All Elementary Students",
      excerpt:
        "Beginning November 2, every K-5 student may receive a complete breakfast at no charge under the federal Community Eligibility Provision adopted districtwide.",
      category: "District",
      image: IMG.cafeteria,
      author: "Food & Nutrition Services",
      date: new Date("2026-10-06T12:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The Food & Nutrition Services department announced that universal free breakfast will be offered to every elementary student beginning Monday, November 2, 2026.\n\nThe expansion is made possible through the federal Community Eligibility Provision (CEP), which allows high-need districts to serve free meals without collecting household applications. Willow Lane and Fox Meadow will each serve breakfast from 8:20 to 8:45 AM daily; students may also pick up a \"grab-and-go\" breakfast bag at the bus drop-off doors.\n\n\"A student who is hungry cannot read, cannot compute, cannot think clearly,\" said food service director Sandra Ruiz. \"This takes one more worry off of families — and off of teachers.\"\n\nLunch remains $2.75 at the elementary schools and $3.00 at the middle and high school. Families may still set up CafER balances and spending limits through the Family Portal. Menus for December are posted on the district Food Services page and sent home with elementary students monthly.\n\nFamilies with questions about meal accounts or dietary accommodations may contact the food service office at (570) 555-0107 or meals@cgasd.org.`,
    },
    {
      slug: "ffa-soil-judging-state",
      title: "FFA Soil Judging Team Places Third at State Competition",
      excerpt:
        "The Cedar Grove FFA chapter earned a third-place team finish at the Pennsylvania FFA Soil Judging Career Development Event, with senior Wyatt Koch earning a top-five individual ribbon.",
      category: "Schools",
      image: IMG.cteWorkshop,
      author: "Cedar Grove FFA Chapter",
      date: new Date("2026-10-20T15:30:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The Cedar Grove FFA chapter's soil judging team placed third among 42 teams at the Pennsylvania FFA Soil Judging Career Development Event held earlier this month in Centre County.\n\nTeam members evaluated four field pits for texture, structure, drainage, slope, and land-use capability, then defended their recommendations before a panel of USDA judges. Senior Wyatt Koch earned a fifth-place individual ribbon out of 210 competitors.\n\n\"These students read land the way an accountant reads a ledger,\" said agricultural science teacher and FFA advisor Bruce Tolliver. \"That skill came home to Cedar Grove farms this fall — literally.\"\n\nThe chapter will compete next at the state FFA leadership workshops in January and plans to send seven delegates to the Agricultural Career Fair at Penn State in February. Any district student in grades 7-12 interested in joining FFA may contact Mr. Tolliver in Room 214 of the high school ag wing.`,
    },
    {
      slug: "teacher-of-year-lindstrom",
      title: "Mr. Lindstrom Named Bradford County Teacher of the Year",
      excerpt:
        "High school social studies teacher James Lindstrom received the county honor at the annual education banquet, recognized for his civic engagement projects and mock trial program.",
      category: "District",
      image: IMG.classroom,
      author: "CGASD Communications",
      date: new Date("2026-11-05T17:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — James Lindstrom, who teaches AP United States Government and civics at Cedar Grove Area High School, has been named the 2026 Bradford County Teacher of the Year by the county education consortium.\n\nLindstrom, in his 17th year at Cedar Grove, was recognized for his \"Hometown Civics\" unit, in which students research a real borough or township problem, interview local officials, and present proposals to the governing body. Last year's class proposals led the Borough of Cedar Grove to adopt a crosswalk safety study at Second and Orchard Streets.\n\n\"You can't teach civic responsibility from a worksheet,\" Lindstrom told the banquet audience of 240. \"You teach it by handing a ninth grader a microphone in front of the borough council.\"\n\nHe also advises the National Honor Society chapter and coaches the district's mock trial team, which reached the county semifinals in March. Lindstrom becomes the district's first county honoree since 2018.`,
    },
    {
      slug: "veterans-day-assembly-31st",
      title: "31st Annual Veterans Day Assembly Honors Local Service Members",
      excerpt:
        "More than 90 veterans and active service members attended the high school's annual assembly, the longest-running Veterans Day program in the county.",
      category: "Community",
      image: IMG.hs,
      author: "CGAHS Student Council",
      date: new Date("2026-11-11T09:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Ninety-one veterans and active-duty service members filled the Cedar Grove Area High School auditorium on Tuesday for the school's 31st annual Veterans Day assembly — a program begun in 1995 by retired history teacher Gene Hartman and continued by students every year since.\n\nThe high school choir performed \"America the Beautiful,\" the marching band played the armed forces medley, and student council officers presented the traditional gold star remembrance for the five Cedar Grove graduates killed in action since World War II. This year's keynote speaker was Command Sergeant Major (Ret.) Alice Brenner, a 1989 CGAHS graduate who served 28 years in the Army.\n\n\"When I left this auditorium in 1989, I didn't know what this community had planted in me,\" Brenner said. \"It was this. It was you.\"\n\nFollowing the assembly, veterans were hosted for lunch by the Family & Consumer Sciences department. The middle school held its own flag ceremony at 9:45 AM, and both elementary schools held hallway \"walk of honor\" programs.`,
    },
    {
      slug: "honor-roll-q1-2026-27",
      title: "First Quarter Honor Rolls Released for Grades 6-12",
      excerpt:
        "A total of 712 middle and high school students earned distinguished, high, or regular honors for the first quarter of the 2026-27 school year.",
      category: "Schools",
      image: IMG.library,
      author: "CGASD Communications",
      date: new Date("2026-11-24T10:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The district has released first-quarter honor rolls for Cedar Grove Middle School and Cedar Grove Area High School. A total of 712 students earned honor roll standing:\n\nDISTINGUISHED HONORS (3.8 and above) — 268 students\nHIGH HONORS (3.5 to 3.79) — 214 students\nHONORS (3.0 to 3.49) — 230 students\n\nPrinted honor rolls are posted in each building's main lobby and available in the Family Portal under the \"Documents\" tab. Families who prefer not to have their student's name published in the Cedar Grove Citizen may opt out through the portal settings.\n\nThe district congratulates all students recognized, and reminds families that the second quarter closes January 22, 2027.`,
    },
    {
      slug: "robotics-state-finals",
      title: "FIRST Tech Challenge Team Advances to State Championship",
      excerpt:
        "Team 14192 'Grove Gears' earned the second-seed alliance captain role at the regional tournament and will compete at the Pennsylvania FTC Championship in February.",
      category: "Academics",
      image: IMG.computers,
      author: "CGMS STEM Program",
      date: new Date("2026-12-01T13:45:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Grove Gears, the district's FIRST Tech Challenge robotics team, captured the Inspire Award runner-up trophy and an alliance captain berth at the Northeast Pennsylvania regional tournament, qualifying the team for the Pennsylvania FTC State Championship on February 20, 2027 at Millersville University.\n\nThe 14-member team, drawn from grades 7-10, spent nine weeks designing, machining, and programming a robot to complete this season's \"DECODE\" challenge, which requires autonomous artifact scoring and a suspended endgame climb.\n\n\"Our drive code is the best in the region and everyone knows it,\" said eighth-grade programmer Noor Haddad. \"Our robot literally climbs the rig faster than the sheet says is possible. We checked the math twice.\"\n\nThe team meets Tuesdays and Thursdays in the new CGMS fabrication lab and is coached by STEM teacher Rachel Zavada and mentor engineer Dennis Kowalski of Cedar Grove Transit. Local businesses interested in sponsoring the state championship travel may contact the STEM office.`,
    },
    {
      slug: "wrestling-season-preview",
      title: "Eagles Wrestling Opens Season Under New Head Coach Reino",
      excerpt:
        "Long-time assistant Bill Reino takes over the varsity program as wrestling opens December 6 against Athens. Four returning district place-winners anchor the lineup.",
      category: "Athletics",
      image: IMG.gym,
      author: "CGASD Athletics Department",
      date: new Date("2026-11-30T14:30:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Cedar Grove Area High School wrestling opens its 2026-27 season on Saturday, December 6, at the Athens Invitational, the first varsity season under head coach Bill Reino, approved by the Board in October after 11 seasons as an assistant.\n\nThe Eagles return four district place-winners, including junior Mason Kehler (19-6 at 139 pounds last season) and senior captain Cole Barnes (28-8 at 152). The program graduated three seniors from last year's 14-9 squad.\n\n\"We're going to be disciplined and we're going to be in shape,\" Reino said. \"The rest takes care of itself by February.\"\n\nThe home opener is Wednesday, December 9, versus Towanda in the HS gymnasium at 7:00 PM. Admission is $5 for adults and $3 for students; season passes are available through the athletics office. Full schedules for all 26 winter teams are posted on the Athletics page.`,
    },
    {
      slug: "senior-service-hours-milestone",
      title: "Class of 2027 Logs 9,000 Community Service Hours",
      excerpt:
        "Members of the graduating class have recorded more than 9,000 volunteer hours through the district's service-learning requirement — three months ahead of graduation.",
      category: "Community",
      image: IMG.graduation,
      author: "CGAHS Counseling Office",
      date: new Date("2026-11-30T16:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — Members of the Cedar Grove Area High School Class of 2027 have collectively logged 9,042 verified community service hours, crossing the class milestone three months before commencement.\n\nSince 2009, district students have completed a 24-hour service-learning requirement for graduation, tracked through the counseling office. This year's seniors are on pace to finish with more than 11,000 hours, which would be the most in program history.\n\nTop placements include the Cedar Grove Food Pantry (1,310 hours), Bradford-Sullivan Chapter of the American Red Cross (890 hours), the borough's youth soccer league (640 hours), and the Cedar Grove Public Library summer program (510 hours).\n\n\"Our students don't serve because a form says so,\" said counselor Alicia Grant. \"They serve because this is home.\" Seniors who have not yet completed the requirement should see their counselor before the February 12 deadline.`,
    },
    {
      slug: "december-newsletter",
      title: "December 'Cedar Grove Citizen' Newsletter Now Available",
      excerpt:
        "The December issue features the district title run, the STEM wing groundbreaking photo essay, meal program changes, and the full winter concert calendar.",
      category: "Community",
      image: IMG.hero,
      author: "CGASD Communications",
      date: new Date("2026-12-03T09:00:00"),
      featured: false,
      body: `CEDAR GROVE, Pa. — The December 2026 issue of the Cedar Grove Citizen, the district's community newsletter, is now available online and was mailed this week to all households in the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships.\n\nThis issue includes:\n\n- Coverage of the Eagles' District 4-AAAA football championship\n- A photo essay on the CGMS STEM wing groundbreaking\n- An interview with retiring Superintendent Dr. Alan Whitfield\n- December cafeteria menus and the new free breakfast program\n- The complete winter concert and athletic calendars\n- 2027-28 budget workshop notices\n\nPrint copies are available at the district office, both borough banks, the Cedar Grove Public Library, and each school's main office. Residents with items for the February issue may submit them to communications@cgasd.org by January 15.`,
    },
  ];

  for (const n of news) await db.newsArticle.create({ data: n });
  const ev = (
    title: string,
    description: string,
    date: string,
    time: string,
    location: string,
    category: string,
    building: string
  ) => ({ title, description, date: new Date(date), time, location, category, building });

  const events = [
    ev("School Board Reorganization Meeting", "Annual reorganization to elect board officers, followed by the regular December meeting. Public comment at 7:15 PM.", "2026-12-01", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("HS Jazz Band Winter Coffee House", "An evening of standards and student arrangements. Free admission; refreshments provided by the Music Boosters.", "2026-12-04", "7:00 PM", "High School Auditorium Lobby", "Arts", "Cedar Grove Area High School"),
    ev("Willow Lane Grades K-2 Holiday Choral Concert", "Our youngest singers share seasonal favorites. Doors open at 6:00 PM; seating is first come, first served.", "2026-12-08", "6:30 PM", "Willow Lane Gymnasium", "Arts", "Willow Lane Elementary"),
    ev("Fox Meadow Winter Concert", "Grades 3-5 chorus, beginning strings, and the Fox Meadow Drum Circle perform.", "2026-12-10", "7:00 PM", "Fox Meadow Cafetorium", "Arts", "Fox Meadow Elementary"),
    ev("Middle School Winter Band & Chorus Concert", "Featuring the sixth-grade band, seventh/eighth-grade band, and the Middle School Select Chorus.", "2026-12-17", "7:00 PM", "CGMS Auditorium", "Arts", "Cedar Grove Middle School"),
    ev("School Board Work Session", "Agenda: 2027-28 preliminary budget introduction and STEM wing construction update.", "2026-12-15", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("Winter Recess - Schools Closed", "All district buildings closed to students. Administrative offices closed Dec. 24-25 and Jan. 1.", "2026-12-23", "All Day", "Districtwide", "District", "All Schools"),
    ev("Classes Resume", "Welcome back! Second quarter continues through January 22.", "2027-01-04", "Regular Schedule", "Districtwide", "District", "All Schools"),
    ev("School Board Regular Meeting", "December organizational items ratified; first reading of Policy 815 (Acceptable Use) revision.", "2027-01-12", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("CGMS Spelling Bee Finals", "Classroom champions compete for the district's Scripps regional berth. Families welcome.", "2027-01-13", "3:30 PM", "CGMS LGI", "Academic", "Cedar Grove Middle School"),
    ev("Martin Luther King Jr. Day - Day of Service", "No school for students. Volunteer opportunities coordinated through the Community Relations office.", "2027-01-18", "All Day", "Various Locations", "Community", "Districtwide"),
    ev("HS Midyear Exams", "January 20-22. Half days for grades 9-12; see exam schedule in the Family Portal.", "2027-01-20", "7:50 AM", "Cedar Grove Area High School", "Academic", "Cedar Grove Area High School"),
    ev("Kindergarten Registration Opens (2027-28)", "Online registration for children turning five before September 1, 2027. Appointments fill quickly.", "2027-02-02", "8:00 AM", "Online & School Offices", "Enrollment", "District Office"),
    ev("Teacher In-Service - No School for Students", "Act 80 day. Offices open.", "2027-02-12", "All Day", "Districtwide", "District", "All Schools"),
    ev("CGAHS Science & Engineering Fair", "Over 140 projects on display; public viewing from 5:00-7:30 PM. Awards ceremony at 7:30 PM.", "2027-03-04", "5:00 PM", "HS Gymnasium", "Academic", "Cedar Grove Area High School"),
    ev("District Art Show Opening Reception", "Student work from all four schools, curated by the district art department.", "2027-03-18", "6:00 PM", "HS Auditorium Lobby", "Arts", "Cedar Grove Area High School"),
    ev("Spring Musical: 'Into the Woods'", "The CGAHS Theater Program presents Stephen Sondheim's musical. April 23-25; tickets $10/$7.", "2027-04-23", "7:00 PM", "HS Auditorium", "Arts", "Cedar Grove Area High School"),
    ev("Commencement - Class of 2027", "Doors open at 5:30 PM. Each graduate receives six tickets; streaming available on the district channel.", "2027-05-21", "6:30 PM", "Eagle Stadium", "District", "Cedar Grove Area High School"),
    ev("NHS Holiday Toy Drive Begins", "Donation boxes in all four main offices through December 18; benefiting the Cedar Grove Fire Company toy program.", "2026-12-01", "All Day", "All Schools", "Community", "Districtwide"),
    ev("SAT Administration (CGAHS Test Center)", "Pre-registered juniors and seniors. Doors close at 7:50 AM; bring admission ticket and photo ID.", "2026-12-12", "7:45 AM", "Cedar Grove Area High School", "Academic", "Cedar Grove Area High School"),
    ev("Wrestling Home Opener vs. Towanda", "Varsity and JV. Adult $5 / student $3; CGASD staff free with ID.", "2026-12-09", "7:00 PM", "CGAHS Gymnasium", "Athletics", "Cedar Grove Area High School"),
    ev("Willow Lane PTO Meeting", "Agenda: family literacy night planning and spring book fair. Free childcare provided.", "2026-12-14", "6:30 PM", "Willow Lane Library", "Community", "Willow Lane Elementary"),
    ev("Elementary Winter Classroom Parties", "Grade-level parties 2:00-3:15 PM. Visitors must pre-register through the Family Portal.", "2026-12-22", "2:00 PM", "Willow Lane & Fox Meadow", "Schools", "Elementary Schools"),
    ev("Fox Meadow PTO Book Fair", "Family shopping night Tuesday until 7:30 PM. Proceeds support the Fox Meadow library.", "2027-01-06", "8:00 AM", "Fox Meadow Library", "Community", "Fox Meadow Elementary"),
    ev("Eighth Grade High School Planning Night", "Counselors present course selection, graduation requirements, and career pathways to current eighth graders and families.", "2027-01-15", "6:30 PM", "CGMS Auditorium", "Academic", "Cedar Grove Middle School"),
    ev("End of Second Quarter", "Grades close at 3:00 PM. Report cards issued January 27 through the Family Portal.", "2027-01-22", "3:00 PM", "Districtwide", "Academic", "All Schools"),
    ev("Report Cards Issued", "Second-quarter report cards available in the Family Portal after 3:00 PM. Paper copies by request.", "2027-01-27", "3:00 PM", "Online", "Academic", "Districtwide"),
    ev("FAFSA Completion Night", "One-on-one help completing the FAFSA with PHEAA representatives. Bring 2025 tax documents; Spanish interpretation available.", "2027-02-04", "6:00 PM", "CGAHS Library Lab", "Community", "Cedar Grove Area High School"),
    ev("School Board Regular Meeting", "Agenda: second reading of Policy 815 (Acceptable Use), athletics participation fees review.", "2027-02-09", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("Presidents Day - No School", "Act 80 in-service day for staff; offices open.", "2027-02-15", "All Day", "Districtwide", "District", "All Schools"),
    ev("PA FTC State Championship", "Grove Gears robotics competes at Millersville University. Live stream on the district channel.", "2027-02-20", "8:00 AM", "Millersville University", "Academic", "Cedar Grove Middle School"),
    ev("Middle School Winter Dance", "Grades 6-8, 6:30-8:30 PM. Tickets $5 in advance; student IDs required.", "2027-02-26", "6:30 PM", "CGMS Cafetorium", "Schools", "Cedar Grove Middle School"),
    ev("School Board Regular Meeting", "Agenda: preliminary 2027-28 budget presentation and athletics participation fees review.", "2027-03-09", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("SAT Administration (CGAHS Test Center)", "Spring administration. Register at sat.org; school code 394272.", "2027-03-13", "7:45 AM", "Cedar Grove Area High School", "Academic", "Cedar Grove Area High School"),
    ev("PSSA English Language Arts Window (Grades 3-8)", "Assessment window April 12-16. Make-ups April 19-23. Please schedule appointments outside testing mornings.", "2027-04-12", "9:00 AM", "Elementary & Middle Schools", "Academic", "All Schools"),
    ev("School Board Work Session", "Agenda: final 2027-28 budget review and STEM wing construction update.", "2027-04-06", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("PSSA Mathematics & Science Window", "Math grades 3-8, April 19-23; Science grades 4 and 8, April 26-30.", "2027-04-19", "9:00 AM", "Elementary & Middle Schools", "Academic", "All Schools"),
    ev("Spring Recess - Schools Closed", "No school for students April 2-9. Offices closed April 2 and 9.", "2027-04-02", "All Day", "Districtwide", "District", "All Schools"),
    ev("AP Examinations Begin", "May 3-14: US Government, Biology, English Literature, Calculus AB, Statistics, and Environmental Science.", "2027-05-03", "8:00 AM", "Cedar Grove Area High School", "Academic", "Cedar Grove Area High School"),
    ev("Keystone Exam Window", "Literature, Algebra I, and Biology. All students currently enrolled in the associated courses test.", "2027-05-12", "8:00 AM", "Cedar Grove Area High School", "Academic", "Cedar Grove Area High School"),
    ev("Junior-Senior Prom", "Theme: 'Moonlight on the Canal.' Grand march at 5:30 PM in the auditorium; doors close at 8:00 PM.", "2027-05-08", "6:00 PM", "Heritage Hall, Troy", "Schools", "Cedar Grove Area High School"),
    ev("School Board Regular Meeting & Final Budget Adoption", "Final 2027-28 General Fund budget adopted; tax levy resolution.", "2027-05-13", "7:00 PM", "Administration Board Room", "School Board", "District Office"),
    ev("NHS Induction Ceremony", "Forty-one new members to be inducted. Reception follows in the cafeteria.", "2027-04-29", "7:00 PM", "CGAHS Auditorium", "Academic", "Cedar Grove Area High School"),
    ev("Memorial Day - Schools Closed", "No school for students or staff.", "2027-05-31", "All Day", "Districtwide", "District", "All Schools"),
    ev("Last Student Day / Early Dismissal", "Fourth quarter ends. Dismissal: elementary 12:15 PM, middle/high 12:45 PM. Report cards June 14.", "2027-06-10", "12:15 PM", "Districtwide", "District", "All Schools"),
    ev("Cedar Grove FFA Chapter Banquet", "Annual awards banquet; chapter degree ceremonies and officer installation. RSVP by June 1.", "2027-06-12", "6:00 PM", "CGAHS Cafeteria", "Community", "Cedar Grove Area High School"),
  ];

  for (const e of events) await db.event.create({ data: e });

  // ---------- Staff ----------
  const st = (name: string, title: string, department: string, building: string, email: string, phone: string) => ({ name, title, department, building, email, phone });

  const staff = [
    st("Dr. Alan Whitfield", "Superintendent of Schools", "District Administration", "District Office", "awhitfield@cgasd.org", "(570) 555-0101"),
    st("Dr. Marlene Kowalski", "Assistant Superintendent", "District Administration", "District Office", "mkowalski@cgasd.org", "(570) 555-0102"),
    st("Robert Hollis", "Business Manager / Board Secretary", "Business Office", "District Office", "rhollis@cgasd.org", "(570) 555-0103"),
    st("Priyanka Shah", "Director of Technology", "Technology", "District Office", "pshah@cgasd.org", "(570) 555-0104"),
    st("Gina Ferraro", "Director of Curriculum & Instruction", "Curriculum & Instruction", "District Office", "gferraro@cgasd.org", "(570) 555-0105"),
    st("Marcus Bell", "Director of Special Education", "Special Education", "District Office", "mbell@cgasd.org", "(570) 555-0106"),
    st("Sandra Ruiz", "Director of Food Service", "Food Service", "District Office", "sruiz@cgasd.org", "(570) 555-0107"),
    st("Doug Ellsworth", "Transportation Coordinator", "Transportation", "Transportation Center", "dellsworth@cgasd.org", "(570) 555-0108"),
    st("Ellen Vozza", "Board President", "School Board", "District Office", "evozza@cgasd.org", "(570) 555-0109"),
    st("Gregory Marsh", "Principal", "Administration", "Cedar Grove Area High School", "gmarsh@cgasd.org", "(570) 555-0142"),
    st("Tanya Osei", "Assistant Principal", "Administration", "Cedar Grove Area High School", "tosei@cgasd.org", "(570) 555-0143"),
    st("David Krol", "Assistant Principal / Athletic Director", "Administration", "Cedar Grove Area High School", "dkrol@cgasd.org", "(570) 555-0144"),
    st("Karen Ostry", "Guidance Counselor (A-G)", "Counseling", "Cedar Grove Area High School", "kostry@cgasd.org", "(570) 555-0146"),
    st("James Phan", "Guidance Counselor (H-N)", "Counseling", "Cedar Grove Area High School", "jphan@cgasd.org", "(570) 555-0147"),
    st("Alicia Grant", "Guidance Counselor (O-Z)", "Counseling", "Cedar Grove Area High School", "agrant@cgasd.org", "(570) 555-0148"),
    st("Noreen Beckley", "School Nurse", "Health Services", "Cedar Grove Area High School", "nbeckley@cgasd.org", "(570) 555-0149"),
    st("Dr. Samuel Okafor", "Principal", "Administration", "Cedar Grove Middle School", "sokafor@cgasd.org", "(570) 555-0150"),
    st("Meredith Foust", "Assistant Principal", "Administration", "Cedar Grove Middle School", "mfoust@cgasd.org", "(570) 555-0151"),
    st("Ryan Callahan", "School Counselor", "Counseling", "Cedar Grove Middle School", "rcallahan@cgasd.org", "(570) 555-0152"),
    st("Denise Caldwell", "Principal", "Administration", "Willow Lane Elementary", "dcaldwell@cgasd.org", "(570) 555-0153"),
    st("Colin Murphy", "Assistant Principal", "Administration", "Willow Lane Elementary", "cmurphy@cgasd.org", "(570) 555-0154"),
    st("Beth Ann Torres", "School Counselor", "Counseling", "Willow Lane Elementary", "btorres@cgasd.org", "(570) 555-0155"),
    st("Andrea Whitcomb", "Principal", "Administration", "Fox Meadow Elementary", "awhitcomb@cgasd.org", "(570) 555-0156"),
    st("Lois Hendricks", "Office Manager", "Administrative Support", "Fox Meadow Elementary", "lhendricks@cgasd.org", "(570) 555-0157"),
    st("Debbie Simmons", "Registrar", "Administrative Support", "District Office", "dsimmons@cgasd.org", "(570) 555-0158"),
    st("Tom Kowalick", "Head Football Coach / PE Teacher", "Athletics", "Cedar Grove Area High School", "tkowalick@cgasd.org", "(570) 555-0159"),
    st("Jill Vandermolen", "Head Girls Soccer Coach", "Athletics", "Cedar Grove Area High School", "jvandermolen@cgasd.org", "(570) 555-0160"),
    st("Angela Petrelli", "District Music Coordinator", "Arts", "Cedar Grove Area High School", "apetrelli@cgasd.org", "(570) 555-0161"),
    st("Molly Scanlan", "Theater Director / English Teacher", "Arts", "Cedar Grove Area High School", "mscanlan@cgasd.org", "(570) 555-0162"),
    st("Victor Okafor", "Library Media Specialist", "Library Services", "Cedar Grove Middle School", "vokafor@cgasd.org", "(570) 555-0163"),
    st("Heather Yanchek", "School Psychologist", "Special Education", "District Office", "hyanchek@cgasd.org", "(570) 555-0164"),
    st("Renee DeWitt", "English Learner Program Teacher", "Curriculum & Instruction", "Fox Meadow Elementary", "rdewitt@cgasd.org", "(570) 555-0165"),
    st("Carl Nussbaum", "Buildings & Grounds Supervisor", "Operations", "Transportation Center", "cnussbaum@cgasd.org", "(570) 555-0166"),
    st("Monica Delgado", "Payroll / Benefits Specialist", "Business Office", "District Office", "mdelgado@cgasd.org", "(570) 555-0167"),
    st("James Lindstrom", "Social Studies Teacher / NHS Advisor", "Teaching Staff", "Cedar Grove Area High School", "jlindstrom@cgasd.org", "(570) 555-0170"),
    st("Eleanor Prusak", "English Teacher / Department Chair", "Teaching Staff", "Cedar Grove Area High School", "eprusak@cgasd.org", "(570) 555-0171"),
    st("Hassan Njie", "Mathematics Teacher", "Teaching Staff", "Cedar Grove Area High School", "hnjie@cgasd.org", "(570) 555-0172"),
    st("Dr. Priscilla Vaughn", "Science Teacher / Department Chair", "Teaching Staff", "Cedar Grove Area High School", "pvaughn@cgasd.org", "(570) 555-0173"),
    st("Bruce Tolliver", "Agricultural Science Teacher / FFA Advisor", "Teaching Staff", "Cedar Grove Area High School", "btolliver@cgasd.org", "(570) 555-0174"),
    st("Katie McAndrews", "Art Teacher", "Teaching Staff", "Cedar Grove Area High School", "kmcandrews@cgasd.org", "(570) 555-0175"),
    st("Scott Yanek", "Business & Computer Science Teacher", "Teaching Staff", "Cedar Grove Area High School", "syanek@cgasd.org", "(570) 555-0176"),
    st("Amy Rothrock", "Athletic Trainer", "Athletics", "Cedar Grove Area High School", "arothrock@cgasd.org", "(570) 555-0177"),
    st("Maureen Devlin", "Counseling Office Secretary", "Administrative Support", "Cedar Grove Area High School", "mdevlin@cgasd.org", "(570) 555-0178"),
    st("Patty Krimmel", "Attendance Secretary", "Administrative Support", "Cedar Grove Area High School", "pkrimmel@cgasd.org", "(570) 555-0179"),
    st("Frank Wesner", "Head Custodian", "Operations", "Cedar Grove Area High School", "fwesner@cgasd.org", "(570) 555-0180"),
    st("Rachel Zavada", "STEM Teacher / Robotics Coach", "Teaching Staff", "Cedar Grove Middle School", "rzavada@cgasd.org", "(570) 555-0182"),
    st("Nate Whitmoyer", "Band Director", "Arts", "Cedar Grove Middle School", "nwhitmoyer@cgasd.org", "(570) 555-0183"),
    st("Colleen Bracey", "Sixth Grade Teacher / Team Leader", "Teaching Staff", "Cedar Grove Middle School", "cbracey@cgasd.org", "(570) 555-0184"),
    st("Ed Ramirez", "Physical Education Teacher", "Teaching Staff", "Cedar Grove Middle School", "eramirez@cgasd.org", "(570) 555-0185"),
    st("Kim Faux", "School Nurse", "Health Services", "Cedar Grove Middle School", "kfaux@cgasd.org", "(570) 555-0186"),
    st("Tammy Beers", "Office Manager", "Administrative Support", "Cedar Grove Middle School", "tbeers@cgasd.org", "(570) 555-0187"),
    st("Sarah Latchford", "Reading Specialist", "Teaching Staff", "Willow Lane Elementary", "slatchford@cgasd.org", "(570) 555-0188"),
    st("Maria Elena Duarte", "Kindergarten Teacher", "Teaching Staff", "Willow Lane Elementary", "mduarte@cgasd.org", "(570) 555-0189"),
    st("Josh Gingrich", "Fourth Grade Teacher", "Teaching Staff", "Willow Lane Elementary", "jgingrich@cgasd.org", "(570) 555-0190"),
    st("Bethany Klopp", "School Psychologist", "Special Education", "Willow Lane Elementary", "bklopp@cgasd.org", "(570) 555-0191"),
    st("Roseanne Keefer", "School Nurse", "Health Services", "Willow Lane Elementary", "rkeefer@cgasd.org", "(570) 555-0192"),
    st("Nikki Stager", "Office Manager", "Administrative Support", "Willow Lane Elementary", "nstager@cgasd.org", "(570) 555-0193"),
    st("Bev Melnik", "Math Interventionist", "Teaching Staff", "Fox Meadow Elementary", "bmelnik@cgasd.org", "(570) 555-0194"),
    st("Chris Antoniak", "Speech & Language Pathologist", "Special Education", "Fox Meadow Elementary", "cantoniak@cgasd.org", "(570) 555-0195"),
    st("Judy Ott", "Cafeteria Manager", "Food Service", "Fox Meadow Elementary", "jott@cgasd.org", "(570) 555-0196"),
    st("Alexis Cromley", "English Learner Teacher", "Teaching Staff", "Fox Meadow Elementary", "acromley@cgasd.org", "(570) 555-0197"),
    st("Walt Bennett", "Assistant to the Superintendent for Human Resources", "District Administration", "District Office", "wbennett@cgasd.org", "(570) 555-0198"),
    st("Lorinda Fritz", "Federal Programs Coordinator", "Curriculum & Instruction", "District Office", "lfritz@cgasd.org", "(570) 555-0199"),
    st("Pam Stahler", "Accounts Payable / Purchasing", "Business Office", "District Office", "pstahler@cgasd.org", "(570) 555-0200"),
    st("Ken Auman", "Network Administrator", "Technology", "District Office", "kauman@cgasd.org", "(570) 555-0201"),
    st("Ricky Boyd", "Technology Support Specialist", "Technology", "District Office", "rboyd@cgasd.org", "(570) 555-0202"),
    st("Carla Juarez", "District Social Worker", "Student Services", "District Office", "cjuarez@cgasd.org", "(570) 555-0203"),
    st("Sherry VanNess", "Transportation Secretary", "Transportation", "Transportation Center", "svanness@cgasd.org", "(570) 555-0204"),
    st("Gail Burkholder", "Administrative Assistant to the Superintendent", "Administrative Support", "District Office", "gburkholder@cgasd.org", "(570) 555-0205"),
    st("Tyler Ehrenfeld", "Custodian", "Operations", "Cedar Grove Middle School", "tehrenfeld@cgasd.org", "(570) 555-0206"),
    st("Darlene Bittenbender", "Food Service Worker", "Food Service", "Cedar Grove Area High School", "dbittenbender@cgasd.org", "(570) 555-0207"),
    st("Keith Sparrow", "Bus Driver / Driver Trainer", "Transportation", "Transportation Center", "ksparrow@cgasd.org", "(570) 555-0208"),
    st("Valerie Kepner", "Instructional Aide", "Special Education", "Willow Lane Elementary", "vkepner@cgasd.org", "(570) 555-0209"),
    st("Maggie Garger", "Instructional Aide", "Special Education", "Fox Meadow Elementary", "mgarger@cgasd.org", "(570) 555-0210"),
    st("Wayne Kintner", "Maintenance Technician", "Operations", "Transportation Center", "wkintner@cgasd.org", "(570) 555-0211"),
    st("Amber Fitzpatrick", "Head Varsity Cheer Coach / Paraeducator", "Athletics", "Cedar Grove Area High School", "afitzpatrick@cgasd.org", "(570) 555-0212"),
    st("Bill Reino", "Head Wrestling Coach / PE Teacher", "Athletics", "Cedar Grove Area High School", "breino@cgasd.org", "(570) 555-0213"),
    st("Sue Pruyne", "Head Girls Basketball Coach / Health Teacher", "Athletics", "Cedar Grove Area High School", "spruyne@cgasd.org", "(570) 555-0214"),
    st("Eric Lellock", "Head Boys Basketball Coach", "Athletics", "Cedar Grove Area High School", "elellock@cgasd.org", "(570) 555-0215"),
    st("Danielle Warren", "Swimming & Diving Head Coach", "Athletics", "Cedar Grove Area High School", "dwarren@cgasd.org", "(570) 555-0216"),
  ];

  for (const s of staff) await db.staffMember.create({ data: s });

  // ---------- Job Postings ----------
  const job = (
    title: string, building: string, type: string, category: string,
    posted: string, closes: string, salary: string, description: string
  ) => ({ title, building, type, category, posted, closes, salary, description });

  const jobs = [
    job("Long-Term Substitute — Middle School Mathematics", "Cedar Grove Middle School", "Full-time | Jan 4 – Jun 4, 2027", "Certificated", "Nov 19, 2026", "Until filled", "Per salary schedule, BA Step 1 = $48,670 (pro-rated)", "Covers an approved leave. Pennsylvania secondary mathematics certification (Level I or II) required; middle-level math (7-9) accepted. Position includes two Algebra I sections and one sixth-grade advanced math section. Apply through PA-Educator.net or employment@cgasd.org."),
    job("Paraprofessional — Autism Support", "Willow Lane Elementary", "Full-time, 6.5 hrs/day | 185 days", "Classified", "Nov 16, 2026", "Dec 18, 2026", "$19.40-$22.15/hr per ESP contract", "Supports a K-2 autistic support classroom under the direction of the special education teacher and BCBA. Experience preferred; district provides crisis prevention (CPI) training. Clearances required prior to start."),
    job("Head Varsity Softball Coach", "Cedar Grove Area High School", "Stipend position | Spring season", "Coaching", "Nov 11, 2026", "Until filled", "$4,925 stipend (per Act 93 supplement schedule)", "Leads all aspects of the varsity softball program including practices, contests, and PIAA compliance. First aid/CPR and concussion protocol certification required within 30 days of hire."),
    job("Substitute Bus Drivers (CDL required)", "Transportation Center", "On-call | Training provided", "Classified", "Oct 29, 2026", "Open until filled", "$27.50/hr; paid training", "District-operated routes across the borough and three townships. Class B CDL with S/P endorsements preferred; district-sponsored CDL training available for qualified applicants. Background clearances required."),
    job("Cafeteria Worker (3.5 hrs/day)", "Fox Meadow Elementary", "Part-time | 10-month", "Classified", "Oct 20, 2026", "Open until filled", "$17.80-$19.05/hr per ESP contract", "Serves breakfast and lunch lines, light food prep, and POS register duties. Food handler certification provided. Clearances required prior to start."),
    job("Secondary English Teacher (Anticipated 2027-28)", "Cedar Grove Area High School", "Full-time | Anticipated", "Certificated", "Dec 1, 2026", "Mar 15, 2027", "Per CGEA contract, $48,670-$89,340", "Anticipated vacancy. Pennsylvania English 7-12 certification required. Co-curricular opportunities available; new-teacher mentoring provided. Dual enrollment affiliation with Lehigh-Carbon Community College preferred."),
    job("Certified School Nurse (Anticipated 2027-28)", "Willow Lane Elementary", "Full-time | 10-month, 195 days", "Certificated", "Dec 3, 2026", "Open until filled", "Per salary schedule, CSN Step 1 = $52,100", "Pennsylvania K-12 school nurse certification (CSN) required; RN with bachelor's degree plus CSN coursework accepted. Duties include mandated screenings, IEP health plans, and medication administration under district protocol."),
    job("Custodial Worker (Second Shift)", "Cedar Grove Area High School", "Full-time, 8 hrs/day | 260 days", "Classified", "Nov 23, 2026", "Open until filled", "$19.05-$21.60/hr per ESP contract", "Evening building cleaning and event setups; some snow removal. Positions report to the Buildings & Grounds supervisor. Clearances required prior to start."),
    job("Substitute Teachers & Paraeducators", "All Buildings", "Per-diem", "Substitute", "Ongoing", "Open until filled", "Teachers $130/day ($150 after 30 days); paras $105/day", "Now using ESS Substitute Placement. Emergency permits available for bachelor's degree holders; PDE application assistance provided. Apply directly with ESS or call the district personnel office."),
    job("Assistant Girls Track & Field Coach", "Cedar Grove Area High School", "Stipend position | Spring season", "Coaching", "Dec 5, 2026", "Jan 30, 2027", "$2,340 stipend", "Assists with sprints/relays or throws; in-season duty period approx. 15 hrs/week. First aid/CPR required. Clearances required prior to start."),
  ];

  for (const j of jobs) await db.jobPosting.create({ data: j });

  console.log("Seed complete:", {
    announcements: await db.announcement.count(),
    news: await db.newsArticle.count(),
    events: await db.event.count(),
    staff: await db.staffMember.count(),
    jobs: await db.jobPosting.count(),
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
