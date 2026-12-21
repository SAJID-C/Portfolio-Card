export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  focusAreas: string[];
  link?: { label: string; url: string };
  image?: { src: string; alt: string };
  proofs?: {
    site: string;
    label: string;
    title?: string;
    url: string;
    captured: string;
    thumb: { src: string; width: number; height: number; alt: string };
    full: { src: string; width: number; height: number; alt: string };
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  description: string;
  highlights: string[];
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "ict-bangladesh",
    role: "Software Engineer & Lecturer",
    organization: "ICT Bangladesh",
    location: "Bangladesh",
    period: "Current Role",
    image: {
      src: "/images/experience-ict-bangladesh.jpg",
      alt: "ICT Bangladesh logo and website, where Md Sajid Chowdhury works as a Software Engineer and Lecturer",
    },
    current: true,
    description:
      "Working across software development and technical education. Driving practical software projects, architecting backend services and databases, while delivering structured instruction in programming and modern engineering workflows.",
    focusAreas: [
      "Software development",
      "Technical education",
      "Course development",
      "Programming instruction",
      "Database systems",
      "API development",
      "Practical software projects",
    ],
    proofs: [
      {
      site: "ICT Bangladesh",
      label: "Listed as an instructor on ICT Bangladesh",
      title: "AI Based Professional Software Engineering",
      url: "https://ictbangladesh.com.bd/ai-learning/ai-based-professional-software-engineering",
      captured: "21 December 2026",
      thumb: {
        src: "/images/ict-instructor-card.jpg",
        width: 910,
        height: 431,
        alt: "Md Sajid Chowdhury's instructor card on the ICT Bangladesh course page",
      },
      full: {
        src: "/images/ict-course-page-full.jpg",
        width: 1280,
        height: 7356,
        alt: "Full ICT Bangladesh course page for AI Based Professional Software Engineering, listing Md Sajid Chowdhury as an instructor",
      },
      },
      {
        site: "ICT Bangladesh",
        label: "Listed as an instructor on ICT Bangladesh",
        title: "Professional AI Engineering",
        url: "https://ictbangladesh.com.bd/ai-learning/professional-ai-engineering",
        captured: "21 December 2026",
        thumb: {
          src: "/images/ict-ai-engineering-card.jpg",
          width: 910,
          height: 431,
          alt: "Md Sajid Chowdhury's instructor card on the ICT Bangladesh Professional AI Engineering course page",
        },
        full: {
          src: "/images/ict-ai-engineering-full.jpg",
          width: 1280,
          height: 6949,
          alt: "Full ICT Bangladesh course page for Professional AI Engineering, listing Md Sajid Chowdhury as an instructor",
        },
      },
    ],
    link: {
      label: "View instructor profile on ICT Bangladesh",
      url: "https://ictbangladesh.com.bd/ai-learning/ai-based-professional-software-engineering",
    },
  },
  {
    id: "freelance-bd",
    role: "Team Member",
    organization: "Freelance.bd",
    location: "Bangladesh",
    period: "Current Team",
    image: {
      src: "/images/experience-freelance-bd.jpg",
      alt: "Freelance.bd logo and website, built by a team that includes Md Sajid Chowdhury",
    },
    current: true,
    description:
      "Part of the team of engineers and developers behind Freelance.bd, a platform that helps people in Bangladesh find skilled professionals nearby and contact them directly. Freelance.bd is part of Citizen.bd.",
    focusAreas: [],
    proofs: [{
      site: "Freelance.bd",
      label: "Listed in the Freelance.bd team",
      url: "https://freelance.bd/en/about",
      captured: "21 December 2026",
      thumb: {
        src: "/images/freelance-team-card.jpg",
        width: 523,
        height: 674,
        alt: "Md Sajid Chowdhury's team member card on the Freelance.bd About page",
      },
      full: {
        src: "/images/freelance-about-full.jpg",
        width: 1280,
        height: 3643,
        alt: "Full Freelance.bd About page, listing Md Sajid Chowdhury in the Our team section",
      },
    }],
    link: {
      label: "View the Freelance.bd team page",
      url: "https://freelance.bd/en/about",
    },
  },
];

export const educationData: EducationItem[] = [
  {
    id: "bsc-cse",
    degree: "Bachelor of Science",
    field: "Computer Science & Engineering",
    description:
      "Comprehensive academic grounding in computer science foundations, algorithm design, object-oriented software engineering, relational database management systems, and system architecture.",
    highlights: [
      "Software Engineering & Architecture",
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
    ],
  },
];
