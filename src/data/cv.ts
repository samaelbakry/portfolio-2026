import type {
  PersonalInfo,
  Project,
  SkillCategory,
  TimelineEntry,
  StatItem,
} from "@/types";

export const personal: PersonalInfo = {
  name: "Samaa Elbakry",
  firstName: "Samaa",
  title: "Frontend Developer",
  tagline: "React.js · Next.js · TypeScript",
  summary:
    "Frontend developer who builds fast, accessible, well-structured web and mobile apps with React, Next.js and TypeScript — from authentication flows to reusable component systems.",
  email: "samaabakry68@gmail.com",
  github: "github.com/samaelbakry",
  githubUrl: "https://github.com/samaelbakry",
  linkedin: "in/sama-ibrahim-elbakry-b76b05371",
  linkedinUrl: "https://linkedin.com/in/samaa-ibrahim-elbakry-b76b05371",
  location: "Egypt",
  locationIsPlaceholder: true,
  resumeFileName: "Samaa elbakry Frontend Developer .pdf",
  portfolioUrl: "samaaelbakry.dev",
};

export const aboutStats: StatItem[] = [
  { label: "Years Learning", value: "1+" },
  { label: "Completed Projects", value: "3+" },
  { label: "Technologies", value: "20+" },
  { label: "Certifications", value: "4" },
];

export const aboutParagraphs: string[] = [
  "I'm a frontend developer with a background that's a little unusual for the field: a Bachelor's degree in Greek & Roman Archaeology, finished with High Distinction. What archaeology teaches you — patience, structure, and the discipline to build a clear picture from many small pieces — turned out to translate surprisingly well into building interfaces.",
  "Since moving into frontend development, I've focused on React, Next.js and TypeScript, completing intensive tracks at Mahara Tech and Route Academy. I like working across the full slice of a product: component architecture, state management, authentication, and the small performance details that make an app feel fast.",
  "I'm especially interested in design systems and reusable component libraries — building things once, building them well, and reusing them everywhere. Right now I'm looking for a frontend role where I can keep growing alongside a product team.",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Core languages and markup",
    items: [
      { name: "HTML5", level: 92 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 85 },
    ],
  },
  {
    id: "react-ecosystem",
    title: "React Ecosystem",
    description: "Frameworks, state and data-fetching",
    items: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "React Query", level: 80 },
      { name: "Context API", level: 85 },
      { name: "React Hooks", level: 90 },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Cross-platform app development",
    items: [
      { name: "React Native", level: 78 },
      { name: "Expo", level: 78 },
    ],
  },
  {
    id: "styling",
    title: "Styling",
    description: "Design systems and UI libraries",
    items: [
      { name: "Tailwind CSS", level: 90 },
      { name: "Bootstrap", level: 75 },
    ],
  },
  {
    id: "backend-basics",
    title: "Backend Basics",
    description: "APIs and authentication",
    items: [
      { name: "REST APIs", level: 82 },
      { name: "Authentication (NextAuth)", level: 80 },
      { name: "Responsive Design", level: 90 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Backend database platforms",
    items: [{ name: "Supabase & Firebase", level: 80 }],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Day-to-day workflow",
    items: [
      { name: "NPM", level: 88 },
      { name: "Vite", level: 85 },
    ],
  },
  {
    id: "version-control",
    title: "Version Control",
    description: "Source control & collaboration",
    items: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "pingly",
    title: "Pingly",
    tagline: "Real-Time Chat Application",
    description:
      "A modern real-time messaging application built with Next.js, TypeScript, and Firebase, supporting both one-to-one and group conversations through an intuitive, responsive interface.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Firebase Authentication",
      "shadcn/ui",
      "Tailwind CSS",
    ],
    features: [
      "Secure user registration and login with phone number verification using Firebase Authentication",
      "Real-time messaging with one-to-one and group chat support",
      "Instant message updates",
      "User profiles and profile preferences management",
      "Reusable UI components with shadcn/ui",
      "Responsive design optimized for desktop and mobile devices",
    ],
    challenges: [
      "Implementing real-time message synchronization and conversation management",
      "Handling authentication and phone number verification securely",
      "Building reusable components for different conversation types",
    ],
    githubUrl: "https://github.com/samaelbakry/Pingly",
    liveUrl: "https://pingly-ten.vercel.app/",
    image: "/images/projects/pingly.svg",
    accent: "#FE8C00",
  },
  {
    slug: "vitala",
    title: "Vitala",
    tagline: "Multi-Clinic Healthcare Management System",
    description:
      "A multi-clinic healthcare management application built with React, TypeScript, and Supabase, providing a centralized workspace for clinic administrators, doctors, and receptionists with role-based access and clinic management capabilities.",
    technologies: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Redux Toolkit",
      "TanStack Query",
      "React Router",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    features: [
      "Secure authentication using Supabase Auth",
      "Multi-clinic management with the ability to manage multiple memberships and switch between active clinics",
      "Role-based access control for administrators, doctors, and receptionists",
      "Clinic onboarding, enabling users to create clinics and manage clinic profiles and memberships",
      "Staff invitations with secure token-based invitations and expiration handling",
      "Patient management with organized patient records and clinic-related workflows",
    ],
    challenges: [
      "Implementing multi-tenant architecture with isolated clinic memberships and data",
      "Managing role-based permissions across different clinic roles",
      "Handling secure staff invitations and membership workflows",
      "Coordinating server state and application state across multiple clinics",
    ],
    githubUrl: "https://github.com/samaelbakry/Vitala",
    liveUrl: "https://vitala-eight.vercel.app/",
    image: "/images/projects/vitala.svg",
    accent: "#FE8C00",
  },
  {
    slug: "rideflow",
    title: "RideFlow",
    tagline: "Ride-Hailing Mobile Application",
    description:
      "A mobile ride-hailing application built with React Native, Expo, and TypeScript, simulating a complete ride-booking experience from pickup and destination selection to driver tracking and trip management.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Redux Toolkit",
      "Supabase",
      "React Hook Form",
      "Zod",
      "React Native Maps",
      "twrnc",
    ],
    features: [
      "User authentication with protected navigation",
      "Pickup and destination search with route visualization",
      "Vehicle selection and driver assignment flow",
      "Real-time map-based driver tracking simulation",
      "Trip lifecycle management from booking to completion",
      "Ride history and activity tracking",
      "Profile management with avatar upload support",
      "Form validation using React Hook Form and Zod",
    ],
    challenges: [
      "Managing complex ride lifecycle states using Redux Toolkit",
      "Integrating map rendering and route geometry for ride visualization",
      "Coordinating authentication, navigation, and protected routes",
      "Building a structured mobile booking experience with reusable components",
    ],
    githubUrl: "https://github.com/samaelbakry/Rideflow-react-native",
    liveUrl: undefined,
    image: "/images/projects/rideflow.svg",
    accent: "#FE8C00",
  },
  {
    slug: "zakat",
    title: "Zakat",
    tagline: "Zakat Learning & Calculator App",
    description:
      "A cross-platform mobile application built with React Native and Expo that helps users understand zakat and estimate zakat due on their wealth. It provides market price insights, an informational guide, and an asset-based calculator powered by UmmahAPI.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Supabase",
      "AsyncStorage",
      "UmmahAPI",
      "twrnc",
    ],
    features: [
      "Authentication with Supabase Auth and persistent sessions",
      "Gold and silver market prices with EGP-based nisab values",
      "Zakat guide covering eligibility, assets, rates, and recipients",
      "Asset-based calculator supporting cash, gold, silver, investments, and liabilities",
      "Multiple currencies and configurable gold karat selection",
      "Detailed calculation breakdown with nisab status and zakat due",
    ],
    challenges: [
      "Integrating external Zakat API services for pricing, guidance, and calculations",
      "Managing persistent authentication sessions using Supabase and AsyncStorage",
      "Handling multiple asset types, currencies, and nisab calculation standards",
      "Designing a clear calculation flow with structured financial input and results",
    ],
    githubUrl: "https://github.com/samaelbakry/zakat-app",
    liveUrl: undefined,
    image: "/images/projects/zakat.svg",
    accent: "#145A3A",
  },
];

