export const personalInfo = {
  name: "Ankit Kumar",
  roleTitle: "Full Stack Developer",
  tagline: "Building Scalable MERN Applications & Data-Driven Experiences.",
  contact: {
    email: "ankitpatna234@gmail.com",
    phone: "+91-9162665338",
    github: "github.com/ankitsingh9162",
    linkedin: "linkedin.com/in/ankit-kumar",
  },
  location: "Phagwara, Punjab & Patna, India",
};

export const skills = {
  Languages: ["C++", "C", "JavaScript"],
  Frameworks: ["Node.js", "React.js", "Express.js"],
  Database: ["MongoDB", "SQL"],
  Tools: ["Power BI", "Jupyter Notebook", "VS Code", "Git/GitHub", "Postman"],
  "Soft Skills": ["Problem-Solving", "Team Collaboration", "Adaptability"],
};

export const projects = [
  {
    id: "employee-iq",
    title: "Employee-IQ \u2013 AI Powered Employee Productivity Dashboard",
    subtitle: "MERN & AI Productivity Platform",
    period: "Mar' 26 \u2013 Apr' 26",
    description:
      "Built a MERN-based platform to manage 50+ employees and 200+ tasks efficiently, featuring role-based JWT dashboards, AI-driven workload insights, real-time Socket.io task updates, and interactive KPI analytics.",
    problem:
      "Teams managing dozens of contributors and hundreds of concurrent tasks often lack real-time visibility into bottlenecks, delays, and role-scoped accountability.",
    solution:
      "Employee-IQ unifies task management and AI-assisted performance insights inside role-based MERN dashboards secured by JWT and OAuth, with instant Socket.io updates and 5+ interactive KPI charts.",
    features: [
      "Manage 50+ employees and 200+ tasks efficiently",
      "Role-based dashboards with JWT & OAuth authentication",
      "AI-driven insights for workload, delays, and productivity trends",
      "Real-time task updates integrated with Socket.io",
      "Analytics dashboards with 5+ KPI metrics and interactive charts",
    ],
    workflow: [
      "Users sign in via JWT and OAuth to access role-based dashboards",
      "Managers assign and organize 200+ tasks across 50+ employees",
      "Socket.io pushes live task status updates without page reloads",
      "AI analytics evaluate workload distribution, delays, and team trends",
      "Interactive charts visualize 5+ core KPI metrics in real time",
    ],
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
      "JWT",
      "OAuth",
      "Socket.io",
    ],
    deployment: null,
    github: "https://github.com/ankitsingh9162",
    live: null,
    image: "/images/employee-iq.jpg",
    gallery: [
      "/images/employee-iq.jpg",
      "/images/tech/ai-brain.png",
      "/images/tech/monitor.png",
    ],
  },
  {
    id: "government-scheme-finder",
    title: "Government Scheme Finder \u2013 Eligibility Discovery Platform",
    subtitle: "Full Stack Civic Web Platform",
    period: "Jan' 26 \u2013 Feb' 26",
    description:
      "Developed a responsive web platform helping users explore 35+ government schemes based on eligibility criteria, powered by 10+ JWT-authenticated REST APIs and deployed via CI/CD cloud pipelines.",
    problem:
      "Public welfare and support schemes are often scattered across fragmented portals, making it difficult for citizens to quickly discover programs they qualify for.",
    solution:
      "Government Scheme Finder delivers a fast, mobile-ready React and Tailwind CSS experience connected to 10+ secure Express REST APIs, MongoDB/Mongoose persistence, and automated CI/CD cloud deployment.",
    features: [
      "Explore 35+ government schemes filtered by eligibility criteria",
      "10+ REST APIs with JWT & OAuth-based access control",
      "Responsive cross-device UI built with React.js & Tailwind CSS",
      "Structured data layer using Axios and Mongoose",
      "CI/CD cloud deployment with real-time data updates",
    ],
    workflow: [
      "User enters demographic and eligibility filters in the React interface",
      "Axios sends authenticated requests to 10+ Express REST APIs",
      "JWT and OAuth enforce secure, controlled user access",
      "MongoDB and Mongoose match eligible programs across 35+ schemes",
      "CI/CD cloud pipeline ensures continuous delivery and live updates",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "OAuth",
      "Axios",
      "Mongoose",
    ],
    deployment: {
      infrastructure: "Cloud Infrastructure",
      pipeline: "CI/CD Automated Updates",
    },
    github: "https://github.com/ankitsingh9162",
    live: null,
    image: "/images/scheme-finder.jpg",
    gallery: [
      "/images/scheme-finder.jpg",
      "/images/tech/server.png",
      "/images/tech/code.png",
    ],
  },
];

export const training = [
  {
    title: "From Data to Insights",
    organization: "Center for Professional Enhancement",
    period: "Jun' 25 \u2013 Jul' 25",
    highlights: [
      "Performed end-to-end data handling, from data collection to generating actionable insights.",
      "Conducted data cleaning, preprocessing, exploratory data analysis (EDA), and visualization using Python.",
      "Worked on machine learning fundamentals using real-world datasets.",
    ],
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "EDA", "Data Preprocessing"],
  },
];

export const certificates = [
  {
    title: "NPTEL Online Certification in Cloud Computing",
    issuer: "NPTEL",
    date: "Apr' 25",
  },
  {
    title: "NeoColab Certification in C++",
    issuer: "IamNeo",
    date: "May' 24",
  },
  {
    title: "Responsive Web Design",
    issuer: "FreeCodeCamp",
    date: "Oct' 23",
  },
];

export const achievements = [
  {
    year: "Nov' 25",
    title: "Solved 300+ Problems on LeetCode & GFG",
    tag: "LeetCode 200+ Problems Badge",
    description:
      "Earned the official LeetCode 200+ Problems Badge while consistently solving 300+ data structures and algorithms problems across LeetCode and GeeksforGeeks.",
  },
  {
    year: "Jun' 25",
    title: "Community Service Internship with an NGO",
    tag: "100+ Students Mentored",
    description:
      "Awarded for outstanding contribution through mentoring 100+ students in foundational technical knowledge.",
  },
  {
    year: "Mar' 25",
    title: "Hackathon: Binary Blitz \u2014 6th Rank",
    tag: "Organized by LPU",
    description:
      "Participated and secured 6th rank in the Binary Blitz Hackathon organized by Lovely Professional University.",
  },
];

export const education = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology \u2014 Computer Science and Engineering",
    score: "CGPA: 7.91",
    period: "Aug' 23 \u2013 Present",
  },
  {
    institution: "Doon Global Academy",
    location: "Indira Nagar, Patna",
    degree: "Intermediate",
    score: "Percentage: 74%",
    period: "Apr' 22 \u2013 Mar' 23",
  },
  {
    institution: "Patna St. Michael School",
    location: "Ashok Nagar, Patna",
    degree: "Matriculation",
    score: "Percentage: 71%",
    period: "Apr' 20 \u2013 Mar' 21",
  },
];
