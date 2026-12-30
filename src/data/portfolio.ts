/* ============================================================
 * EDIT PERSONAL INFORMATION HERE
 * Change name, title, bio, and contact details below
 * ============================================================ */
export const personalInfo = {
  name: 'Asadullah Akbarzai',
  title: 'Full Stack Web Developer',
  experience: '3+ Years Experience',
  bio: 'I build modern, responsive and user-friendly websites and web applications with clean interfaces, reliable functionality, strong performance and security in mind.',
  email: 'asadullahakbarzai12@gmail.com',
  phone: '+93 779 741 645',
  location: 'Khost, Afghanistan',
  photoUrl: `${import.meta.env.BASE_URL}asad.jpg`,
  cvUrl: `${import.meta.env.BASE_URL}cv/Asadullah_Akbarzai_CV.pdf`,
};

/* ============================================================
 * EDIT ABOUT SECTION INFO CARDS HERE
 * ============================================================ */
export const aboutCards = [
  { label: 'Full Stack Web Developer', icon: 'Code2' },
  { label: '3+ Years Experience', icon: 'Briefcase' },
  { label: 'Sheikh Zayed University — Final Year', icon: 'GraduationCap' },
  { label: 'Technical Institute', icon: 'Wrench' },
  { label: 'Khost, Afghanistan', icon: 'MapPin' },
];

/* ============================================================
 * EDIT SKILLS HERE
 * Add or remove technologies in each category
 * ============================================================ */
export const skillCategories = [
  {
    title: 'Frontend',
    icon: 'Layout',
    skills: [
      { name: 'HTML5', icon: 'Code' },
      { name: 'CSS3', icon: 'Palette' },
      { name: 'JavaScript', icon: 'FileCode' },
      { name: 'Bootstrap', icon: 'Grid3x3' },
      { name: 'Tailwind CSS', icon: 'Wind' },
      { name: 'React.js', icon: 'Atom' },
      { name: 'Next.js', icon: 'Triangle' },
    ],
  },
  {
    title: 'Backend',
    icon: 'Server',
    skills: [
      { name: 'PHP', icon: 'FileCode' },
      { name: 'Laravel', icon: 'Gem' },
      { name: 'Node.js', icon: 'Hexagon' },
      { name: 'Express.js', icon: 'Box' },
    ],
  },
  {
    title: 'Database',
    icon: 'Database',
    skills: [
      { name: 'MySQL', icon: 'Database' },
      { name: 'MongoDB', icon: 'Database' },
    ],
  },
  {
    title: 'Tools',
    icon: 'Wrench',
    skills: [
      { name: 'Git', icon: 'GitBranch' },
      { name: 'GitHub', icon: 'Github' },
      { name: 'VS Code', icon: 'Code' },
      { name: 'Figma', icon: 'PenTool' },
    ],
  },
];

/* ============================================================
 * EDIT SERVICES HERE
 * Add or remove service cards below
 * ============================================================ */
export const services = [
  { title: 'Web Development', description: 'Modern websites and web applications.', icon: 'Globe' },
  { title: 'Frontend Development', description: 'Responsive and interactive user interfaces.', icon: 'Monitor' },
  { title: 'Backend Development', description: 'Reliable server-side applications and APIs.', icon: 'Server' },
  { title: 'Database Development', description: 'Structured and efficient database solutions.', icon: 'Database' },
  { title: 'Web Application Development', description: 'Functional applications designed around user needs.', icon: 'AppWindow' },
  { title: 'Responsive Web Design', description: 'Modern experiences for mobile, tablet and desktop.', icon: 'Smartphone' },
];

/* ============================================================
 * ADD PROJECTS HERE
 * Add, remove, or edit projects below
 * category must be one of: 'Frontend', 'Full Stack', 'Web Applications'
 * ============================================================ */
export const projectCategories = ['All', 'Web Applications', 'Education', 'Community'];

