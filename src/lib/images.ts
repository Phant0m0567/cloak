// Real photographs sourced from the public web, self-hosted in /public/images
// so the site is fully self-contained (no external image dependencies).

export const IMAGES = {
  // Buildings & campus
  heroDistrict: `/images/heroDistrict.jpg`, // classic brick schoolhouse with clock tower
  adminBuilding: `/images/adminBuilding.jpg`, // stone columned administration building
  campusAerial: `/images/campusAerial.jpg`, // aerial campus view
  townAerial: `/images/townAerial.jpg`, // small town aerial view
  hsBuilding: `/images/hsBuilding.jpg`, // high school campus, circular drive
  msBuilding: `/images/msBuilding.jpg`, // brick middle school wing
  willowBuilding: `/images/willowBuilding.jpg`, // elementary school entrance
  foxBuilding: `/images/foxBuilding.jpg`, // tan brick elementary wing
  buses: `/images/buses.jpg`, // school bus fleet at dawn

  // Instruction & programs
  classroom: `/images/classroom.jpg`, // students raising hands
  library: `/images/library.jpg`, // library media center
  science: `/images/science.jpg`, // chemistry lab students
  computers: `/images/computers.jpg`, // computer lab
  kindergarten: `/images/kindergarten.jpg`, // kindergarten classroom
  art: `/images/art.jpg`, // art class
  music: `/images/music.jpg`, // band on stage
  theater: `/images/theater.jpg`, // theater stage
  cafeteria: `/images/cafeteria.jpg`, // cafeteria serving line
  playground: `/images/playground.jpg`, // playground recess
  teacher: `/images/teacher.jpg`, // teacher working with student

  // Athletics
  stadium: `/images/stadium.jpg`, // night football stadium
  stadium2: `/images/stadium2.jpg`, // night field alt
  gym: `/images/gym.jpg`, // basketball gym
  soccer: `/images/soccer.jpg`, // soccer match
  track: `/images/track.jpg`, // track meet

  // District life
  graduation: `/images/graduation.jpg`, // graduates
  boardRoom: `/images/boardRoom.jpg`, // school board meeting

  // Service pages
  cafeteriaLine: `/images/cafeteriaLine.webp`, // students at serving line with trays
  busFleet: `/images/busFleet.jpg`, // bus fleet parked in rows
  staffHelpingStudent: `/images/staffHelpingStudent.jpeg`, // staff member helping student at computer
  cteWorkshop: `/images/cteWorkshop.jpg`, // student welding in career-tech workshop
  cteConstruction: `/images/cte-construction.jpg`, // instructor guiding student through saw work in construction trades
  elementaryClassroom: `/images/elementary-classroom.jpg`, // elementary students writing at a shared table

  // Portraits (stock professional headshots)
  superintendent: `/images/superintendent.jpg`,
  hsPrincipal: `/images/hsPrincipal.jpg`,
} as const;

export type ImageKey = keyof typeof IMAGES;
