import escapeBuildImg from "../assets/project-escape-build.png";
import lobbyServerImg from "../assets/project-lobby-server.jpg";
import hexGameImg from "../assets/project-hex-game.png";
import webDevImg from "../assets/WebDevelopment.jpg";
import portraitImg from "../assets/portrait-optimized.png";
import logoImg from "../assets/logo-optimized.jpg";
import softwareResumePdf from "../assets/Sebastian_Velasco_Software_Resume.pdf";
import gameDevResumePdf from "../assets/Sebastian_Velasco_GameDev_Resume.pdf";

export const PROFILE = {
  name: "Sebastian Velasco",
  fullName: "Sebastian Gustavo Velasco Galarraga",
  brand: "SeGuVeGa",
  headline: "Software Engineer & C++ Systems Developer",
  subheadline:
    "Full-Stack Web · Distributed Multiplayer Systems · Real-Time C++ & Unreal Engine 5",
  location: "Toronto, ON, Canada",
  availability: "Open to Software Engineer, Full-Stack & SRE Roles",
  email: "seguvega@hotmail.com",
  github: "https://github.com/seguvega",
  linkedin: "https://www.linkedin.com/in/seguvega/",
  steam: "https://store.steampowered.com/app/2976230/",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.SeGuVeGa.EscapeAndBuild",
  portrait: portraitImg,
  logo: logoImg,
  resumes: {
    software: {
      label: "Software Engineer Resume",
      file: softwareResumePdf,
      filename: "Sebastian_Velasco_Software_Resume.pdf",
    },
    gamedev: {
      label: "Game Programmer Resume",
      file: gameDevResumePdf,
      filename: "Sebastian_Velasco_GameDev_Resume.pdf",
    },
  },
  summary:
    "Computer Science graduate with 2 years of professional Systems Programmer experience building Node.js/Express/MySQL web platforms and C++ data-processing pipelines—plus an independently shipped cross-platform multiplayer title on Steam and Android backed by custom multithreaded C++ dedicated servers.",
  aboutParagraphs: [
    "I earned my B.Sc. in Computer Science in Ecuador and spent two years as a Systems Programmer at Coelec, designing internal full-stack applications (Node.js, Express, MySQL) and maintaining C++ systems that reconciled legacy operational data.",
    "Driven by a deep interest in high-concurrency systems and real-time software, I built and shipped Escape and Build cross-platform on Steam and Android—engineering the dedicated server deployment, a custom WinSock/TCP multithreaded matchmaking server in C++, and worker-threaded AI systems supporting 500+ concurrent agents.",
    "Now based in Toronto and completing the Fast-Track Game Programming (Co-op) Advanced Diploma at Centennial College (4.2/4.5 GPA), I bring end-to-end ownership, systematic debugging, and production-minded engineering to software, full-stack, and reliability teams.",
  ],
  metrics: [
    { value: "2+ Yrs", label: "Production Systems Experience" },
    { value: "Steam + Android", label: "Shipped Cross-Platform Title" },
    { value: "500+ Agents", label: "Multithreaded AI Workload" },
    { value: "4.2 / 4.5", label: "Centennial College GPA" },
  ],
};

export const PROJECT_CATEGORIES = [
  "All",
  "Systems & Networking",
  "Full-Stack Web",
  "Game Engineering",
];

