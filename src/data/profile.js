/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE — this is the single source of truth for the site.
 *  Update your links, projects, certifications and resume as they evolve.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Deepika PS",
  role: "Computer Science & Engineering Student | Aspiring Software Developer",
  tagline:
    "I'm passionate about building meaningful technology and exploring how Artificial Intelligence can solve real-world problems, especially in healthcare.",
  email: "dd9970723@gmail.com",
  location: "Shivamogga, Karnataka, India",
  // TODO: Replace with your real profile URLs
  github: "https://github.com/your-username", // ← placeholder
  linkedin: "https://www.linkedin.com/in/your-username", // ← placeholder
  // Place your real resume PDF at public/Deepika-PS-Resume.pdf
  resume: "/Deepika-PS-Resume.pdf",
  image: "/deephoto.jpeg",
};

export const about = {
  text: "I'm a Computer Science and Engineering student at PESITM College, Shivamogga, affiliated with Visvesvaraya Technological University (VTU). I have foundational knowledge of C, Python and Java. I'm interested in AI, healthcare technology and practical problem-solving. I enjoy learning new technologies, collaborating with teams and participating in hackathons.",
  facts: [
    { icon: "GraduationCap", label: "Education", value: "B.E. Computer Science & Engineering" },
    { icon: "School", label: "College", value: "PESITM College, Shivamogga" },
    { icon: "BookOpen", label: "Current Semester", value: "3rd Semester" },
    { icon: "Sparkles", label: "Interests", value: "AI, Healthcare Tech, Software Development" },
  ],
};

// Add new skills here as you learn them. No proficiency claims — just categories.
export const skills = [
  {
    category: "Programming Languages",
    icon: "Code2",
    items: [
      { name: "C", icon: "Terminal" },
      { name: "Python", icon: "Braces" },
      { name: "Java", icon: "Coffee" },
    ],
  },
  {
    category: "Learning Next",
    icon: "TrendingUp",
    hint: "This space grows as I do — new technologies will be added here.",
    items: [
      { name: "Web Development (HTML/CSS/JS)", icon: "Globe" },
      { name: "Artificial Intelligence & ML basics", icon: "Brain" },
    ],
  },
];

export const projects = [
  {
    title: "DCodeX – AI-Based Skin Condition Project",
    domain: "Artificial Intelligence and Healthcare",
    role: "Team Member",
    status: "In Progress",
    description:
      "A college mini-project focused on AI-based skin-condition analysis. The project is currently in progress — details about the approach, models and outcomes will be documented here as the work develops.",
    image: "/project-placeholder.svg",
    techStack: ["To be added", "To be added"], // ← placeholders: e.g. Python, TensorFlow, etc.
    contributions: [
      "My specific contributions will be listed here as the project progresses. (Editable placeholder)",
    ],
    github: "", // ← placeholder: add repository link
    demo: "", // ← placeholder: add live demo link
  },
  // Add more projects as objects here
];

export const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    school: "PESITM College, Shivamogga",
    board: "Visvesvaraya Technological University (VTU)",
    period: "2025 – Present",
    note: "Currently pursuing 3rd semester.",
  },
];

export const certifications = [
  // TODO: Add your real certifications as you earn them.
  // { title: "", platform: "", date: "", link: "" }
  {
    title: "Your certification title goes here",
    platform: "Issuing platform",
    date: "Completion date",
    link: "",
  },
];

export const interests = [
  { label: "Artificial Intelligence", icon: "Brain" },
  { label: "Healthcare Technology", icon: "HeartPulse" },
  { label: "Hackathons", icon: "Trophy" },
  { label: "Collaborative Problem Solving", icon: "Users" },
  { label: "Continuous Learning", icon: "BookOpen" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Beyond Coding", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];

// ── Work Experience ─────────────────────────────────────────────────────────
// TODO: Fill in exact details once provided. Nothing here is invented.
export const workExperience = [
  {
    company: "Kairo",
    role: "Your role at Kairo", // ← placeholder
    period: "Start date – Present", // ← placeholder
    location: "Location", // ← placeholder
    description:
      "A brief description of what you do at Kairo will go here once the details are confirmed. (Editable placeholder)",
    responsibilities: [
      "Responsibility or task 1 will be listed here. (Editable placeholder)",
      "Responsibility or task 2. (Editable placeholder)",
    ],
    technologies: ["To be added", "To be added"], // ← placeholder
    achievements: [
      "Achievement or milestone will be listed here. (Editable placeholder)",
    ],
    logo: null, // optional: "/kairo-logo.svg"
  },
];
