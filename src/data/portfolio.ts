/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update your personal links, profile picture, resume file, and project
 * screenshots right here in one place.
 */

export interface SkillItem {
  name: string;
  stage: string;
  level: number; // Visual indicator percentage (0-100), kept honest to current semester
  iconName: 'python' | 'c' | 'html' | 'css' | 'javascript' | 'uiux' | 'problem' | 'git';
}

export interface SkillCategory {
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  features?: string[];
  technologies: string[];
  image: string;
  imagePlaceholderNote: string;
  githubUrl: string;
  liveDemoUrl: string;
  isPlaceholderLinks: boolean;
}

export interface EducationItem {
  degree: string;
  branch: string;
  institution: string;
  location: string;
  status: string;
  period: string;
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    firstName: 'Rizwan',
    fullName: 'P MOHAMMED RIZWAN KHAN',
    brandMark: 'Rizwan Khan',
    role: 'AI/ML Student · Aspiring Software Developer',
    badgeLabel: 'B.Tech AIML · 3rd Semester',
    university: 'REVA University',
    location: 'Bengaluru, India',
    degree: 'B.Tech',
    branch: 'Artificial Intelligence and Machine Learning (AIML)',
    semester: '3rd Semester',
    heroHeadline: "Hi, I'm Rizwan.",
    heroSubheadline: 'Building Ideas Into Digital Experiences.',
    shortIntro:
      "I'm an Artificial Intelligence and Machine Learning student interested in building meaningful digital experiences and solving real-world problems through technology. I'm currently developing my programming, web development, and problem-solving skills while exploring the possibilities of AI.",
    // Replace with your real photo by placing it in /public/images/profile.jpg
    // and updating this path to "/images/profile.jpg"
    profileImage: '/src/assets/images/rizwan_profile_placeholder_1796961150587.jpg',
    // Place your PDF resume in /public/resume/Rizwan_Khan_Resume.pdf
    resumePath: '/resume/Rizwan_Khan_Resume.pdf',
    resumeFileName: 'P_Mohammed_Rizwan_Khan_Resume.pdf',
  },

  socials: {
    // Replace these placeholders with your real profile URLs and email
    email: 'your.email@example.com',
    githubUrl: 'https://github.com/your-github-username',
    githubHandle: 'github.com/your-github-username',
    linkedinUrl: 'https://linkedin.com/in/your-linkedin-profile',
    linkedinHandle: 'linkedin.com/in/your-linkedin-profile',
    isPlaceholder: true,
  },

  about: {
    lead: "I'm a third-semester B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.",
    paragraphs: [
      'My academic journey started with a curiosity about how software systems think, respond, and solve everyday human problems. Today, I spend my time strengthening core computer science fundamentals while building practical web interfaces and structured software concepts.',
      'I am deeply drawn to both Artificial Intelligence and full-stack software engineering—combining analytical problem solving with thoughtful, user-centered product design. Every project is an opportunity to learn a new pattern, refine my code quality, and move closer to becoming a well-rounded software developer.',
    ],
    pillars: [
      {
        title: 'Academic Foundation',
        detail: 'Pursuing B.Tech in AIML (3rd Semester) at REVA University with focus on logic, programming, and algorithms.',
      },
      {
        title: 'AI & Software Craft',
        detail: 'Bridging machine intelligence concepts with clean, intuitive web applications.',
      },
      {
        title: 'Continuous Growth',
        detail: 'Committed to learning modern tools, writing readable code, and building real-world solutions.',
      },
    ],
  },

  skills: [
    {
      title: 'Programming',
      summary: 'Core languages used for logic building, structured problem solving, and coursework.',
      items: [
        { name: 'Python', stage: 'Core Foundation', level: 65, iconName: 'python' },
        { name: 'C', stage: 'Core Foundation', level: 60, iconName: 'c' },
      ],
    },
    {
      title: 'Web Development',
      summary: 'Foundational frontend technologies for crafting responsive, accessible interfaces.',
      items: [
        { name: 'HTML', stage: 'Active Practice', level: 72, iconName: 'html' },
        { name: 'CSS', stage: 'Active Practice', level: 68, iconName: 'css' },
        { name: 'JavaScript', stage: 'Building Projects', level: 58, iconName: 'javascript' },
      ],
    },
    {
      title: 'Other Skills',
      summary: 'Design thinking, analytical approaches, and collaborative version control workflows.',
      items: [
        { name: 'UI/UX Design', stage: 'Active Practice', level: 62, iconName: 'uiux' },
        { name: 'Problem Solving', stage: 'Continuous Learning', level: 60, iconName: 'problem' },
        { name: 'Git & GitHub', stage: 'Active Practice', level: 64, iconName: 'git' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'smart-part',
      index: '01',
      title: 'SMART PART – Parking Management QR Generator',
      subtitle: 'Concept & System Architecture',
      category: 'Web & Management System',
      description:
        'A smart parking management concept designed to simplify visitor registration and parking management using QR codes.',
      features: [
        'QR-based visitor registration',
        'Digital visitor passes',
        'Parking allocation',
        'Visitor entry and exit management',
        'Security dashboard',
        'Admin dashboard',
      ],
      // Update with the exact technologies you finalize for this project
      technologies: ['HTML', 'CSS', 'JavaScript', 'QR Pass Logic (Editable)'],
      // Replace with your real screenshot in /public/images/smart-part.png
      image: '/src/assets/images/smart_part_preview_1796961152205.jpg',
      imagePlaceholderNote: 'Concept preview placeholder — replace with project screenshot',
      githubUrl: 'https://github.com/your-github-username/smart-part',
      liveDemoUrl: '#smart-part-demo-placeholder',
      isPlaceholderLinks: true,
    },
    {
      id: 'medibridge',
      index: '02',
      title: 'MediBridge',
      subtitle: 'Healthcare Accessibility Concept',
      category: 'Healthcare Digital Solution',
      description:
        'A healthcare-related project focused on creating a digital solution to improve accessibility and simplify healthcare-related interactions.',
      features: [
        'Accessible patient-first interface concept',
        'Streamlined healthcare interaction flows',
        'Clear information hierarchy for appointments and records',
      ],
      // Update with the exact technologies you finalize for this project
      technologies: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design (Editable)'],
      // Replace with your real screenshot in /public/images/medibridge.png
      image: '/src/assets/images/medibridge_preview_1796961152641.jpg',
      imagePlaceholderNote: 'Concept preview placeholder — replace with project screenshot',
      githubUrl: 'https://github.com/your-github-username/medibridge',
      liveDemoUrl: '#medibridge-demo-placeholder',
      isPlaceholderLinks: true,
    },
  ] as ProjectItem[],

  education: [
    {
      degree: 'B.Tech – Artificial Intelligence and Machine Learning',
      branch: 'School of Computer Science & Engineering (AIML)',
      institution: 'REVA University',
      location: 'Bengaluru, Karnataka',
      status: 'Currently pursuing – 3rd Semester',
      period: '2025 – Present',
      highlights: [
        'Building core programming fluency in Python and C.',
        'Studying foundational computer science, mathematics, and algorithmic thinking.',
        'Exploring web development and UI/UX design alongside AIML coursework.',
      ],
    },
  ] as EducationItem[],

  learning: [
    {
      title: 'Artificial Intelligence',
      note: 'Understanding intelligent agents, problem formulation, and modern AI capabilities.',
    },
    {
      title: 'Machine Learning',
      note: 'Exploring supervised models, data preparation, and mathematical intuition.',
    },
    {
      title: 'Python Programming',
      note: 'Writing clean, modular Python scripts and practicing problem-solving patterns.',
    },
    {
      title: 'Data Structures & Algorithms',
      note: 'Strengthening analytical thinking across arrays, trees, recursion, and complexity.',
    },
    {
      title: 'Web Development',
      note: 'Crafting responsive layouts, interactive JavaScript logic, and clean frontends.',
    },
    {
      title: 'Software Engineering',
      note: 'Learning version control, modular architecture, and maintainable code practices.',
    },
  ],

  interests: [
    {
      title: 'Technology',
      description: 'Following advancements in AI systems, developer tools, and modern web platforms.',
    },
    {
      title: 'Travelling',
      description: 'Discovering new places, perspectives, and cultures outside the screen.',
    },
    {
      title: 'Exploring New Ideas',
      description: 'Questioning how everyday workflows can be simplified through thoughtful design.',
    },
    {
      title: 'Building Creative Projects',
      description: 'Turning rough concepts and sketches into interactive digital prototypes.',
    },
    {
      title: 'Learning New Skills',
      description: 'Staying curious and expanding technical and creative capabilities step by step.',
    },
  ],
};