export const PROJECTS = [
  {
    id: "escape-and-build",
    title: "Escape and Build",
    subtitle: "Shipped Cross-Platform Multiplayer Game (Windows & Android)",
    category: "Game Engineering",
    categories: ["Game Engineering", "Systems & Networking"],
    featured: true,
    period: "2022 – 2025",
    badge: "Shipped on Steam & Google Play",
    image: escapeBuildImg,
    imageFit: "contain",
    imageBg: "#121622",
    summary:
      "End-to-end cross-platform multiplayer game engineered in Unreal Engine 5 and C++, deployed with standalone dedicated server builds to isolate match state from clients.",
    highlights: [
      "Shipped live builds on Steam (Windows) and Google Play (Android) with cross-platform client synchronization.",
      "Implemented Unreal replication, RPCs, and server-authoritative gameplay checks for consistent multiplayer behavior.",
      "Profiled bottlenecks and offloaded distance calculations to worker threads, scaling prioritized AI targeting to 500+ concurrent agents.",
    ],
    tech: [
      "C++",
      "Unreal Engine 5",
      "Dedicated Servers",
      "Replication & RPCs",
      "Multithreading",
    ],
    links: [
      {
        label: "Steam Store",
        url: "https://store.steampowered.com/app/2976230/",
        icon: "fa-brands fa-steam",
        primary: true,
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.SeGuVeGa.EscapeAndBuild",
        icon: "fa-brands fa-google-play",
      },
    ],
  },
  {
    id: "cpp-lobby-server",
    title: "Multithreaded C++ Matchmaking & Lobby Server",
    subtitle: "Custom WinSock TCP Orchestrator & Automated Test Suite",
    category: "Systems & Networking",
    categories: ["Systems & Networking"],
    featured: true,
    period: "2024",
    badge: "Client-Server Architecture",
    image: lobbyServerImg,
    imageFit: "cover",
    imageBg: "#0d1017",
    summary:
      "Standalone multithreaded C++ TCP lobby server built with WinSock to manage concurrent client connections, allocate ports, and route player sessions to dedicated game server instances.",
    highlights: [
      "Handles concurrent TCP client sessions using worker threads and thread-safe state synchronization (`std::atomic`).",
      "Dynamically assigns and monitors dedicated server ports based on player count and session lifecycle.",
      "Built Python automation scripts to stress-test TCP connections, parse runtime telemetry, and validate server recovery.",
    ],
    tech: [
      "Modern C++",
      "WinSock / TCP",
      "Multithreading",
      "Python Automation",
      "Session Routing",
    ],
    links: [
      {
        label: "GitHub Profile",
        url: "https://github.com/seguvega",
        icon: "fa-brands fa-github",
      },
    ],
  },
  {
    id: "coelec-platform",
    title: "Coelec Operations Platform & C++ Data Engine",
    subtitle: "Production Full-Stack Web App & Legacy System Integration",
    category: "Full-Stack Web",
    categories: ["Full-Stack Web", "Systems & Networking"],
    featured: true,
    period: "2022 – 2024",
    badge: "2 Yrs Production · Enterprise",
    image: webDevImg,
    imageFit: "cover",
    imageBg: "#111521",
    summary:
      "Full-stack internal business operations application built at Coelec using Node.js, Express, and MySQL—paired with a C++ data-processing tool reconciling legacy warehouse exports.",
    highlights: [
      "Designed and built RESTful APIs, role-based authentication, and MySQL-backed dashboards for daily operations.",
      "Maintained and optimized a C++ inventory reconciliation engine parsing plain-text exports from legacy systems.",
      "Authored technical documentation, debugged production data discrepancies, and validated schema/data integrity.",
    ],
    tech: [
      "Node.js",
      "Express",
      "MySQL",
      "REST APIs",
      "C++",
      "Authentication",
    ],
    links: [],
  },
  {
    id: "ednexus",
    title: "EdNexus — Full-Stack Course Platform",
    subtitle: "Decoupled React + Vite Frontend & Express/MongoDB REST API",
    category: "Full-Stack Web",
    categories: ["Full-Stack Web"],
    featured: false,
    period: "2025",
    badge: "MERN + Firebase Auth",
    image: null,
    codeSnippet: {
      title: "API & Auth Architecture",
      lines: [
        "Client   → React + Vite + Firebase Auth SDK",
        "Token    → Bearer Firebase ID Token",
        "API      → Express 5 + Firebase Admin verifyIdToken()",
        "Database → MongoDB (Mongoose Models: Course, User)",
      ],
    },
    summary:
      "Full-stack academic course management application featuring a decoupled React SPA and an Express + MongoDB REST API secured with Firebase Admin token verification.",
    highlights: [
      "Implemented RESTful CRUD endpoints for courses and users with modular Express routers and Mongoose schemas.",
      "Integrated Firebase Authentication on the client with server-side JWT verification via Firebase Admin SDK.",
      "Structured separate frontend and backend repositories ready for cloud deployment.",
    ],
    tech: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase Auth",
    ],
    links: [
      {
        label: "Backend Repo",
        url: "https://github.com/seguvega/EdNexus",
        icon: "fa-brands fa-github",
        primary: true,
      },
      {
        label: "Frontend Repo",
        url: "https://github.com/seguvega/EduNexusFrondEnd",
        icon: "fa-brands fa-github",
      },
    ],
  },
  {
    id: "racing-game-cpp",
    title: "Unreal Engine C++ Vehicle Downforce System",
    subtitle: "Real-Time Physics & Surface-Normal Raycasting",
    category: "Game Engineering",
    categories: ["Game Engineering", "Systems & Networking"],
    featured: false,
    period: "2026",
    badge: "C++ Code Sample",
    image: null,
    codeSnippet: {
      title: "Vehicle Downforce Logic (C++)",
      lines: [
        "LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility);",
        "const float Speed = GetVelocity().Size();",
        "const FVector Downforce = -Hit.ImpactNormal * Speed * Factor;",
        "VehicleMesh->AddForce(Downforce);",
      ],
    },
    summary:
      "Team Unreal Engine C++ racing project where I extended the vehicle pawn with custom aerodynamics to maintain traction across banked and uneven tracks.",
    highlights: [
      "Performed per-tick downward raycasts beneath the vehicle chassis to sample real-time track surface normals.",
      "Applied speed-scaled downforce along the inverted surface normal for stable cornering and slope transitions.",
      "Clean, readable C++ commit available directly on GitHub for technical code review.",
    ],
    tech: ["C++", "Unreal Engine", "Physics Systems", "Raycasting", "Git"],
    links: [
      {
        label: "View C++ Commit",
        url: "https://github.com/seguvega/RacingGameC-/commit/79de22b93cb422898f353b23",
        icon: "fa-solid fa-code-commit",
        primary: true,
      },
      {
        label: "Repository",
        url: "https://github.com/seguvega/RacingGameC-",
        icon: "fa-brands fa-github",
      },
    ],
  },
  {
    id: "hex-tactical-webgames",
    title: "Tactical Hex-Grid & Multiplayer Web Games",
    subtitle: "C# Game Systems & Real-Time Browser Prototypes",
    category: "Game Engineering",
    categories: ["Game Engineering", "Full-Stack Web"],
    featured: false,
    period: "2020 – 2026",
    badge: "C# & JavaScript",
    image: hexGameImg,
    imageFit: "cover",
    imageBg: "#1a140d",
    summary:
      "Collection of interactive gameplay prototypes including C# grid-based strategy mechanics, turret placement/targeting systems, and real-time multiplayer Snake in the browser.",
    highlights: [
      "Engineered hex-grid coordinate systems, unit/turret placement, and modular object-oriented game logic in C#.",
      "Built browser-based multiplayer Snake and JavaScript game loops exploring state sync and input handling.",
    ],
    tech: ["C#", "JavaScript", "HTML5", "OOP Design", "Game Loops"],
    links: [
      {
        label: "WebGameProgramming",
        url: "https://github.com/seguvega/WebGameProgramming",
        icon: "fa-brands fa-github",
        primary: true,
      },
      {
        label: "MultiplayerSnake",
        url: "https://github.com/seguvega/MultiplayerSnake",
        icon: "fa-brands fa-github",
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    icon: "fa-solid fa-code",
    items: ["C++ (Modern / Multithreaded)", "JavaScript (ES6+)", "C#", "Java", "Python", "SQL", "C"],
  },
  {
    title: "Full-Stack & Databases",
    icon: "fa-solid fa-layer-group",
    items: [
      "React & Vite",
      "Node.js & Express",
      "RESTful APIs",
      "MySQL (Relational)",
      "MongoDB / NoSQL",
      "Firebase Auth & Admin",
      "HTML5 & CSS3",
    ],
  },
  {
    title: "Systems, Networking & SRE",
    icon: "fa-solid fa-server",
    items: [
      "Client-Server Architecture",
      "TCP/IP & WinSock",
      "Multithreading & Concurrency",
      "Dedicated Server Ops",
      "Performance Profiling",
      "Python Test Automation",
      "Linux & Windows Server",
      "Google Cloud Platform & Git",
    ],
  },
  {
    title: "Real-Time & Game Engineering",
    icon: "fa-solid fa-gamepad",
    items: [
      "Unreal Engine 5",
      "Unreal Mass",
      "Replication & RPCs",
      "Server Authority Checks",
      "Cross-Platform Builds (Steam & Android)",
      "AI-Assisted Engineering Workflows",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Systems Programmer",
    org: "Coelec",
    location: "Cayambe, Ecuador",
    period: "Jun 2022 – Jun 2024",
    type: "Full-Time · Engineering",
    bullets: [
      "Designed and built an internal full-stack operations web app with Node.js, Express, and MySQL—implementing REST APIs, authentication, and data-driven dashboards.",
      "Maintained and optimized a C++ data-processing system reconciling plain-text exports with legacy warehouse databases to improve reliability and data consistency.",
      "Gathered requirements with stakeholders, authored technical documentation, and debugged production software issues end-to-end.",
    ],
  },
  {
    role: "Independent Software & Game Developer",
    org: "SeGuVeGa (Unreal Engine 5 / C++)",
    location: "Remote / Toronto, ON",
    period: "Nov 2022 – Jul 2025",
    type: "Shipped Product",
    bullets: [
      "Shipped Escape and Build cross-platform on Steam and Google Play with dedicated server builds separating match simulation from clients.",
      "Built a custom multithreaded C++ TCP matchmaking server (WinSock) to manage concurrent player sessions and route matches to dedicated instances.",
      "Profiled runtime workloads and moved AI distance calculations onto worker threads to support 500+ concurrent agents.",
    ],
  },
  {
    role: "Customer Service, Operations & Campus Support",
    org: "TTC · CCSAI · Centennial College",
    location: "Toronto, ON",
    period: "Dec 2025 – Present",
    type: "Leadership & Operations",
    bullets: [
      "Customer Service Representative (TTC), Operations Staff (CCSAI), and Student Ambassador (Centennial College).",
      "Resolve high-volume inquiries, coordinate logistics for college events up to 10,000 attendees, and escalate complex incidents clearly under time pressure.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Game Programming (Co-op) — Advanced Diploma, Fast Track",
    school: "Centennial College, Toronto, ON",
    period: "Sep 2025 – Expected Apr 2027",
    detail: "GPA: 4.2 / 4.5 (A)",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Universidad Salesiana, Quito, Ecuador",
    period: "Feb 2017 – Dec 2022",
    detail: "Software Engineering, Systems, Algorithms & Databases",
  },
];

export const CERTIFICATIONS = [
  { name: "Learn Multithreading with Modern C++", provider: "Udemy", year: "2023" },
  { name: "Modern C++: From Intermediate to Advanced", provider: "Udemy", year: "2022" },
  { name: "Unreal C++ Developer: Learn C++ and Make Video Games", provider: "GameDev.tv / Epic Games", year: "2021" },
];
