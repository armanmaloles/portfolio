export type Project = {
  name: string
  category: string
  projectType: 'Personal Project' | 'School Project'
  date: string
  description: string
  technologies: string[]
  features: string[]
  liveUrl?: string
  code: string
}

export const personalInfo = {
  name: 'Arman Maloles',
  role: 'Full-Stack Web Developer',
  email: 'armanmaloles@gmail.com',
  phone: '09945737703',
  location: 'Malvar, Batangas, Philippines',
  github: 'https://github.com/armanmaloles',
}

export const navigation = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Credentials', id: 'credentials' },
  { label: 'Contact', id: 'contact' },
]

export const skillGroups = [
  {
    name: 'Programming Languages',
    icon: 'code',
    skills: ['JavaScript', 'TypeScript'],
  },
  {
    name: 'Frontend Development',
    icon: 'frontend',
    skills: ['React', 'Tailwind CSS'],
  },
  {
    name: 'Backend Development',
    icon: 'backend',
    skills: ['Express.js', 'Node.js', 'REST API'],
  },
  {
    name: 'Databases, ORM & Caching',
    icon: 'database',
    skills: ['MongoDB', 'MySQL', 'Postgres', 'Drizzle ORM', 'Redis'],
  },
  {
    name: 'Mobile Development',
    icon: 'tools',
    skills: ['Capacitor', 'Android Studio'],
  },
  {
    name: 'Testing & Quality Assurance',
    icon: 'delivery',
    skills: [
      'Playwright',
      'Vitest',
      'Testcontainers',
      'Supertest',
      'React Testing Library',
    ],
  },
  {
    name: 'DevOps & CI/CD',
    icon: 'delivery',
    skills: ['Docker', 'GitHub Actions'],
  },
  {
    name: 'Version Control & Collaboration',
    icon: 'tools',
    skills: ['Git', 'GitHub'],
  },
]

export const projects: Project[] = [
  {
    name: 'Chat App',
    category: 'Full-Stack Real-Time Messaging Application',
    projectType: 'Personal Project',
    date: 'December 2026',
    description:
      'A modern real-time messaging application for private and group conversations, built around a secure and responsive experience.',
    technologies: [
      'React',
      'TypeScript',
      'Express.js',
      'Node.js',
      'Rest API',
      'PostgreSQL',
      'Drizzle ORM',
      'Redis',
      'Cloudinary',
      'Docker',
      'Playwright',
      'Vitest',
      'Testcontainers',
      'Supertest',
      'React Testing Library',
    ],
    features: [
      'Private and group messaging',
      'Real-time communication and typing indicators',
      'File and image sharing with browser notifications',
      'Authentication and conversation management',
      'Automated unit, integration, and end-to-end testing',
    ],
    liveUrl: 'https://chat-app-ebon-theta-65.vercel.app',
    code: '01',
  },
  {
    name: 'Boarding House Management System',
    category: 'Web-Based & Android-Compatible Management App',
    projectType: 'Personal Project',
    date: 'June 2026',
    description:
      'A digital management tool that helps boarding house landlords manage tenants, rental records, and monthly total payments.',
    technologies: [
      'React',
      'CSS',
      'Express.js',
      'Node.js',
      'Rest API',
      'MongoDB',
      'Capacitor',
      'Android Studio'
    ],
    features: [
      'Tenant management with active and inactive records',
      'Manage tenants\' payment records',
      'Monthly and yearly total income reports',
      'Secure authentication and Android app integration',
    ],
    liveUrl: 'https://boardinghouse-theta.vercel.app',
    code: '02',
  },
  {
    name: 'Complaint & Feedback Management System',
    category: 'Web-Based Complaint Management Application',
    projectType: 'School Project',
    date: 'December 2025',
    description:
      'A campus platform for streamlining complaint submissions and feedback management in an academic environment.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'XML'],
    features: [
      'Role-based authentication and anonymous submissions',
      'Complaint tracking with administrative feedback',
      'Email notifications and map functionality',
      'Activity logging and XML processing',
    ],
    code: '03',
  },
  {
    name: 'SmartSpend',
    category: 'Student Expense Tracking System',
    projectType: 'School Project',
    date: 'December 2024',
    description:
      'A student financial management system to track personal finances, plan budgets, and work toward financial goals.',
    technologies: ['Java', 'NetBeans', 'MySQL', 'XAMPP'],
    features: [
      'Expense tracking and categorization',
      'Budget management',
      'Financial goal setting',
      'Designed for student financial management',
    ],
    code: '04',
  },
]
