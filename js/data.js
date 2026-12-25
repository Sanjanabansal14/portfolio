/* =====================================================================
   EDIT YOUR DETAILS HERE. Everything on the website comes from this object.
   ===================================================================== */
const ME = {
  name: "Your Name",
  short: "YN",
  role: "Full Stack Developer",
  email: "you@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  resume: "resume.pdf",
  location: "India",
  skillsLine: ["React", "Node", "Java"],

  /* Each profile sees a different hero. Change emojis/colors/text freely. */
  profiles: [
    { id: "recruiter", label: "Recruiter", sub: "Hire me", emoji: "👔", c1: "#2563eb", c2: "#60a5fa", accent: "#f4263a",
      title: "Hire the <em>developer</em> who ships.",
      text: "Clean code, fast delivery and a team player. Here is everything you need to decide in under 2 minutes.", cta: "Play Resume" },
    { id: "developer", label: "Developer", sub: "Talk code", emoji: "🧑‍💻", c1: "#16a34a", c2: "#86efac", accent: "#22c55e",
      title: "Yes, <em>I write</em> tests. Sometimes.",
      text: "React, Node, Java and a lot of curiosity. Browse the stack, the side projects and the bugs I survived.", cta: "Play Resume" },
    { id: "friend", label: "Stalker", sub: "Peek around", emoji: "🕵️", c1: "#9333ea", c2: "#d8b4fe", accent: "#a855f7",
      title: "Welcome. <em>Make yourself</em> at home.",
      text: "Yes, this whole site is my idea. No, I won't tell you how many hours it took. Scroll and enjoy.", cta: "Play Resume" },
    { id: "adventurer", label: "Adventurer", sub: "Explore", emoji: "🚀", c1: "#f59e0b", c2: "#fde68a", accent: "#f59e0b",
      title: "Every project is a <em>new adventure</em>.",
      text: "From first line of code to deployed product. Start with the Top 10 skills row and see where it takes you.", cta: "Play Resume" }
  ],

  about: "Write 2-3 lines about yourself here: your college or university, what you study, what you love building and what you want to do next.",

  projects: [
    { title: "E-Commerce App", emoji: "🛒", c1: "#ef4444", c2: "#7f1d1d", tag: "React · Node · MongoDB", match: "98% Match", year: "2025",
      desc: "A full shopping website with login, product search, cart, online payments and an admin dashboard.",
      points: ["JWT authentication and protected routes", "Cart and order history", "Admin panel to manage products"],
      stack: ["React", "Node.js", "Express", "MongoDB"], live: "#", code: "#" },
    { title: "Task Manager", emoji: "✅", c1: "#0ea5e9", c2: "#1e3a8a", tag: "React · Firebase", match: "96% Match", year: "2025",
      desc: "Kanban-style productivity app with drag and drop, labels, dark mode and due-date reminders.",
      points: ["Real-time sync using Firebase", "Drag and drop between columns", "Works great on mobile"],
      stack: ["React", "Firebase", "Tailwind"], live: "#", code: "#" },
    { title: "Weather Dashboard", emoji: "⛅", c1: "#14b8a6", c2: "#134e4a", tag: "JavaScript · API", match: "94% Match", year: "2024",
      desc: "Live weather and 5-day forecast for any city with animated icons and a clean UI.",
      points: ["Uses a public weather API", "Search with autocomplete", "Saves recent cities locally"],
      stack: ["JavaScript", "REST API", "CSS"], live: "#", code: "#" },
    { title: "Chat Room", emoji: "💬", c1: "#a855f7", c2: "#4c1d95", tag: "Socket.io · Node", match: "93% Match", year: "2024",
      desc: "Real-time chat app with rooms, typing indicators and online users list.",
      points: ["WebSockets with Socket.io", "Multiple chat rooms", "Emoji support"],
      stack: ["Node.js", "Socket.io", "React"], live: "#", code: "#" },
    { title: "Student Portal", emoji: "🎓", c1: "#f59e0b", c2: "#78350f", tag: "Java · Spring Boot · MySQL", match: "91% Match", year: "2024",
      desc: "Backend-heavy portal for attendance, marks and notices built with a clean REST API.",
      points: ["Role based access (student/teacher)", "MySQL with JPA", "Swagger documented API"],
      stack: ["Java", "Spring Boot", "MySQL"], live: "#", code: "#" }
  ],

  skills: [
    { title: "JavaScript", emoji: "🟨", c1: "#eab308", c2: "#713f12", tag: "Language", match: "Level 90%", desc: "Modern ES6+, async code, DOM and everything in between.", stack: ["ES6+", "Async/Await", "DOM"] },
    { title: "React", emoji: "⚛️", c1: "#06b6d4", c2: "#164e63", tag: "Frontend", match: "Level 88%", desc: "Hooks, context, routing and building reusable components.", stack: ["Hooks", "Router", "Redux"] },
    { title: "Node.js", emoji: "🟩", c1: "#22c55e", c2: "#14532d", tag: "Backend", match: "Level 82%", desc: "REST APIs, authentication, file uploads and databases.", stack: ["Express", "JWT", "REST"] },
    { title: "Java", emoji: "☕", c1: "#f97316", c2: "#7c2d12", tag: "Language", match: "Level 80%", desc: "OOP, collections and backend development with Spring Boot.", stack: ["OOP", "Spring Boot", "JPA"] },
    { title: "HTML & CSS", emoji: "🎨", c1: "#ec4899", c2: "#831843", tag: "Frontend", match: "Level 92%", desc: "Responsive layouts, animations, Flexbox and Grid.", stack: ["Flexbox", "Grid", "Animations"] },
    { title: "MongoDB", emoji: "🍃", c1: "#10b981", c2: "#064e3b", tag: "Database", match: "Level 78%", desc: "Schema design, aggregation and Mongoose.", stack: ["Mongoose", "Atlas"] },
    { title: "SQL", emoji: "🗄️", c1: "#3b82f6", c2: "#1e3a8a", tag: "Database", match: "Level 76%", desc: "Joins, indexes and designing normalised tables.", stack: ["MySQL", "PostgreSQL"] },
    { title: "Git & GitHub", emoji: "🌿", c1: "#f43f5e", c2: "#881337", tag: "Tools", match: "Level 85%", desc: "Branching, pull requests and team workflows.", stack: ["Git", "GitHub"] },
    { title: "Tailwind CSS", emoji: "🌬️", c1: "#0ea5e9", c2: "#0c4a6e", tag: "Frontend", match: "Level 84%", desc: "Utility-first styling that ships fast.", stack: ["Utilities", "Responsive"] },
    { title: "Problem Solving", emoji: "🧠", c1: "#8b5cf6", c2: "#3b0764", tag: "Mindset", match: "Level 87%", desc: "Data structures, algorithms and breaking big problems into small ones.", stack: ["DSA", "Logic"] }
  ],

  experience: [
    { title: "Software Developer", emoji: "💼", c1: "#6366f1", c2: "#312e81", tag: "Company Name", match: "Season 2", year: "2024 - Now",
      desc: "Built and maintained responsive web apps used by real customers.",
      points: ["Improved page load speed by 40%", "Worked in an Agile team of 5", "Reviewed pull requests weekly"], stack: ["React", "Node.js", "AWS"] },
    { title: "Developer Intern", emoji: "🧑‍🏫", c1: "#f43f5e", c2: "#4c0519", tag: "Another Company", match: "Season 1", year: "2023",
      desc: "Developed REST APIs and connected them with the frontend.",
      points: ["Fixed 50+ bugs", "Wrote unit tests", "Shipped 3 features"], stack: ["Java", "Spring Boot", "MySQL"] },
    { title: "B.Tech in Computer Science", emoji: "🎓", c1: "#14b8a6", c2: "#042f2e", tag: "Your University", match: "Origin Story", year: "2019 - 2023",
      desc: "Studied core computer science and built many projects.",
      points: ["CGPA: 8.5", "Coding club member", "Hackathon participant"], stack: ["DSA", "DBMS", "OS", "Networks"] }
  ],

  learning: [
    { title: "TypeScript", emoji: "🔷", c1: "#3b82f6", c2: "#172554", tag: "Learning", match: "In progress", progress: 60, desc: "Adding types to my React projects.", stack: ["Types", "Generics"] },
    { title: "System Design", emoji: "🏗️", c1: "#f59e0b", c2: "#451a03", tag: "Learning", match: "In progress", progress: 35, desc: "Scalable architecture, caching and load balancing.", stack: ["Scaling", "Caching"] },
    { title: "Docker & Cloud", emoji: "🐳", c1: "#0ea5e9", c2: "#082f49", tag: "Learning", match: "In progress", progress: 45, desc: "Containerising apps and deploying on AWS.", stack: ["Docker", "AWS"] },
    { title: "Next.js", emoji: "▲", c1: "#71717a", c2: "#18181b", tag: "Learning", match: "In progress", progress: 25, desc: "Server rendering and full stack React.", stack: ["SSR", "Routing"] }
  ]
};
/* ===================== END OF EDIT AREA ===================== */
