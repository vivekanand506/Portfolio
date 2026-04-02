import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  {
    label: 'Programming Languages',
    values: 'Java, C, JavaScript, Python'
  },
  {
    label: 'Frameworks',
    values: 'HTML, CSS, Tailwind CSS, Node.js, Express.js, React'
  },
  {
    label: 'Tools / Platforms',
    values: 'MongoDB, MySQL, Git, GitHub, Postman, Firebase'
  },
  {
    label: 'Core Areas',
    values: 'DSA (Strong Fundamentals), OOP, Debugging, Team Collaboration'
  },
  {
    label: 'Professional Skills',
    values: 'Problem-Solving, Team Player, Quick Learning, Accountability'
  }
];

const internshipHighlights = [
  'Gained hands-on experience in Java, Data Structures, and competitive programming practice.',
  'Built a Contact Management Application with Java Swing and Trie-based search, improving lookup speed by ~15% over linear search.',
  'Applied OOP for a modular codebase, improving maintainability by ~20% during feature additions and testing.',
  'Tech Stack: Java, Java Swing (JFrame), Trie, OOP, Data Structures & Algorithms.'
];

const projects = [
  {
    name: 'AspireLens – AI-Powered Career Counselling Platform',
    date: 'Sep 2025 – Oct 2025',
    summary:
      'Built a full-stack AI-driven career guidance platform to identify suitable career paths using aptitude analysis and personalized recommendations.',
    points: [
      'Implemented secure onboarding with email verification, JWT authentication, and password encryption.',
      'Reduced unverified access by ~90% and manual counseling effort by ~40% through workflow automation.',
      'Delivered a responsive, secure, and scalable product with smoother onboarding and data-driven insights.'
    ],
    stack: 'React (Vite), Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, JWT, Nodemailer, GROQ API',
    link: 'https://github.com/vivekanand506'
  },
  {
    name: 'AI-Powered Gift Recommendation Chatbot',
    date: 'Jul 2025 – Aug 2025',
    summary:
      'Developed a chatbot that generates personalized gift ideas from natural language inputs with typo correction, budget awareness, and occasion-based filtering.',
    points: [
      'Designed an interactive, responsive UI with gradients, animations, and real-time typing indicators, reducing input friction by ~25%.',
      'Implemented a scalable backend API for fast and reliable recommendations.',
      'Delivered smooth cross-browser performance and improved overall user experience.'
    ],
    stack: 'HTML, CSS, JavaScript, Bootstrap, Node.js, Express.js, Particles.js',
    link: 'https://github.com/vivekanand506'
  }
];

const certificatesData = [
  {
    id: 1,
    name: 'Legacy Responsive Web Design V8',
    issuer: 'freeCodeCamp',
    date: 'October 25, 2023',
    image: '/assets/freecodecamp-certificate.png',
    downloadName: 'freeCodeCamp-Responsive-Design.png',
    hours: '300+',
    about: 'Completed comprehensive training on responsive web design principles, CSS Grid, Flexbox, and modern front-end development practices. Successfully built multiple responsive websites from scratch.',
    skills: ['HTML5', 'CSS3', 'Responsive Design', 'JavaScript']
  },
  {
    id: 2,
    name: 'C++ Programming: OOPs and DSA',
    issuer: 'CSE Pathshala',
    date: 'August 9, 2025',
    image: '/assets/cse-pathshala-certificate.png',
    downloadName: 'CSE-Pathshala-CPP.png',
    hours: '35+',
    about: 'Mastered Object-Oriented Programming concepts and Data Structure & Algorithm fundamentals. Developed strong problem-solving skills with hands-on implementation and competitive programming practice.',
    skills: ['C++', 'OOP', 'DSA', 'Problem Solving']
  },
  {
    id: 3,
    name: 'Data Structures and Algorithm',
    issuer: 'Lovely Professional University',
    date: 'December 2, 2024',
    image: '/assets/lpu-dsa-certificate.png',
    downloadName: 'LPU-DSA-Certificate.png',
    hours: '72',
    about: 'In-depth study of data structures including arrays, linked lists, trees, graphs, and various algorithms. Developed efficient solutions with focus on time and space complexity optimization.',
    skills: ['Data Structures', 'Algorithms', 'Complexity Analysis', 'Problem Solving']
  }
];

const achievements = [
  'Received an official offer from Innoknowvex for the Business Development Associate (BDA) position.',
  'Earned HackerRank skill badges: Java (4 star), Problem Solving (2 star), and 10 Days of JavaScript (1 star).'
];

