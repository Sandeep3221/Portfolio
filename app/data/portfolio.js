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
    "I'm a computer science student at Haldia Institute of Technology, and a Full Stack Web Developer & Operations Executive Intern at SH1ELD Tech, where I build software for tourism and hospitality businesses.",
    'What pulls me in is the part nobody sees. How a request finds the right server. What happens when that server dies. How you spot someone who should not be there. The best way I know to understand these things is to build them, so I wrote a load balancer, a file transfer that skips the server completely, and a honeypot that records whoever tries to break in.',
    "Right now I'm sharpening my data structures and algorithms, and learning how large systems stay up while parts of them fail.",
  ],
  stats: [
    { value: '8.3', label: 'CGPA, B.Tech in Computer Science' },
    { value: '6', label: 'Projects on this page, five of them live' },
    { value: '2+', label: 'Leadership roles' },
    { value: 'Intern', label: 'Full stack developer at SH1ELD Tech' },
  ],
  strengths: [
    { title: 'Backend Development', desc: 'Servers and services that stay easy to read as they grow.' },
    { title: 'API Design', desc: 'Clear routes, honest errors and no surprises for whoever calls them.' },
    { title: 'Authentication & Security', desc: 'Sign-in, sessions and access rules, with safe defaults from the first day.' },
    { title: 'System Design', desc: 'Load balancing, health checks and failover, learned by building them.' },
    { title: 'Deployment & DevOps', desc: 'Getting code from my laptop to a live address, and keeping it there.' },
    { title: 'Problem Solving', desc: 'Data structures and algorithms, put to work on real problems.' },
  ],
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
    title: 'Tools & Other',
    skills: [
      { name: 'Git', icon: 'git', color: '#f4683f' },
      { name: 'RESTful APIs', icon: 'rest', color: '#ffc27a' },
      { name: 'GraphQL', icon: 'graphql', color: '#f04fb6' },
      { name: 'AWS Basic', icon: 'aws', color: '#ff9d2e' },
      { name: 'Tech Leadership', icon: 'lead', color: '#e8e6df' },
    ],
  },
]

export const experiences = [
  {
    title: 'Full Stack Developer Intern',
    company: 'SH1ELD Tech Infosec Solutions',
    location: 'Sikkim, Remote',
    period: 'July 2026 - Present',
    summary: 'I build for businesses that depend on people finding them, trusting them and booking.',
    description: [
      'Full-stack web applications on the MERN stack for tourism and hospitality businesses.',
      'React frontends that feel right on any screen, with the APIs and MongoDB databases behind them.',
      'Work with the team and with clients, from what they need to something secure and running in production.',
    ],
  },
]

export const projects = [
  {
    title: 'Load Balancer',
    slug: 'load-balancer',
    lead: 'One server goes down. Nobody notices.',
    description: [
      'Written from scratch in Node.js. Round robin gives every server its turn.',
      'Health checks find servers that stopped answering and take them out of rotation.',
      'A server that recovers goes back to work on its own.',
    ],
    tech: ['Node.js', 'System Design', 'Networking'],
    github: 'https://github.com/Sandeep3221/LoadBalancer',
  },
  {
    title: 'Kalimpong Homestays',
    slug: 'homestays',
    lead: 'Find a homestay, book it, pay for it.',
    description: [
      'A complete reservation platform with secure sign-in.',
      'Online bookings paid through Razorpay.',
      'Search and filters on MongoDB that show which rooms are free right now.',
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
      'Browser to browser over WebRTC. Nothing is ever uploaded.',
      'Encrypted on the way, then checked with SHA-256 so you know it arrived intact.',
      'WebSockets introduce the two devices, then step aside.',
    ],
    tech: ['React.js', 'WebRTC', 'WebSocket', 'Node.js', 'Express.js', 'SHA-256'],
    liveDemo: 'https://p2-p-file-transfer-sigma.vercel.app/',
    github: 'https://github.com/Sandeep3221',
    shot: 'p2p',
  },
  {
    title: 'Support AI',
    slug: 'support-ai',
    lead: 'Support chat that answers from your own knowledge base.',
    description: [
      'Replies come from what you teach it about your business.',
      'Sign-in and sessions handled by Scalekit.',
      'Real-time chat that takes routine questions off your team.',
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
      'Speed and accuracy update while you type.',
      'Charts show how your speed changes over time.',
      'State runs on Zustand. Made for a real keyboard.',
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
      'Catches suspicious web requests and logs them as they happen.',
      'A private dashboard shows live attacks and the patterns behind them.',
      'Every entry records the IP address, location and browser that came knocking.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Security'],
    liveDemo: 'https://honey-pot-mu.vercel.app/',
    github: 'https://github.com/Sandeep3221/HoneyPot',
    shot: 'honeypot',
  },
]

export const contact = {
  title: 'Have something in mind?',
  text: "I'm open to internships, projects, or just a good conversation about technology. Write to me and I'll get back to you.",
}
