import profilePhoto from '../../Manthan_PP.jpeg'

export const profile = {
  name: 'Manthan Shah',
  title: 'Full-Stack Developer | AI Enthusiast',
  location: 'Ahmedabad, Gujarat, India',
  email: 'manthanshah1406@gmail.com',
  phone: '+91 6355942261',
  photo: profilePhoto,
  github: 'https://github.com/Manthanshah1406',
  linkedin: 'https://linkedin.com/in/manthan-shah01',
  resume: '/CV_MANTHAN%20SHAH_LJIET.pdf',
}

export const projects = [
  {
    id: 'farmsense',
    name: 'FarmSense AI',
    type: 'ACADEMIC GROUP PROJECT',
    status: 'Semester 4 · Academic',
    role: 'Team Leader · Backend Developer',
    description: 'An AI-powered agriculture platform providing farmers with intelligent recommendations and agricultural insights.',
    features: [
      'Crop, fertilizer, irrigation, and yield recommendations using four ML models trained on Indian agricultural data.',
      'RAG-based assistant over ICAR documents and AI-powered plant leaf disease detection.',
      'Real-time weather alerts, JWT authentication, and Google OAuth.',
      'Integration across the React client, Node.js backend, and Django AI services.',
    ],
    stack: ['React', 'Node.js', 'Django', 'PostgreSQL', 'scikit-learn', 'ChromaDB', 'Groq', 'Socket.IO'],
    repository: `${profile.github}/Farmsense-ai`,
    demo: '',
    featured: true,
  },
  {
    id: 'joborbit',
    name: 'JobOrbit',
    type: 'ACADEMIC GROUP PROJECT',
    status: 'Semester 2 · Academic',
    role: 'Backend & Application Functionality',
    description: 'A Java and MySQL console job portal built with a Semester 2 project team.',
    features: [
      'User authentication and authorization, job posting, applications, and resume management.',
      'Candidate shortlisting and recruiter-seeker chat with audit logs.',
      'Database design, SQL queries, custom data structures, and sorting.',
    ],
    stack: ['Java', 'MySQL', 'SQL'],
    repository: `${profile.github}/JobOrbit-JAVA`,
    demo: '',
    featured: false,
  },
  {
    id: 'wanderlust',
    name: 'Wanderlust',
    type: 'Full-Stack Web Application',
    status: 'In Progress',
    description: 'A full-stack travel and accommodation listing platform where users can explore travel destinations, discover available stays, and share their travel experiences through property listings.',
    features: [
      'User authentication and authorization.',
      'Create, edit, and delete property listings.',
      'Browse and explore accommodation listings.',
      'View individual property details.',
      'Upload and manage property images.',
      'Review and rating functionality.',
      'Responsive user interface.',
    ],
    stack: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS', 'Bootstrap'],
    repository: 'https://github.com/Manthanshah1406/Wanderlust',
    demo: '',
    featured: false,
    note: 'More features coming soon...',
  },
  {
    id: 'realtimechat',
    name: 'RealTimeChat',
    type: 'Full-Stack Real-Time Application',
    status: 'In Progress',
    description: 'A real-time messaging application that allows users to communicate with each other through instant messaging, providing a responsive and interactive chat experience.',
    features: [
      'User authentication.',
      'Real-time messaging using Socket.io.',
      'Instant message delivery.',
      'Multiple-user communication.',
      'Persistent message storage using PostgreSQL.',
      'REST API integration.',
      'Interactive React-based chat interface.',
    ],
    stack: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'JavaScript'],
    repository: 'https://github.com/Manthanshah1406/RealTimeChat',
    demo: '',
    featured: false,
    note: 'More features coming soon...',
  },
]

export const skillGroups = [
  { title: 'Programming Languages', icon: '</>', skills: ['JavaScript', 'Python', 'Java', 'SQL'] },
  { title: 'Frontend Development', icon: 'UI', skills: ['HTML', 'CSS', 'React.js'] },
  { title: 'Backend Development', icon: '{ }', skills: ['Node.js', 'Express.js', 'Django', 'REST APIs'] },
  { title: 'Databases', icon: 'DB', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { title: 'Tools & Cloud', icon: '⌘', skills: ['Git', 'GitHub', 'Postman', 'Docker', 'AWS'] },
  { title: 'Auth & Other', icon: '↔', skills: ['JWT', 'Google OAuth 2.0', 'Socket.IO', 'Apache Kafka'] },
]

export const exploring = ['TypeScript', 'Apache Kafka', 'Advanced React.js', 'System Design', 'AWS & Cloud Computing']