const education = [
  {
    school: 'Lovely Professional University, Phagwara, Punjab',
    detail: 'Bachelor of Technology - Computer Science and Engineering',
    score: 'CGPA: 6.80',
    date: 'Aug 2023 - Present'
  },
  {
    school: 'Netarhat Residential School, Ranchi, Jharkhand',
    detail: 'Intermediate',
    score: 'Percentage: 89%',
    date: 'Mar 2020 - Mar 2022'
  },
  {
    school: 'Netarhat Residential School, Ranchi, Jharkhand',
    detail: 'Matriculation',
    score: 'Percentage: 88.6%',
    date: 'Completed before Mar 2020'
  }
];

const quickStats = [
  { label: 'Internship', value: 'Java + DSA' },
  { label: 'Major Projects', value: '2' },
  { label: 'Core Focus', value: 'Full Stack + DSA' }
];

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' }
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivekanandkmr' },
  { label: 'GitHub', href: 'https://github.com/vivekanand506' },
  { label: 'Email', href: 'mailto:vivekanandkumar506@gmail.com' }
];

const services = [
  {
    title: 'Frontend Development',
    text: 'Build clean, responsive user interfaces with React and Tailwind CSS.'
  },
  {
    title: 'Backend Development',
    text: 'Design secure APIs and scalable server logic with Node.js and Express.js.'
  },
  {
    title: 'Problem Solving',
    text: 'Solve real-world coding challenges using strong DSA and debugging fundamentals.'
  }
];

const sectionFade = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-violet-300/90">{label}</p>
      <h2 className="text-3xl font-semibold leading-tight text-white md:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-sm text-slate-300 md:text-base">{subtitle}</p>
    </div>
  );
}

function CertificateCard({ certificate }) {
  const [imageError, setImageError] = React.useState(false);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group h-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-white/3 to-white/5 overflow-hidden backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/20 flex flex-col"
    >
      {/* Certificate Image Section */}
      <div className="relative w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border-b border-white/10">
        <div className="aspect-video w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-white/3 to-white/5">
          {!imageError ? (
            <img
              src={certificate.image}
              alt={certificate.name}
              className="h-full w-full object-contain p-2 drop-shadow-lg"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 text-slate-400">
              <svg className="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs text-center px-3">{certificate.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Certificate Info Section */}
      <div className="p-6 flex-1 flex flex-col gap-5">
        {/* Header Info */}
        <div className="border-b border-white/10 pb-4">
          <h3 className="text-base font-bold text-white leading-snug">{certificate.name}</h3>
          <p className="mt-2 text-sm text-violet-300 font-medium">{certificate.issuer}</p>
          
          {/* Date and Duration */}
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-slate-500 font-semibold uppercase tracking-wide">Date</p>
              <p className="text-slate-200 mt-1">{certificate.date}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500 font-semibold uppercase tracking-wide">Duration</p>
              <p className="text-slate-200 mt-1">{certificate.hours}h</p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-violet-300 mb-2.5">About</p>
          <p className="text-sm leading-6 text-slate-300">{certificate.about}</p>
        </div>

        {/* Skills Section */}
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-violet-300 mb-3">Skills</p>
          <div className="flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-500/20 to-indigo-500/20 text-xs font-medium text-violet-200 border border-violet-500/40 hover:border-violet-500/60 transition-all duration-200 hover:bg-gradient-to-r hover:from-violet-500/30 hover:to-indigo-500/30"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Download Button */}
        <a
          href={certificate.image}
          download={certificate.downloadName}
          className="mt-auto inline-flex items-center justify-center gap-2 w-full rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-3 text-xs font-bold text-white uppercase tracking-wide transition-all duration-200 hover:from-violet-400 hover:to-indigo-400 active:scale-95 shadow-lg shadow-violet-500/30 hover:shadow-violet-400/40"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download
        </a>
      </div>
    </motion.div>
  );
}

function ContactForm() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Placeholder for EmailJS integration
    // Once integrated with EmailJS, the actual sending will happen here
    // For now, just show a success message
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 4000);
    }, 1200);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      className="mx-auto w-full max-w-2xl space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-400 transition-all focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 backdrop-blur-xl"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-400 transition-all focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 backdrop-blur-xl"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Tell me about your project or opportunity..."
          rows={5}
          className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-400 transition-all focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 backdrop-blur-xl resize-none"
        />
      </div>
      <div className="pt-2">
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={!isSubmitting ? { scale: 1.02 } : {}}
          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
          className="w-full rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-3 font-semibold text-white transition-all hover:from-violet-400 hover:to-indigo-400 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : submitStatus === 'success' ? '✓ Message Sent!' : 'Send Message'}
        </motion.button>
      </div>
      {submitStatus === 'success' && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-center text-sm text-green-400 font-medium"
        >
          Thanks for reaching out! I'll get back to you soon.
        </motion.p>
      )}
    </motion.form>
  );
}

