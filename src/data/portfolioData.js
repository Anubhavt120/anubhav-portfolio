export const personalInfo = {
  name: "ANUBHAV TRIPATHI",
  title: "Full Stack Developer (MERN Stack)",
  headline: "Full Stack Developer passionate about crafting scalable, dynamic web applications with the MERN Stack (MongoDB, Express.js, React.js, Node.js) and modern RESTful APIs.",
  location: "Greater Noida, India",
  email: "anubhavtripathitripathiprs38@gmail.com",
  github: "https://github.com/Anubhavt120",
  githubUsername: "Anubhavt120",
  linkedin: "https://linkedin.com/in/t-anubhav-tripathi",
  linkedinUsername: "t-anubhav-tripathi",
  phone: "+91-7307030396",
  aboutShort: "Full Stack Developer with hands-on experience in building scalable web applications and responsive user interfaces using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Dedicated to performant full-stack architecture, clean code, and database modeling.",
  objective: "Full Stack Developer with hands-on experience in building scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Strong foundation in database systems, RESTful API architecture, and modern JavaScript. Seeking a Full Stack Web Developer role to build high-performance web solutions.",
  aboutHighlights: [
    { label: "Primary Stack", value: "MERN (MongoDB, Express, React, Node)" },
    { label: "Frontend", value: "React.js & Modern UI Architecture" },
    { label: "Backend & DB", value: "Node.js, Express & MongoDB / MySQL" },
    { label: "Location", value: "Greater Noida, Uttar Pradesh, India" }
  ]
};

export const skillCategories = [
  {
    category: "Languages",
    icon: "code",
    color: "#00f0ff",
    description: "Core programming languages for algorithmic problem solving and web systems",
    skills: [
      { name: "JavaScript (ES6+)", desc: "Async/Await, DOM, functional programming & modern syntax", tag: "Core Web" },
      { name: "Java", desc: "Object-Oriented Programming & Data Structures (DSA)", tag: "DSA & Core" },
      { name: "C", desc: "Structured programming & CS core concepts", tag: "Foundations" }
    ]
  },
  {
    category: "Databases",
    icon: "database",
    color: "#38bdf8",
    description: "Relational & Document database design and querying",
    skills: [
      { name: "MongoDB", desc: "NoSQL document collections, CRUD & aggregation pipelines", tag: "NoSQL" },
      { name: "MySQL", desc: "Relational schema design, SQL queries & transactions", tag: "RDBMS" }
    ]
  },
  {
    category: "Frameworks & Web",
    icon: "layers",
    color: "#818cf8",
    description: "Full-stack development frameworks and modern web architectures",
    skills: [
      { name: "MERN Stack", desc: "MongoDB, Express.js, React.js, Node.js full-stack applications", tag: "Full Stack" },
      { name: "React.js", desc: "Dynamic UI, hooks, state management & component lifecycle", tag: "Frontend" },
      { name: "Node.js & Express", desc: "RESTful APIs, routing, middleware & server-side logic", tag: "Backend" }
    ]
  },
  {
    category: "Tools & Ecosystem",
    icon: "tool",
    color: "#a855f7",
    description: "Industry standard developer tools and environments",
    skills: [
      { name: "GitHub", desc: "Git version control, repositories & collaboration", tag: "VCS" },
      { name: "VS Code", desc: "Full-stack web development & debugging", tag: "IDE" },
      { name: "IntelliJ IDEA", desc: "Java development & code inspection", tag: "IDE" }
    ]
  },
  {
    category: "CS Fundamentals",
    icon: "cpu",
    color: "#ec4899",
    description: "Theoretical and architectural foundations of computer science",
    skills: [
      { name: "DSA", desc: "Data Structures & Algorithms problem solving", tag: "Algorithms" },
      { name: "OOP", desc: "Encapsulation, Polymorphism, Inheritance, Abstraction", tag: "Architecture" },
      { name: "DBMS", desc: "Database management, Normalization & ACID", tag: "Data" },
      { name: "Operating Systems", desc: "Process scheduling, Concurrency, Memory management", tag: "Systems" }
    ]
  }
];