export const projects = [
  {
    title: 'MATUN 360',
    description: 'A modern digital platform designed to bring essential services, information, and community connections together in one accessible experience.',
    technologies: ['Web Platform', 'Responsive Design', 'Community'],
    image: 'https://images.pexels.com/photos/17572608/pexels-photo-17572608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Community',
    projectInfo: 'Digital community platform',
  },
  {
    title: 'AfghanConnect',
    description: 'A community-focused web application created to help people connect, discover opportunities, and share useful resources.',
    technologies: ['Web Application', 'Community', 'Responsive UI'],
    image: 'https://images.pexels.com/photos/33043927/pexels-photo-33043927.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Community',
    projectInfo: 'Connection and resources platform',
  },
  {
    title: 'AI StudyMate',
    description: 'An education-focused study companion concept that helps students organize learning and interact with AI-powered study tools.',
    technologies: ['AI Study Tool', 'Education', 'Web Application'],
    image: 'https://images.pexels.com/photos/39190802/pexels-photo-39190802.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Education',
    projectInfo: 'AI-powered learning companion',
  },
  {
    title: 'UAAMIS',
    description: 'A collaborative university final-semester web application project developed by a five-member team at Shaikh Zayed University.',
    technologies: ['Web Application', 'University Project', 'Team of 5'],
    image: 'https://images.pexels.com/photos/16420473/pexels-photo-16420473.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Web Applications',
    projectInfo: 'Final-Semester Project · Shaikh Zayed University · Team: 5 Members',
  },
];

/* ============================================================
 * EDIT EDUCATION HERE
 * ============================================================ */
export const education = [
  {
    institution: 'Sheikh Zayed University',
    degree: 'Final Year — Current',
    description: 'Pursuing a degree in Computer Science at Sheikh Zayed University, Khost, Afghanistan.',
    period: 'Current',
    icon: 'GraduationCap',
  },
  {
    institution: 'Technical Institute',
    degree: 'Technical Education',
    description: 'Completed technical education with focus on programming and computer systems.',
    period: 'Completed',
    icon: 'Wrench',
  },
];

/* ============================================================
 * EDIT SOCIAL MEDIA LINKS HERE
 * Replace '#' with your real profile URLs
 * ============================================================ */
export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/asadullahakbarz12-bit', icon: 'Github' },
  { name: 'Instagram', url: 'https://www.instagram.com/asadullah.akbarzai', icon: 'Instagram' },
  { name: 'Facebook', url: 'https://www.facebook.com/share/1FBV8XGfmZ/', icon: 'Facebook' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/asadullah-akbarzai-a43b8237a', icon: 'Linkedin' },
  { name: 'WhatsApp', url: 'https://wa.me/93779741645', icon: 'MessageCircle' },
];

/* ============================================================
 * EDIT CONTACT INFORMATION HERE
 * ============================================================ */
export const contactInfo = {
  heading: "Let's Build Something Together",
  description: 'Have a project idea or looking for a web developer? Let me create something modern, useful and secure.',
  email: 'asadullahakbarzai12@gmail.com',
  phone: '+93 779 741 645',
};

/* ============================================================
 * EDIT CV / WORK EXPERIENCE HERE
 * Add, remove, or edit work experience entries for your CV
 * ============================================================ */
export const cvExperience = [
  {
    role: 'Full Stack Web Developer',
    company: 'Freelance',
    period: '2023 — Present',
    location: 'Khost, Afghanistan',
    highlights: [
      'Built and deployed modern, responsive web applications using React.js, Next.js, and Tailwind CSS.',
      'Developed secure RESTful APIs with Node.js, Express.js, and Laravel for client projects.',
      'Designed and optimized MySQL and MongoDB database schemas for e-commerce, management, and social platforms.',
      'Integrated third-party services including payment gateways, authentication systems, and cloud storage.',
      'Collaborated with clients to translate business requirements into scalable technical solutions.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Self-Directed Projects',
    period: '2022 — 2023',
    location: 'Khost, Afghanistan',
    highlights: [
      'Created responsive landing pages and user interfaces with HTML5, CSS3, JavaScript, and Bootstrap.',
      'Built reusable React components and integrated them with backend APIs for dynamic web apps.',
      'Implemented dark mode, animations, and smooth scroll effects to enhance user experience.',
      'Worked with Figma to translate design mockups into pixel-perfect, accessible interfaces.',
    ],
  },
];

/* ============================================================
 * EDIT WEBSITE SETTINGS HERE
 * ============================================================ */
export const siteSettings = {
  defaultTheme: 'dark',
  navItems: ['Home', 'About', 'Skills', 'Services', 'Projects', 'Education', 'Contact'],
};
