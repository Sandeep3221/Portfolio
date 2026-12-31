// All portfolio content lives here. Components only decide how it looks.

export const profile = {
  name: 'Sandeep Adhikari',
  role: 'Full-Stack Developer & Problem Solver',
  intro: 'I build web apps, and the systems that keep them running when something breaks.',
  basedIn: 'Student developer based in',
  location: 'Kalimpong, West Bengal',
  resume: { href: '/resume.pdf', fileName: 'Sandeep_Adhikari_Resume.pdf' },
}

export const links = {
  github: 'https://github.com/Sandeep3221',
  linkedin: 'https://www.linkedin.com/in/sandeep-adhikari-76b778311',
  email: 'kashyapadhikari09@gmail.com',
  phone: { label: '(+91) 7866942314', href: 'tel:+917866942314' },
  map: 'https://www.google.com/maps/place/Kalimpong,+West+Bengal',
}

export const sections = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
]

export const about = {
  title: 'I care about what happens after you press the button.',
  journey: [
    "I'm a computer science student at Haldia Institute of Technology, and a full stack developer.",
    'How does a request find the right server? What happens when that server dies? I like questions like these, so I build the answers.',
  ],
  stats: { cgpa: 8.3, projects: 6, leadership: '2+' },
  // The way a feature travels, from first sketch to running server.
  pipeline: {
    title: 'I take an idea all the way to production.',
    stages: [
      { title: 'Design', items: ['System design', 'API design', 'Database models'] },
      { title: 'Build', items: ['React and Next.js', 'Node.js backends', 'Problem solving, DSA'] },
      { title: 'Secure', items: ['Sign-in and sessions', 'Access rules', 'Safe defaults'] },
      { title: 'Ship', items: ['CI/CD pipelines', 'Git workflows', 'Automated deploys'] },
      { title: 'Run', items: ['AWS and VPS hosting', 'Health checks', 'Failover and recovery'] },
    ],
  },
}

