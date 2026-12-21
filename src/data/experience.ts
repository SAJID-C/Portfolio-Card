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
