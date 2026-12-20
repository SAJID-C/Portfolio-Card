import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";

const SITE_URL = "https://mdsajidchowdhury.com";
const SITE_TITLE = "Md Sajid Chowdhury | Software Engineer & Lecturer";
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
        url: profileData.avatar,
        width: 1200,
        height: 1600,
        alt: "Md Sajid Chowdhury - Software Engineer & Lecturer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [profileData.avatar],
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
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}${profileData.avatar}`,
        width: 1200,
        height: 1600,
      },
      jobTitle: profileData.role,
      description:
        "Md Sajid Chowdhury is a Software Engineer and Lecturer in Bangladesh. He works on software development, backend systems, databases, REST APIs and AI-assisted engineering, and teaches practical software engineering at ICT Bangladesh. He is also a member of the Freelance.bd team.",
      email: `mailto:${profileData.socials.email}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "BD",
      },
      worksFor: {
        "@type": "Organization",
        name: "ICT Bangladesh",
      },
      memberOf: {
        "@type": "Organization",
        name: "Freelance.bd",
        url: "https://freelance.bd/",
      },
      subjectOf: {
        "@type": "AboutPage",
        name: "About Freelance.bd",
        url: "https://freelance.bd/en/about",
      },
      knowsAbout: [
        "Software Engineering",
        "Backend Development",
        "REST API Development",
        "Database Design",
        "C#",
        "ASP.NET Core",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Technical Education",
        "AI-Assisted Development",
      ],
      sameAs: [profileData.socials.github, profileData.socials.linkedin],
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
