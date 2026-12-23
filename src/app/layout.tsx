import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";

const SITE_URL = "https://mdsajidchowdhury.com";
const SITE_TITLE = "Md Sajid Chowdhury | Software Engineer & Lecturer";
const OG_IMAGE = "/images/og-md-sajid-chowdhury.jpg";
const ICT_URL = "https://ictbangladesh.com.bd";
const ICT_PROFILE_URL = "https://ictbangladesh.com.bd/ai-learning/ai-based-professional-software-engineering";
const SITE_DESCRIPTION =
  "Md Sajid Chowdhury is a Software Engineer and Lecturer in Bangladesh. He builds backend systems, REST APIs and databases with C#, Python, ASP.NET Core, FastAPI and PostgreSQL, and teaches practical software engineering.";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: "Md Sajid Chowdhury Portfolio",
  keywords: [
    "Md Sajid Chowdhury",
    "Sajid Chowdhury",
    "Md. Sajid Chowdhury",
    "Md Sajid Chowdhury portfolio",
    "Software Engineer",
    "Software Engineer Bangladesh",
    "Lecturer",
    "Lecturer ICT Bangladesh",
    "Md Sajid Chowdhury ICT Bangladesh",
    "Course Instructor ICT Bangladesh",
    "ICT Bangladesh",
    "Backend Developer",
    "C#",
    "Python",
    "FastAPI",
    "ASP.NET Core",
    "PostgreSQL",
    "REST API",
    "Bangladesh",
  ],
  authors: [{ name: "Md Sajid Chowdhury", url: SITE_URL }],
  creator: "Md Sajid Chowdhury",
  publisher: "Md Sajid Chowdhury",
  category: "technology",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Md Sajid Chowdhury Portfolio",
    firstName: "Md Sajid",
    lastName: "Chowdhury",
    username: "SAJID-C",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Md Sajid Chowdhury, Software Engineer and Lecturer at ICT Bangladesh",
      },
      {
        url: profileData.avatar,
        width: 1200,
        height: 1600,
        alt: "Md Sajid Chowdhury, Software Engineer and Lecturer at ICT Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "Md Sajid Chowdhury, Software Engineer and Lecturer at ICT Bangladesh" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Md Sajid Chowdhury — Portfolio",
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profileData.name,
      alternateName: ["Sajid Chowdhury", "Md. Sajid Chowdhury"],
      url: `${SITE_URL}/`,
      image: [
        {
          "@type": "ImageObject",
          url: `${SITE_URL}${profileData.avatar}`,
          width: 1200,
          height: 1600,
          caption: "Md Sajid Chowdhury, Software Engineer and Lecturer at ICT Bangladesh",
        },
        {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/md-sajid-chowdhury-bitpa-conference-2026.jpg`,
          width: 1400,
          height: 1300,
          caption: "Md Sajid Chowdhury at BITPA Conference 2026",
        },
      ],
      jobTitle: ["Software Engineer", "Lecturer", "Course Instructor"],
      description:
        "Md Sajid Chowdhury is a Software Engineer and Lecturer in Bangladesh. He works on software development, backend systems, databases, REST APIs and AI-assisted engineering, and teaches practical software engineering as a Course Instructor at ICT Bangladesh, covering C#, Python, C++, database management, API development and networking. He is also the founder of AROGGONIKETON TECHNOLOGIES and a member of the Freelance.bd team.",
      email: `mailto:${profileData.socials.email}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "BD",
      },
      worksFor: {
        "@type": "Organization",
        "@id": `${ICT_URL}/#organization`,
        name: "ICT Bangladesh",
        url: ICT_URL,
        logo: `${ICT_URL}/ict-logo.png`,
        sameAs: ["https://www.linkedin.com/company/ict-bangladesh/", "https://www.facebook.com/ICTBangladeshi/"],
      },
      memberOf: {
        "@type": "Organization",
        name: "Freelance.bd",
        url: "https://freelance.bd/",
      },
      subjectOf: [
        {
          "@type": "WebPage",
          name: "AI Based Professional Software Engineering, instructors | ICT Bangladesh",
          url: ICT_PROFILE_URL,
        },
        {
          "@type": "WebPage",
          name: "Professional AI Engineering, instructors | ICT Bangladesh",
          url: "https://ictbangladesh.com.bd/ai-learning/professional-ai-engineering",
        },
        {
          "@type": "AboutPage",
          name: "About Freelance.bd",
          url: "https://freelance.bd/en/about",
        },
      ],
      knowsAbout: [
        "Software Engineering",
        "Backend Development",
        "REST API Development",
        "Database Design",
        "C#",
        "ASP.NET Core",
        "Python",
        "C++",
        "Database Management",
        "Networking",
        "FastAPI",
        "PostgreSQL",
        "Technical Education",
        "AI-Assisted Development",
      ],
      sameAs: [profileData.socials.github, profileData.socials.linkedin, profileData.socials.facebook],
    },
    {
      "@type": "Organization",
      "@id": "https://solutions.mdsajidchowdhury.com/#organization",
      name: "AROGGONIKETON TECHNOLOGIES",
      url: "https://solutions.mdsajidchowdhury.com/",
      description: "Software company building ERP, e-commerce, web applications and AI assistants.",
      founder: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      about: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      </head>
      <body
        className={`${sansFont.variable} ${serifFont.variable} ${monoFont.variable} min-h-screen antialiased bg-cream-50 dark:bg-dark-950 text-charcoal-900 dark:text-cream-50 selection:bg-terracotta-500 selection:text-white transition-colors duration-200`}
      >
        {children}
      </body>
    </html>
  );
}
