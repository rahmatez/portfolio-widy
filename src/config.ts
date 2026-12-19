// All site content lives here. Text follows the Canva portfolio
// "Red Cream Bold Personal Portfolio Presentation".

export interface Photo {
  src: string;
  alt: string;
  // CSS object-position, to keep the subject in frame when cropped.
  position?: string;
}

export type CertificateGroup = "awards" | "delegate" | "courses";

export interface Certificate {
  // File name under /images/certificates (thumbnail) and /full (scan).
  image: string;
  group: CertificateGroup;
  alt: string;
}

export interface Entry {
  title: string;
  period: string;
  location?: string;
  points: string[];
  photos: Photo[];
}

const linkedin = "https://www.linkedin.com/in/trinurwidiyaningrum/";

export const config = {
  developer: {
    fullName: "Tri Nur Widiya Ningrum",
    nameLines: ["Tri Nur", "Widiya Ningrum"],
    role: "Legal Researcher",
    tagline: "Specialized in Economic & Business Law",
    cover: "/images/cover.webp",
    portrait: "/images/portrait.webp",
    bio: "Born in Bandar Lampung on March 21st 2003, grew up with curiosity and a commitment to improve. I believe every experience is an opportunity to learn and make an impact. This portfolio showcases my journey, highlighting the knowledge, skills, and experiences that continue to shape my professional path.",
  },
  about: {
    title: "About Me",
    heading: "I'm Tri Nur Widiya Ningrum",
    description:
      "A Bachelor of Laws graduate specializing in Economic and Business Law, with proven academic excellence. Recognized as an outstanding law student (2024 and 2025) for achievements in prestigious national and international legal competitions. Gained practical experience through legal internships at CNN Indonesia and Polresta Malang Kota, with competencies in legal research, legal writing, legal analysis, and contract drafting. Demonstrates strong analytical and communication skills, adaptability, and a commitment to continuous professional development and delivering contributions both independently and in teams within a professional environment.",
  },
  education: {
    school: "Brawijaya University",
    period: "2021-2025",
    location: "Malang, Indonesia",
    gpa: "Cumulative GPA: 3.66/4.0",
    gpaNote: "Very satisfactory",
    photo: {
      src: "/images/education/graduation.webp",
      alt: "Tri Nur Widiya Ningrum at her graduation, holding her thesis",
    },
    campusPhoto: {
      src: "/images/education/campus.webp",
      alt: "Brawijaya University law graduates",
    },
    organizations: [
      "Asian Law Student Associations (ALSA)",
      "International Law Student Associations (ILSA)",
    ],
    organizationPhoto: {
      src: "/images/education/organization.webp",
      alt: "ALSA members together",
    },
  },
  skills: {
    list: [
      "Mooting",
      "Legal Writing",
      "Legal Research",
      "Project Coordinator",
      "Advocacy",
      "Legal Drafting",
      "Analytical Thinking",
      "Public Speaking",
      "Microsoft Office",
    ],
    languages: [
      { name: "English", level: "Professional" },
      { name: "Indonesia", level: "Native" },
    ],
    photo: {
      src: "/images/skills/delegates.webp",
      alt: "Delegates with their national flags at an international conference",
    },
  },
  experiences: [
    {
      title:
        "Delegate of National Moot Court Competition Piala Tjokorda Raka Dherana VIII",
      period: "May - Oct 2024",
      location: "Bali, Indonesia",
      points: [
        "Developed intellectual abilities in solving money laundering and terrorism law cases;",
        "Led the preparation of counsel’s legal documents for moot court;",
        "Applied substantive and procedural law in trial simulations, serving in roles such as judge and legal expert.",
      ],
      photos: [
        { src: "/images/experience/tjokorda-1.webp", alt: "Brawijaya University team with the 1st winner banner", position: "50% 62%" },
        { src: "/images/experience/tjokorda-2.webp", alt: "Holding the Best Witness and Jurist trophy", position: "50% 40%" },
        { src: "/images/experience/tjokorda-3.webp", alt: "Judges' bench during the moot court trial" },
      ],
    },
    {
      title: "Delegate of Asia World Model United Nations (AWMUN) 2024",
      period: "May 2024",
      location: "Bangkok, Thailand",
      points: [
        "Represented Indonesia as a UNHRC delegate and General Speakers’ List member on human rights issues;",
        "Collaborated with 36 countries’ delegations to propose a draft resolution based on global human rights issues;",
        "Conducted a moderated caucus and an unmoderated caucus;",
        "Gained majority support through voting and speeches.",
      ],
      photos: [
        { src: "/images/experience/awmun24-1.webp", alt: "Delegates negotiating during an unmoderated caucus" },
        { src: "/images/experience/awmun24-2.webp", alt: "Seated behind the Indonesia placard", position: "50% 35%" },
        { src: "/images/experience/awmun24-3.webp", alt: "Speaking during the UNHRC session" },
      ],
    },
    {
      title: "Delegate of National Legal Opinion Competition Pekan Hukum Pidana",
      period: "Sep - Nov 2023",
      location: "Malang, Indonesia",
      points: [
        "Conduct legal research with a team of 3 on asset forfeiture based on money laundering crimes from corruption in restoring state finance that occur in Indonesia;",
        "Strengthening my legal reasoning and analytical skills through constructive feedback on interpreting statutes, case law, and legal principles.",
      ],
      photos: [
        { src: "/images/experience/legal-opinion-1.webp", alt: "Competition score table", position: "50% 30%" },
        { src: "/images/experience/legal-opinion-2.webp", alt: "Cover of the submitted legal opinion", position: "50% 20%" },
        { src: "/images/certificates/full/pekan-hukum-pidana.webp", alt: "Participant certificate, Pekan Hukum Pidana" },
      ],
    },
    {
      title: "Delegate of National Moot Court Competition Abdul Kahar Mudzakkir X",
      period: "Mar - Aug 2023",
      location: "Sleman, Indonesia",
      points: [
        "Enhanced analytical and research skills in resolving Intellectual Property Rights (IPR) law cases;",
        "Directed team in drafting IPR legal documents for counsel;",
        "Executed IPR issue resolution as a justice collaborator in a mock trial.",
      ],
      photos: [
        { src: "/images/experience/akm-1.webp", alt: "Team on stage with the 1st winner board", position: "50% 55%" },
        { src: "/images/experience/akm-2.webp", alt: "Raising the winner's trophy" },
        { src: "/images/experience/akm-3.webp", alt: "Team celebrating after the announcement" },
      ],
    },
    {
      title:
        "Delegate of the 2023 Asia Virtual BABSEACLE Mock CLE Evidence Exclusionary Hearing Workshops",
      period: "Jan 2023",
      location: "Online",
      points: [
        "Carried out legal research on oral advocacy and courtroom procedure through extensive mock hearings;",
        "Engaged in an international virtual courtroom simulation;",
        "Collaborated on team-based virtual legal simulations to present evidence-based arguments per Clinical Legal Education (CLE) standards.",
      ],
      photos: [
        { src: "/images/experience/babseacle-1.webp", alt: "Case packet, Zaltanu Public Prosecutions v Eltra Parker", position: "50% 0%" },
      ],
    },
    {
      title: "Delegate of ALSA International Moot Court Competition (AIMCC)",
      period: "Apr - Oct 2022",
      location: "Seoul, South Korea",
      points: [
        "Collaborated with a team of 5 on International Investment Arbitration research and analysis for arbitration dispute resolutions;",
        "Drafted Claimant memoranda;",
        "Executed dispute resolution by delivering the Claimant’s oral advocacy before the arbitration tribunal.",
      ],
      photos: [
        { src: "/images/experience/aimcc-1.webp", alt: "Oral rounds before the arbitration tribunal" },
        { src: "/images/experience/aimcc-2.webp", alt: "The Indonesian team at AIMCC Korea" },
        { src: "/images/experience/aimcc-3.webp", alt: "All AIMCC participants together" },
      ],
    },
    {
      title: "Delegate of Asian Journal of Legal Studies (AJLS) Vol. 10",
      period: "Apr - Aug 2022",
      points: [
        "Carried out legal analysis on human rights issues related to COVID-19 in ASEAN;",
        "Published an article with the theme “The urgency of Privacy and Data Protection in Indonesia from the Perspective of Human Rights”.",
      ],
      photos: [
        { src: "/images/certificates/full/ajls.webp", alt: "Certificate of Publication, Asian Journal of Legal Studies" },
        { src: "/images/experience/ajls-2.webp", alt: "Cover of the Asian Journal of Legal Studies Vol. 10" },
        { src: "/images/experience/ajls-3.webp", alt: "Table of contents listing the article", position: "50% 0%" },
      ],
    },
    {
      title: "Delegate of ALSA Conference (AC) Singapore",
      period: "Oct 2021 - Jan 2022",
      location: "Jakarta, Indonesia",
      points: [
        "Presented the Indonesian National Chapters’ culture in international legal discussions;",
        "Performed in-depth research on legal issues presented during the conference and MOCK CGM to construct arguments and a proposal;",
        "Partnered with 17 countries in FGDs, delivering oral advocacy and critical analysis to develop policy recommendations to resolve disputes.",
      ],
      photos: [
        { src: "/images/experience/alsa-conference-1.webp", alt: "Delegates in the virtual conference" },
        { src: "/images/experience/alsa-conference-2.webp", alt: "With a fellow delegate", position: "50% 55%" },
        { src: "/images/experience/alsa-conference-3.webp", alt: "Group A4 presentation on access to justice", position: "50% 30%" },
      ],
    },
    {
      title: "Exchange Program Studec International",
      period: "Aug 2021",
      location: "Online",
      points: [
        "Engaged in academic and cultural activities (Ireland, Korea, Japan, and Germany) that fostered intercultural understanding and collaboration, gaining insight into regional development leadership and educational systems;",
        "Engaged in group projects and discussions with international peers to resolve the problem.",
      ],
      photos: [
        { src: "/images/certificates/full/studec-korea.webp", alt: "Studec South Korea classes certificate" },
        { src: "/images/certificates/full/studec-japan.webp", alt: "Studec Japan classes certificate" },
        { src: "/images/certificates/full/studec-ireland.webp", alt: "Studec Ireland classes certificate" },
        { src: "/images/certificates/full/studec-germany.webp", alt: "Studec Germany classes certificate" },
      ],
    },
    {
      title: "Delegate of Asia Youth International Model United Nations (AYIMUN) 2022",
      period: "Jan - Aug 2021",
      location: "Online",
      points: [
        "Advocated for Kenya as UNWTO delegate to advance sustainable, inclusive tourism policies and issues;",
        "Partnered with 35 nations’ representatives to develop a draft resolution on tourism-focused solutions;",
        "Negotiated resolution terms through moderated caucus and unmoderated caucus, speeches, votes, and gained majority backing in mock UN forums.",
      ],
      photos: [
        { src: "/images/experience/ayimun-1.webp", alt: "UNWTO committee in the virtual conference" },
        { src: "/images/certificates/full/ayimun.webp", alt: "Delegate certificate, AYIMUN" },
      ],
    },
    {
      title: "Delegate of Asia World Model United Nations (AWMUN) 2021",
      period: "Apr - Jun 2021",
      location: "Online",
      points: [
        "Represented Iran in mock UNODC forums on illicit drug, transnational crime, and terrorism issues;",
        "Teamed up with representatives from 35 countries’ delegations to draft tourism resolutions and resolve the issues;",
        "Executed resolution negotiations through moderated caucus and unmoderated caucus, speeches, and votes.",
      ],
      photos: [
        { src: "/images/certificates/full/awmun21.webp", alt: "Delegate certificate, AWMUN 2021" },
        { src: "/images/experience/awmun21-2.webp", alt: "UNODC committee session and draft resolution" },
      ],
    },
  ] as Entry[],
  internships: [
    {
      title: "CNN Indonesia – RACI Legal Internship",
      period: "Aug 2026 - Present",
      location: "Jakarta, Indonesia",
      points: [
        "Managed Legal RACI tracking, weekly reporting, and legal clearance to support departmental operations and ensure completeness of legal requests.",
        "Assisted in drafting, reviewing, and administering various agreements, including event, journalist/contributor, freelancer, and project-based contracts.",
        "Drafted and reviewed international media agreements, including cross-border agreements between CNN Indonesia and an Australian media company.",
        "Conducted legal research and analysis on intellectual property matters, including trademark infringement claims, copyright violations, and potential legal defenses.",
        "Supported copyright enforcement through notice-and-takedown procedures involving unauthorized use and redistribution of CNN Indonesia content.",
        "Conducted contractual risk assessments and participated in legal case discussions concerning liability, indemnification, force majeure, termination, confidentiality, and dispute resolution.",
      ],
      photos: [
        { src: "/images/internship/cnn-1.webp", alt: "The CNN Indonesia newsroom" },
        { src: "/images/internship/cnn-2.webp", alt: "At the Transmedia office lobby", position: "50% 60%" },
      ],
    },
    {
      title: "Criminal Investigation Agency (Reskrim) Polresta Malang Kota",
      period: "Apr - Jun 2022",
      location: "Malang, Indonesia",
      points: [
        "Assisted in preparing Police Investigation Report, witness summons letter, and assignment order, contributing to delegating case files to the Public Prosecution Service;",
        "Organized and managed case files through filling out the case file checklist to improve administrative efficiency;",
        "Assisted with legal research and case discussions for crime resolution, including murder, fraud, and motorcycle theft.",
      ],
      photos: [
        { src: "/images/internship/polresta-1.webp", alt: "With the Reskrim team at Polresta Malang Kota", position: "50% 65%" },
        { src: "/images/internship/polresta-2.webp", alt: "Case files being prepared", position: "50% 55%" },
        { src: "/images/internship/polresta-3.webp", alt: "A case discussion, with faces blurred" },
      ],
    },
  ] as Entry[],
  organizations: [
    {
      title: "Speaker on Organizing, Leadership, and Management of ALSA (OLMA) 2024",
      period: "Oct 2024",
      location: "Malang, Indonesia",
      points: [
        "Delivered ALSA International Moot Court Competition (AIMCC) presentations;",
        "Facilitated a discussion to share insights on effective moot court techniques.",
      ],
      photos: [{ src: "/images/organization/olma.webp", alt: "Speaking at OLMA ALSA LC UB 2024" }],
    },
    {
      title: "Asian Law Students Association (ALSA) International Video Conference Moderator",
      period: "Oct 2022",
      location: "Online",
      points: [
        "Moderated discussions on legal topics among international participants based on plagiarism issues;",
        "Managed Q&A sessions and coordinated participant interactions to encourage diverse perspectives in cross-cultural legal discussions.",
      ],
      photos: [{ src: "/images/organization/moderator.webp", alt: "Moderating the international video conference" }],
    },
    {
      title: "Person in Charge of Asian Law Students Association (ALSA) Bond Fasting",
      period: "May - Jun 2022",
      location: "Malang, Indonesia",
      points: [
        "Directed 5 cross-functional teams on planning, coordination, and execution, ensuring efficient teamwork and on-time project delivery;",
        "Led logistics, funding, and permitting, and monitored the progress of each task;",
        "Increased 73 participants and partnered with East Java ALSA through effective promotion and event promotion.",
      ],
      photos: [{ src: "/images/organization/bondfesting.webp", alt: "ALSA Bond Fasting participants" }],
    },
  ] as Entry[],
  achievements: {
    items: [
      { highlight: "Outstanding student", detail: "of competition Winner in Terms of 2025, Faculty of Law, University Brawijaya" },
      { highlight: "Outstanding student", detail: "of competition Winner in Terms of 2024, Faculty of Law, University Brawijaya" },
      { highlight: "1st Winner", detail: "of the National Moot Court Competition Piala Tjokorda Raka Dherana VIII" },
      { highlight: "Best Witness and Jurist", detail: "of the National Moot Court Competition Piala Tjokorda Raka Dherana VIII" },
      { highlight: "1st Winner", detail: "of the National Moot Court Competition Piala Abdul Kahar Mudzakkir X" },
      { highlight: "Best Witness and Jurist", detail: "of the National Moot Court Competition Piala Abdul Kahar Mudzakkir X" },
      { highlight: "Best Chamber", detail: "A ALSA Conference (AC) Singapore" },
      { highlight: "Author Selected", detail: "Asian Journal of Legal Studies (AJLS) Vol. 10 of ALSA International" },
      { highlight: "Top 5th", detail: "Best Memorials of ALSA International Moot Court Competition (AIMCC) Korea" },
      { highlight: "Top 8th", detail: "National Legal Opinion Competition Pekan Hukum Pidana" },
      { highlight: "Microsoft Office Desktop Application", detail: "– excellent grade" },
    ],
    clips: [
      { video: "/videos/achievement/akm.mp4", poster: "/images/achievement/akm.webp", alt: "On stage at NMCC Abdul Kahar Mudzakkir X" },
      { video: "/videos/achievement/tjokorda.mp4", poster: "/images/achievement/tjokorda.webp", alt: "Team with the 1st winner banner at Piala Tjokorda Raka Dherana VIII" },
      { video: "/videos/achievement/munir.mp4", poster: "/images/achievement/munir.webp", alt: "Award ceremony in the Munir Human Rights Museum ballroom" },
    ],
  },
  certificates: [
    { image: "outstanding-2025", group: "awards", alt: "Certificate of appreciation for student achievement, 2025" },
    { image: "outstanding-2024", group: "awards", alt: "Certificate of appreciation for student achievement, 2024" },
    { image: "tjokorda-winner", group: "awards", alt: "1st Winner certificate, Piala Tjokorda Raka Dherana VIII" },
    { image: "tjokorda-best", group: "awards", alt: "Best Witness and Expert certificate, Piala Tjokorda Raka Dherana VIII" },
    { image: "akm-best", group: "awards", alt: "Best Witness and Expert certificate, Piala Abdul Kahar Mudzakkir X" },
    { image: "akm-winner", group: "awards", alt: "1st Winner certificate, Piala Abdul Kahar Mudzakkir X" },
    { image: "alsa-conference", group: "awards", alt: "Best Group certificate, ALSA Conference Singapore" },
    { image: "ajls", group: "awards", alt: "Certificate of Publication, Asian Journal of Legal Studies" },
    { image: "microsoft-office", group: "courses", alt: "Microsoft Office Desktop Application certificate" },
    { image: "pekan-hukum-pidana", group: "delegate", alt: "Participant certificate, National Legal Opinion Competition Pekan Hukum Pidana" },
    { image: "awmun24", group: "delegate", alt: "Receiving the delegate certificate at Asia World Model United Nations 2024" },
    { image: "ayimun", group: "delegate", alt: "Delegate certificate, Asia Youth International Model United Nations" },
    { image: "awmun21", group: "delegate", alt: "Delegate certificate, Asia World Model United Nations 2021" },
    { image: "studec-germany", group: "courses", alt: "Studec Germany classes certificate" },
    { image: "studec-korea", group: "courses", alt: "Studec South Korea classes certificate" },
    { image: "studec-japan", group: "courses", alt: "Studec Japan classes certificate" },
    { image: "studec-ireland", group: "courses", alt: "Studec Ireland classes certificate" },
  ] as Certificate[],
  contact: {
    phone: "+62-822-7114-6002",
    email: "trinurwidyaningrum5@gmail.com",
    linkedin,
    linkedinLabel: "linkedin.com/in/trinurwidiyaningrum",
    instagram: "https://www.instagram.com/widyyr",
    instagramLabel: "Widyyr",
    address: "Jalan Nusantara No. 56, Bandar Lampung",
  },
};