export default function App() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-25" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070712]/70 backdrop-blur-xl">
        <nav className="mx-auto flex w-[92%] max-w-6xl items-center justify-between py-4">
          <a href="#home" className="text-sm font-bold tracking-[0.3em] bg-gradient-to-r from-violet-200 via-violet-300 to-indigo-300 bg-clip-text text-transparent hover:from-violet-100 hover:to-indigo-200 transition-all">
            VIVEKANAND
          </a>
          <div className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
            {navItems.map((item) => (
              <a 
                key={item.href} 
                href={item.href} 
                className="relative transition-colors hover:text-white group"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-violet-400 to-indigo-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full border border-violet-200/40 bg-violet-500/10 px-5 py-2 text-xs font-medium uppercase tracking-wider text-violet-100 transition-all hover:bg-violet-500/20 hover:border-violet-200/60"
          >
            Let&apos;s Talk
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="mx-auto w-[92%] max-w-6xl py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr]"
          >
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-violet-300 animate-pulse">Computer Science Engineer</p>
              <h1 className="max-w-xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl bg-gradient-to-r from-white via-violet-100 to-white bg-clip-text text-transparent">
                Vivekanand Kumar
              </h1>
              <p className="mt-6 max-w-lg text-sm text-slate-300 md:text-base leading-7">
                Full-stack developer passionate about building secure, scalable web applications with React, Tailwind CSS, Node.js, and Express.js.
              </p>
              <div className="mt-8 flex flex-col gap-2.5 text-sm text-slate-200">
                <a 
                  href="mailto:vivekanandkumar506@gmail.com" 
                  className="transition-colors hover:text-violet-300 flex items-center gap-2"
                >
                  <span className="text-violet-400">→</span> vivekanandkumar506@gmail.com
                </a>
                <a 
                  href="tel:+916206543776" 
                  className="transition-colors hover:text-violet-300 flex items-center gap-2"
                >
                  <span className="text-violet-400">→</span> +91-6206543776
                </a>
                <a 
                  href="https://www.linkedin.com/in/vivekanandkmr" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="transition-colors hover:text-violet-300 flex items-center gap-2"
                >
                  <span className="text-violet-400">→</span> linkedin.com/in/vivekanandkmr
                </a>
                <a 
                  href="https://github.com/vivekanand506" 
                  target="_blank" 
                  rel="noreferrer"
                  className="transition-colors hover:text-violet-300 flex items-center gap-2"
                >
                  <span className="text-violet-400">→</span> github.com/vivekanand506
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a 
                  href="#projects" 
                  className="rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 px-7 py-3 text-sm font-semibold text-white transition-all hover:from-violet-400 hover:to-indigo-400 active:scale-95"
                >
                  View Work
                </a>
                <a
                  href="/assets/Vivekanand-Kumar-Resume.pdf"
                  download="Vivekanand-Kumar-Resume.pdf"
                  className="rounded-lg border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-slate-100 transition-all hover:bg-white/10 hover:border-white/50 active:scale-95"
                >
                  ↓ Download Resume
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[2.2rem] bg-gradient-to-br from-violet-500 via-violet-500/50 to-indigo-500 blur-3xl opacity-30 animate-pulse" />
              <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 p-8 backdrop-blur-xl shadow-2xl shadow-violet-500/20">
                <div className="mx-auto mb-5 h-56 w-56 overflow-hidden rounded-full border-4 border-violet-300/30 bg-gradient-to-br from-[#1b1740] to-[#0f0a25] p-1 shadow-[0_0_60px_rgba(124,58,237,0.4)]">
                  <img src="/assets/profile.png" alt="Vivekanand Kumar" className="h-full w-full object-contain object-center" />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {quickStats.map((item) => (
                    <motion.div
                      key={item.label}
                      whileHover={{ scale: 1.05 }}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center hover:bg-white/10 transition-colors"
                    >
                      <p className="text-xs uppercase tracking-[0.18em] text-violet-300">{item.label}</p>
                      <p className="mt-2 text-sm font-semibold text-slate-100">{item.value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          id="skills"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="Skills"
            title="Technical strengths"
            subtitle="A balanced mix of programming, frameworks, tools, and core engineering fundamentals."
          />
          <div className="space-y-5">
            {skills.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 6 }}
                className="group rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/10 via-transparent to-indigo-500/10 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/20"
              >
                <h3 className="text-lg font-semibold text-white">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300 group-hover:text-slate-200 transition-colors">{item.values}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="projects"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="Projects"
            title="Built with Tailwind CSS and modern full-stack tools"
            subtitle="Hands-on projects focused on AI workflows, secure authentication, responsive UX, and scalable backend development."
          />
          <div className="space-y-6">
            {projects.map((project) => (
              <motion.article
                key={project.name}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-transparent to-indigo-500/10 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-500/20 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                  <h3 className="text-2xl font-semibold text-white group-hover:text-violet-200 transition-colors">{project.name}</h3>
                  <p className="text-sm text-violet-300 font-medium whitespace-nowrap">{project.date}</p>
                </div>
                <div className="h-1 w-12 bg-gradient-to-r from-violet-400 to-indigo-400 rounded-full mb-4 group-hover:w-20 transition-all duration-300" />
                <p className="text-sm leading-6 text-slate-300">{project.summary}</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-violet-400 font-bold mt-0.5">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-200">
                  <span className="font-semibold text-white">Tech Stack:</span> <span className="text-slate-300">{project.stack}</span>
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2 text-xs uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:border-white/40"
                >
                  View on GitHub →
                </a>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="experience"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="Internship"
            title="Placement Ace — Java & DSA Bootcamp"
            subtitle="Oct 2025 – Nov 2025 | LeetCode + Codeforces practice with project-driven implementation."
          />
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-transparent to-indigo-500/10 p-7 backdrop-blur-xl">
            <ul className="space-y-4">
              {internshipHighlights.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4 text-sm leading-6 text-slate-300"
                >
                  <span className="text-violet-400 font-bold mt-0.5">#</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        <motion.section
          id="services"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="What I Do"
            title="How I contribute"
            subtitle="From UI to backend logic, I focus on quality engineering, clean delivery, and measurable outcomes."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <motion.div
                key={service.title}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 p-7 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-500/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400/20 to-indigo-400/20 text-xl">
                    ✨
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-violet-200 transition-colors">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300 group-hover:text-slate-200 transition-colors">{service.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="certificates"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="Certifications"
            title="Professional Certifications"
            subtitle="Industry-recognized certificates demonstrating expertise in web development, competitive programming, and data structures."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {certificatesData.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        </motion.section>

        <motion.section
          id="achievements"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="Highlights"
            title="Notable Achievements"
            subtitle="Milestones and recognitions in my professional journey."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 8 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-indigo-500/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50"
              >
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                      ✓
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-slate-200">{achievement}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="education"
          className="mx-auto w-[92%] max-w-6xl py-24"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            label="Education"
            title="Academic background"
            subtitle="Strong foundation from school to university in computer science and engineering."
          />
          <div className="space-y-5">
            {education.map((item) => (
              <motion.div
                key={`${item.school}-${item.detail}`}
                whileHover={{ x: 8 }}
                className="group rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/10 via-transparent to-indigo-500/10 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white group-hover:text-violet-200 transition-colors">{item.school}</h3>
                  <p className="text-sm text-violet-300 font-medium whitespace-nowrap">{item.date}</p>
                </div>
                <p className="text-sm text-slate-300">{item.detail}</p>
                <p className="mt-2 text-sm font-medium text-violet-300">{item.score}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="mx-auto w-[92%] max-w-6xl py-28"
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 p-10 backdrop-blur-xl md:p-14">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-200 mb-5">Get In Touch</p>
              <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight text-white md:text-5xl">
                Let&apos;s build something extraordinary.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm text-slate-200 md:text-base">
                Have a project in mind or want to collaborate? Drop me a message and I'll get back to you as soon as possible.
              </p>
            </div>
            <ContactForm />
            <div className="mt-10 pt-10 border-t border-white/10">
              <p className="text-center text-xs uppercase tracking-[0.2em] text-slate-400 mb-6">Or reach out directly</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-wider text-white transition hover:border-white/50 hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 bg-[#070712]/70 backdrop-blur-xl">
        <div className="mx-auto grid w-[92%] max-w-6xl gap-10 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <a
              href="#home"
              className="text-sm font-bold tracking-[0.3em] bg-gradient-to-r from-violet-200 via-violet-300 to-indigo-300 bg-clip-text text-transparent"
            >
              VIVEKANAND
            </a>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Full-stack developer focused on building secure, scalable, and user-centric web products with modern frontend and backend tools.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <a
                  key={`footer-${item.label}`}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-200 transition hover:border-violet-300/50 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">Quick Links</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {navItems.map((item) => (
                <li key={`footer-link-${item.href}`}>
                  <a href={item.href} className="transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">Services</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {services.map((service) => (
                <li key={`footer-service-${service.title}`}>{service.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} Vivekanand Kumar. All Rights Reserved.</p>
            <p className="uppercase tracking-[0.2em]">Designed with React + Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