// `icon` is a symbol in public/tech.svg, or a name in components/TechIcon.jsx.
export const skillGroups = [
  {
    title: 'Languages & Core',
    skills: [
      { name: 'JavaScript/TypeScript', icon: 'typescript', color: '#4b93e6' },
      { name: 'Python', icon: 'python', color: '#ffd43b' },
      { name: 'Java', icon: 'java', color: '#f8981d' },
      { name: 'C/C++', icon: 'cpp', color: '#659ad2' },
      { name: 'Data Structures', icon: 'structures', color: '#8ee3c8' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', icon: 'react', color: '#61dafb' },
      { name: 'Next.js', icon: 'next', color: '#ffffff' },
      { name: 'TailwindCSS', icon: 'tailwind', color: '#38bdf8' },
      { name: 'Material-UI', icon: 'mui', color: '#3399ff' },
      { name: 'ShadCN', icon: 'shadcn', color: '#ffffff' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'node', color: '#7cc35b' },
      { name: 'Express.js', icon: 'express', color: '#ffffff' },
      { name: 'MongoDB', icon: 'mongodb', color: '#5fc452' },
      { name: 'MySQL', icon: 'mysql', color: '#6fa5cd' },
      { name: 'PostgreSQL', icon: 'postgres', color: '#7d9bf0' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: 'aws', color: '#ff9d2e' },
      { name: 'VPS', icon: 'vps', color: '#8ec5ff' },
      { name: 'CI/CD', icon: 'cicd', color: '#8ee3c8' },
      { name: 'Vercel', icon: 'vercel', color: '#ffffff' },
      { name: 'Git', icon: 'git', color: '#f4683f' },
    ],
  },
  {
    title: 'APIs & Other',
    skills: [
      { name: 'RESTful APIs', icon: 'rest', color: '#ffc27a' },
      { name: 'GraphQL', icon: 'graphql', color: '#f04fb6' },
      { name: 'WebSocket', icon: 'socket', color: '#b9a8ff' },
      { name: 'WebRTC', icon: 'webrtc', color: '#7db4ff' },
      { name: 'Tech Leadership', icon: 'lead', color: '#e8e6df' },
    ],
  },
]

// A company can hold several roles, newest first.
export const experiences = [
  {
    company: 'SH1ELD Tech Infosec Solutions',
    place: 'Sikkim',
    logo: '/logos/sh1eld-tech.webp',
    roles: [
      {
        title: 'Software Development Engineer',
        period: 'Nov 2026 - Present',
        type: 'Full-time, Hybrid',
        points: [
          'Developing ERP solutions for the tourism sector',
          'Building CRM systems for streamlined business operations',
          'Working on backend development, system architecture and integrations',
        ],
      },
      {
        title: 'Full-Stack Developer',
        period: 'Jul 2026 - Nov 2026',
        type: 'Internship, Remote',
        points: [
          'Developed and delivered frontend solutions for clients',
          'Built responsive and user-friendly interfaces',
          'Handled operational coordination and project delivery',
        ],
      },
    ],
  },
  {
    company: 'Studio 1947',
    place: 'Mirik, West Bengal',
    logo: '/logos/studio-1947.svg',
    roles: [
      {
        title: 'Software Engineer, DevOps & Infrastructure',
        period: 'Jan 2027 - Present',
        type: 'Remote',
        points: [
          'Managing VPS infrastructure, server deployments and maintenance',
          'Building and maintaining CI/CD pipelines using GitHub Actions',
          'Developing and maintaining Supabase backends',
          'Handling application deployment, infrastructure reliability and security',
        ],
      },
    ],
  },
]

export const projects = [
  {
    title: 'Load Balancer',
    slug: 'load-balancer',
    lead: 'One server goes down. Nobody notices.',
    description: [
      'Round robin, written from scratch',
      'Health checks with automatic failover',
      'Recovered servers rejoin on their own',
    ],
    tech: ['Node.js', 'System Design', 'Networking'],
    github: 'https://github.com/Sandeep3221/LoadBalancer',
  },
  {
    title: 'Kalimpong Homestays',
    slug: 'homestays',
    lead: 'Find a homestay, book it, pay for it.',
    description: [
      'Secure sign-in and bookings',
      'Payments through Razorpay',
      'Live room search on MongoDB',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
    liveDemo: 'https://homestay-reservation.vercel.app/',
    github: 'https://github.com/Sandeep3221/Homestay_Reservation',
    shot: 'homestays',
  },
  {
    title: 'P2P File Transfer',
    slug: 'p2p',
    lead: 'Your file goes straight to the other device.',
    description: [
      'Browser to browser over WebRTC',
      'Encrypted, and nothing is uploaded',
      'Every file verified with SHA-256',
    ],
    tech: ['React.js', 'WebRTC', 'WebSocket', 'Node.js', 'Express.js', 'SHA-256'],
    liveDemo: 'https://p2-p-file-transfer-sigma.vercel.app/',
    github: 'https://github.com/Sandeep3221',
    shot: 'p2p',
  },
  {
    title: 'Support AI',
    slug: 'support-ai',
    lead: 'Support chat that knows your business.',
    description: [
      'Answers from your own knowledge base',
      'Scalekit sign-in and sessions',
      'Replies in real time',
    ],
    tech: ['Next.js', 'Scalekit', 'Gemini AI'],
    liveDemo: 'https://support-ai-orcin.vercel.app/',
    github: 'https://github.com/Sandeep3221/SupportAI',
    shot: 'support-ai',
  },
  {
    title: 'KeyShift',
    slug: 'keyshift',
    lead: 'A typing test with nothing in the way.',
    description: [
      'Live speed and accuracy',
      'Charts of your progress',
      'Zustand state, made for desktop',
    ],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    liveDemo: 'https://keyshift-snowy.vercel.app/',
    github: 'https://github.com/Sandeep3221/keyshift',
    shot: 'keyshift',
  },
  {
    title: 'Honeypot',
    slug: 'honeypot',
    lead: 'A trap for people looking for a way in.',
    description: [
      'Logs suspicious requests as they happen',
      'Private dashboard of live attacks',
      'IP, location and browser of every visitor',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Security'],
    liveDemo: 'https://honey-pot-mu.vercel.app/',
    github: 'https://github.com/Sandeep3221/HoneyPot',
    shot: 'honeypot',
  },
]

export const contact = {
  title: 'Have something in mind?',
  text: 'Open to projects, collaborations and a good conversation about technology.',
}
