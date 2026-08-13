import type { DeveloperBio, Stat, Skill, Project, Experience, Testimonial } from '../types/portfolio';

export const developerBio: DeveloperBio = {
  name: "Naveen Raj",
  role: "Frontend Developer",
  subtitle: "Crafting modern, accessible, high-performance web experiences with React, TypeScript, and Material UI.",
  bioText: [
    "I’m an aspiring Frontend Developer passionate about building responsive, user-friendly web applications. I’ve developed hands-on experience with React, TypeScript, JavaScript, and modern UI libraries through projects and practical learning. I enjoy turning ideas and designs into clean, reusable, and interactive interfaces while continuously improving my frontend and problem-solving skills."
  ],
  location: "Coimbatore",
  email: "rnaveenraj101@gmail.com",
  github: "https://github.com/rnaveen1027-code",
  linkedin: "https://www.linkedin.com/in/r-naveen-raj10",
  availableForHire: true,
  resumeUrl: "/R_Naveen_Raj-%20Frontend.pdf"
};

export const statsData: Stat[] = [
  {
    label: "Experience",
    value: "2+",
    description: "Production projects delivered & bugs resolved",
    icon: "Award"
  },
  {
    label: "Projects Built",
    value: "10+",
    description: "Web applications and frontend projects",
    icon: "Rocket"
  },
  {
    label: "Tech Stack",
    value: "10+",
    description: "React, Javascript, Typescript, Redux toolkit, MUI and more ",
    icon: "Zap"
  },
  {
    label: "Git & GitHub",
    value: "10+",
    description: "Version control & team collaboration",
    icon: "GitBranch"
  }
];
export const skillsData: Skill[] = [
  // Frontend Core
  {
    id: "react",
    name: "React.js",
    category: "Frontend Core",
    level: 90,
    iconName: "Code2",
    description: "Component-based architecture, hooks, state management, and building interactive UIs",
    popular: true
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend Core",
    level: 90,
    iconName: "FileCode2",
    description: "ES6+, DOM manipulation, asynchronous programming, APIs, and modern JavaScript",
    popular: true
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend Core",
    level: 85,
    iconName: "FileCode2",
    description: "Type-safe development, interfaces, types, generics, and scalable React applications",
    popular: true
  },

  // State Management
  {
    id: "redux-toolkit",
    name: "Redux Toolkit",
    category: "State Management",
    level: 85,
    iconName: "Layers",
    description: "Global state management, slices, async thunks, and predictable application state",
    popular: true
  },

  // UI & Styling
  {
    id: "mui",
    name: "Material UI (MUI)",
    category: "Styling & UI Systems",
    level: 90,
    iconName: "Layout",
    description: "Responsive interfaces, custom themes, reusable components, and MUI styling",
    popular: true
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "Styling & UI Systems",
    level: 85,
    iconName: "Palette",
    description: "Responsive layouts, utility classes, components, and mobile-first design",
    popular: true
  },

  // Backend & Database
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Backend & Database",
    level: 70,
    iconName: "Database",
    description: "Database design, CRUD operations, collections, documents, and application data management",
    popular: true
  },
  {
    id: "swagger",
    name: "Swagger / OpenAPI",
    category: "API & Backend",
    level: 75,
    iconName: "FileText",
    description: "API documentation, endpoint testing, request schemas, and API exploration"
  },

  // DevOps & Tools
  {
    id: "docker",
    name: "Docker",
    category: "DevOps & Tools",
    level: 70,
    iconName: "Container",
    description: "Containerized applications, Dockerfiles, multi-stage builds, and deployment workflows",
    popular: true
  },
  {
    id: "azure",
    name: "Azure DevOps",
    category: "DevOps & Tools",
    level: 75,
    iconName: "Cloud",
    description: "Git repositories, branches, pull requests, work items, and development workflows",
    popular: true
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "Version Control",
    level: 85,
    iconName: "GitBranch",
    description: "Version control, branching, commits, pull requests, merging, and collaboration",
    popular: true
  }
];
export const projectsData: Project[] = [
  {
    id: "MERN Task Manager",
    title: "MERN Task Manager",
    tagline: "Full-Stack Task Management Application",
    description: "A full-stack task management application built with MongoDB, Express.js, React, and Node.js for creating, organizing, tracking, and managing tasks.",
    longDescription: "A complete MERN-stack task management application featuring user authentication, task creation and editing, task status tracking, priorities, due dates, filtering, search, and REST API integration. The React frontend provides a responsive and intuitive interface, while Node.js and Express.js handle the backend APIs and MongoDB manages application data.",
    category: "Full-Stack Development",
    tags: ["React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "JWT",
      "MUI"],
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com/rnaveen1027-code/MERN-TASK-FLOW",
    featured: false,
  },
  {
    id: "E-Book",
    title: "Blog Book",
    tagline: "Modern E-Book Platform with an Interactive Reading Experience",
    description: "A React-based E-Book application designed to provide users with a simple and interactive digital book browsing experience.",
    longDescription: "A responsive E-Book web application designed to provide users with a simple and engaging way to browse and explore digital books. Built with React and modern frontend technologies, the application features a clean user interface, organized book listings, and an intuitive browsing experience.",
    category: "React",
    tags: ["React ", "JavaScript", "Bootstrap"],
    image: "https://library.gatech.edu/sites/default/files/styles/content_banner_1x_xl/public/2022-09/ebook.jpeg?itok=Ag4YTv0D",
    githubUrl: "https://github.com/rnaveen1027-code/E-Book",
    featured: true,
  },
  {
    id: "Recipe finder website",
    title: "Recipe Finder Website",
    tagline: "Interactive Recipe Discovery Platform",
    description: "A responsive recipe finder website that helps users explore and discover recipes through a clean, intuitive interface with easy-to-use search and browsing features.",
    longDescription: "Aura UI was built to streamline front-end development across 5 internal product teams. It wraps MUI with bespoke design tokens, custom CSS modules, strict TypeScript typings, and full WCAG 2.1 AA accessibility compliance.",
    category: "Frontend Web Application",
    tags: ["Javascript", "CSS", "HTML", "Bootstrap"],
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/09982394371771.Y3JvcCwxMTgxLDkyMywxMDgsMA.png",
    githubUrl: "https://github.com/rnaveen1027-code/Reciepe-Making-",
    featured: true,
  },
  {
    id: "e-commerce",
    title: "Nostra E-Commerce",
    tagline: "Modern Men's Fashion E-Commerce Website",
    description: "A responsive men's fashion e-commerce website built with HTML, CSS, and JavaScript, featuring product browsing, category-based navigation, and an interactive shopping experience.",
    longDescription: "Nostra is a responsive men's fashion e-commerce website designed with a clean and modern user interface. Built using HTML, CSS, and JavaScript, the project focuses on responsive layouts, product presentation, category navigation, and interactive frontend functionality to provide a smooth shopping experience across different screen sizes.",
    category: "Frontend Web Application",
    tags: ["Javascript", "CSS", "HTML", "Bootstrap"],
    image: "https://cdn.dribbble.com/users/12320906/screenshots/19499377/frame_6_4x.png",
    githubUrl: "https://github.com/rnaveen1027-code/E-commerece/",
    featured: true,
  },
  {
    id: "Dashboard",
    title: "Production Dasboard",
    tagline: "Production Dashboard with Modern Data-Driven U",
    description: "A production-ready dashboard UI designed to present business data, key metrics, tables, and visual insights through a clean and responsive interface.",
    longDescription: "A live production dashboard project focused on building a clean, responsive, and user-friendly interface for monitoring business information. Developed with React, TypeScript, and MUI, the dashboard includes reusable UI components, structured layouts, data tables, responsive views, and API-integrated data presentation.",
    category: "Frontend Development",
    tags: ["React", "TypeScript", "Redux", "MUI Components", "CSS Modules", "API Integration"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    githubUrl: "https://github.com/rnaveen1027-code/dashboard",
    featured: false,
  },
];

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    company: "Petrus Technologies",
    role: "Software Developer Intern",
    period: "5 Months",
    location: "Coimbatore",
    type: "Internship",
    description: [
      "SpinConnect: Worked on a large-scale spinning machine monitoring project, implementing live machine status tracking, status history storage, bug fixing, and code maintenance to support reliable real-time operations.",
      "RFA-ATS: Developed functionality for uploading 2D and 3D machine drawings, extracting measurement data, and generating Excel-based reports. Managed file storage using Amazon S3 and supported backend integration with AI-based processing.",
      "Contributed to debugging, maintenance, backend development, data handling, and feature enhancements across projects, gaining hands-on experience in developing and maintaining production-oriented applications."
    ],
    technologies: ["React", "TypeScript", "Node.js", "Amazon S3", "AI Processing", "Excel Automation", "Debugging", "Maintenance"]
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Sarah Jenkins",
    role: "VP of Product",
    company: "Apex Tech",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    content: "Naveen is an absolute wizard when it comes to React and Material UI. He turned our outdated dashboard into a sleek, lightning-fast product that our clients love.",
    rating: 5
  },
  {
    id: "test-2",
    name: "David Chen",
    role: "Lead UI/UX Designer",
    company: "Vanguard Studio",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    content: "Working with Naveen is a dream for any designer. He pays attention to every micro-interaction, animation curve, and CSS detail. He delivers pixel perfection every time.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Elena Rostova",
    role: "Engineering Manager",
    company: "CloudScale Inc.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    content: "Naveen's deep understanding of TypeScript, performance optimization, and clean component design elevated our whole team's standards.",
    rating: 5
  }
];