export const experienceData = [
  {
    id: "zidio-internship",
    role: "Full Stack Web Development Intern",
    company: "Zidio Development",
    location: "Remote, India",
    period: "2026 (Sep – Nov)",
    badge: "Internship",
    summary: "Engineered IntellMeet, an AI-powered enterprise meeting and collaboration platform featuring WebRTC video conferencing, automated transcription, and real-time collaboration.",
    responsibilities: [
      "Architected and deployed low-latency WebRTC video conferencing and real-time messaging systems using Socket.io and React.",
      "Integrated AI Meeting Intelligence for automated transcription, smart meeting summaries, and action item extraction with task management."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "WebRTC", "Socket.io", "Gemini AI", "Tailwind CSS"]
  },
  {
    id: "techpile-internship",
    role: "Full Stack / Web Development Intern",
    company: "Techpile Technology (P) Ltd., Lucknow",
    location: "Lucknow, India",
    period: "2024 (July - August)",
    badge: "Internship",
    summary: "Engineered core modules and relational database connectivity for web systems.",
    responsibilities: [
      "Developed web application modules implementing student, faculty, course, and attendance management workflows.",
      "Designed and integrated CRUD operations, user authentication, and database connectivity, ensuring efficient data management and a user-friendly interface."
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap", "SQL Server", "ASP.NET MVC", "C#"]
  }
];

export const projectsData = [
  {
    id: "intellmeet",
    title: "IntellMeet",
    subtitle: "AI-Powered Enterprise Meeting & Collaboration Platform",
    period: "Sep – Nov 2026",
    status: "Completed",
    statusColor: "#00f0ff",
    tagline: "AI-powered enterprise meeting and collaboration platform featuring WebRTC video conferencing, automated AI transcription, smart meeting summaries, and integrated Kanban task management.",
    liveUrl: "https://intellmeet-ochre-omega.vercel.app/",
    technologies: [
      "WebRTC",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Gemini AI",
      "Tailwind CSS"
    ],
    features: [
      "Engineered an AI-powered enterprise meeting and collaboration platform during Full Stack Web Development Internship at Zidio Development (Sep–Nov 2026).",
      "Implemented low-latency WebRTC video conferencing with real-time audio/video streaming, live meeting chat, Q&A, and interactive polling.",
      "Integrated AI Meeting Intelligence for automated real-time speech transcription, concise summaries, and action item extraction.",
      "Built integrated Kanban task boards and workspace dashboards to track post-meeting action deliverables and team workflows."
    ],
    architecture: {
      conferencing: "WebRTC Video/Audio Streaming",
      realtime: "Socket.io Bi-directional Messaging",
      aiIntelligence: "Google Gemini / LLM Transcription & Summaries",
      database: "MongoDB Document Storage",
      backend: "Node.js / Express.js REST API",
      frontend: "React.js Dynamic UI"
    },
    visualTheme: "cyan"
  },
  {
    id: "carpet-management-system",
    title: "Carpet Management System",
    subtitle: "MERN Full-Stack Centralized Management System",
    period: "Ongoing (2026)",
    status: "Ongoing",
    statusColor: "#a855f7",
    tagline: "Centralized MERN stack solution to manage carpet inventory, customer details, orders, and sales efficiently.",
    technologies: [
      "MERN Stack",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "Inventory Management"
    ],
    features: [
      "Developed a Carpet Management System to manage carpet inventory, customer details, orders, and sales efficiently through a centralized system.",
      "Implemented features for carpet stock management, order tracking, customer management, and reporting, reducing manual record-keeping and improving data accessibility."
    ],
    architecture: {
      type: "Full-Stack Web Architecture",
      database: "MongoDB Document Storage",
      backend: "Node.js / Express.js REST API",
      frontend: "React.js Dynamic UI"
    },
    visualTheme: "violet"
  }
];

export const educationData = [
  {
    id: "btech",
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Noida Institute of Engineering and Technology, Greater Noida",
    location: "Greater Noida, India",
    period: "Batch (2025 – pursuing)",
    score: "CGPA: 7.82/10",
    highlight: "Undergraduate Degree in Computer Science & Engineering"
  },
  {
    id: "diploma",
    degree: "Diploma — Computer Science & Engineering",
    institution: "Hewett Polytechnic Lucknow",
    location: "Lucknow, India",
    period: "Batch (2022 – 2025)",
    score: "70%",
    highlight: "Engineering Diploma in Computer Science"
  }
];

export const certificationsData = [
  {
    id: "oracle-sql",
    title: "Database Programming with SQL",
    issuer: "Oracle",
    icon: "database",
    badge: "Certified"
  },
  {
    id: "cisco-cybersecurity",
    title: "Intro to Cybersecurity",
    issuer: "Cisco",
    icon: "shield",
    badge: "Certified"
  }
];