export const timeline: TimelineEntry[] = [
  {
    id: "education",
    type: "education",
    title: "Bachelor of Arts in Greek & Roman Archaeology",
    organization: "Very Good (High Distinction)",
    period: "2021 – 2025",
    description:
      "Four-year degree focused on research, analysis and structured argument — a foundation that carries directly into methodical frontend development.",
  },
  {
    id: "mahara-tech",
    type: "training",
    title: "Frontend Track",
    organization: "Mahara Tech",
    period: "2025",
    description:
      "Intensive frontend track covering modern JavaScript, React fundamentals, and responsive, accessible UI development.",
  },
  {
    id: "route-academy",
    type: "certification",
    title: "Frontend Diploma",
    organization: "Route Academy",
    period: "2026",
    description:
      "Diploma programme covering React, Next.js, TypeScript, state management and real-world project building.",
  },
  {
    id: "udemy-react",
    type: "certification",
    title: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    organization: "Udemy • Jonas Schmedtmann",
    period: "2026",
    description:
      "Completed an 84-hour comprehensive course covering modern React, Next.js, performance optimization, advanced patterns",
  },
  {
    id: "udemy-react-native",
    type: "certification",
    title: "React Native - The Practical Guide",
    organization: "Udemy • Maximilian Schwarzmüller",
    period: "2026",
    description:
      "Completed a 28-hour comprehensive course covering React Native, Expo, native iOS and Android development, Expo Router, navigation, device APIs, push notifications, state management with Redux, React Hooks, and publishing production-ready mobile applications.",
  },
];
