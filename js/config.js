// Portfolio profile data - can be overridden by Admin (saved in localStorage)
const DEFAULT_PROFILE = {
  sectionVisibility: {
    hero: true,
    about: true,
    projects: true,
    education: true,
    experience: true,
    certificates: true,
    contact: true,
    footer: true
  },
  educationLabel: "Education",
  educationTitle: "Where I've studied",
  certificatesLabel: "Certificates",
  certificatesTitle: "Certificates & achievements",
  certificates: [],
  cursorEffect: { type: "sprinkles", intensity: "low" },
  heroBadge: "Open to opportunities",
  aboutLabel: "About me",
  aboutTitle: "A bit about me",
  projectsLabel: "Work",
  projectsTitle: "Selected projects",
  experienceLabel: "Experience",
  experienceTitle: "Where I've worked",
  contactLabel: "Contact",
  contactTitle: "Let's work together",
  name: "Sourav Roy",
  logoText: "Sourav Roy",
  companyName: "SourByte",
  logoLines: ["Sourav Roy", "SourByte"],
  title: "BCA Graduate | Computer Applications",
  tagline: "Fresh graduate with a passion for building software and learning new tech.",
  bio: "I'm a Bachelor of Computer Applications (BCA) graduate, eager to start my career in software development. I enjoy coding, problem-solving, and exploring web technologies. Looking for opportunities where I can grow and contribute.",
  email: "your.email@example.com",
  phone: "+91 00000 00000",
  location: "India",
  cvUrl: "assets/cv/sample-cv.pdf",
  cvPath: "",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SourByte",
  avatarPath: "",
  social: {
    github: "https://github.com/SourByte",
    linkedin: "https://linkedin.com/in/sourbyte",
    twitter: "https://twitter.com/sourbyte",
    dribbble: "",
    behance: ""
  },
  skills: [
    { name: "Programming (C / C++ / Java)", level: 85 },
    { name: "HTML / CSS / JavaScript", level: 82 },
    { name: "Data Structures & Algorithms", level: 78 },
    { name: "DBMS & SQL", level: 80 },
    { name: "Web Development", level: 75 },
    { name: "Computer Fundamentals", level: 88 }
  ],
  projects: [
    {
      title: "Academic Project",
      description: "A practical project built during BCA—focused on real-world application of programming and database concepts.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["Java", "DBMS", "Swing"],
      link: "https://github.com/SourByte",
      github: "https://github.com/SourByte"
    },
    {
      title: "Portfolio Website",
      description: "Responsive personal portfolio with modern UI, animations, and contact form—built with vanilla HTML, CSS & JS.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "#",
      github: "https://github.com/SourByte"
    },
    {
      title: "Mini Web Apps",
      description: "Small web-based tools and demos to practice front-end skills and user interaction.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
      tags: ["JavaScript", "HTML", "CSS"],
      link: "https://github.com/SourByte",
      github: "https://github.com/SourByte"
    }
  ],
  education: [
    { degree: "BCA — Bachelor of Computer Applications", institution: "Your College Name", period: "2021 – 2024", summary: "Completed degree with focus on programming, databases, web technologies, and computer fundamentals." },
    { degree: "Higher Secondary", institution: "Your School Name", period: "2019 – 2021", summary: "Science stream with Computer Science." }
  ],
  experience: [
    { role: "Intern / Trainee", company: "Company Name", period: "Future", summary: "Add your work experience here once you start working." }
  ]
};

// Get profile: use saved from admin if available
function getProfile() {
  try {
    const saved = localStorage.getItem("portfolio_profile");
    if (saved) {
      return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
    }
  } catch (e) {}
  return { ...DEFAULT_PROFILE };
}

// Save profile from admin
function saveProfile(profile) {
  localStorage.setItem("portfolio_profile", JSON.stringify(profile));
}
