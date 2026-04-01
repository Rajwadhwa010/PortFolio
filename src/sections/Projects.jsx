import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

function Projects() {
  const projects = [
    {
      title: 'CareerMinds',
      description: 'Developed an AI-powered full-stack platform to provide personalized career guidance, learning roadmaps, and automated resume generation.',
      techStack: 'React, Tailwind CSS, Node.js, Express.js, MongoDB, JWT, Bcrypt, Nodemailer, Vercel AI SDK, Google Gemini',
      features: [
        'Built an AI-driven career recommendation system matching users with suitable paths based on skills and interests',
        'Developed a dynamic AI roadmap generator to create personalized, step-by-step learning paths',
        'Implemented a real-time AI mentor chatbot for 24/7 interactive career guidance',
        'Created an AI resume builder and portfolio generator to automate professional showcase creation'
      ],
      image: '/project2.png',
      github: 'https://github.com/Rajwadhwa010/CareerMinds'
    },
    {
      title: 'Inventory Management System',
      description: 'Full-stack system to streamline product tracking, stock monitoring, and supplier management.',
      techStack: 'React.js, Node.js, Express.js, MongoDB, JWT',
      features: [
        'Full-stack MERN system streamlining product tracking and supplier management',
        'Core modules for product management, stock control, and automated low-stock alerts',
        'Real-time inventory logic dynamically adjusting stock levels on transactions',
        'Structured MongoDB schema ensuring optimized data storage and scalable performance'
      ],
      image: '/project4.png',
      github: 'https://github.com/Rajwadhwa010/inventory-management-system',
      demo: '#'
    },
    {
      title: 'QuizArena – Real Time Quiz Platform',
      description: 'Scalable real-time quiz platform for live competitive quiz sessions.',
      techStack: 'React, Node.js, Express.js, MongoDB, Socket.io',
      features: [
        'Scalable real-time platform for hosting live competitive quiz sessions',
        'Secure user authentication and session workflows ensuring data integrity',
        'Real-time multiplayer functionality with live join codes and dynamic leaderboards',
        'Optimized interaction handling via robust session states and validation checks'
      ],
      image: '/project5.png',
      github: 'https://github.com/Rajwadhwa010/QuizArena',
      demo: '#'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="section-title mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          A showcase of my recent work focusing on web development and problem-solving. Each project represents a unique challenge and learning experience.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {projects.map((project, index) => (
          <motion.div variants={itemVariants} key={index} className="group glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
            <div className="relative overflow-hidden aspect-video bg-gray-100 dark:bg-gray-800">
              <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl z-0"></div>
              
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=450";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-grow relative z-30 bg-white/50 dark:bg-[#0a0a0a]/50">
              <h3 className="text-2xl font-bold mb-3 text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              <div className="mb-4">
                <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400 uppercase tracking-wider">Tech Stack:</span>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{project.techStack}</p>
              </div>

              <div className="mb-6 flex-grow">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">Features:</span>
                <ul className="text-slate-600 dark:text-slate-400 space-y-1">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <span className="text-blue-500 mr-2 mt-0.5">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100 dark:border-white/10">
                <a
                  href={project.github}
                  target="_blank"
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 active:scale-95 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-xl font-bold transition-colors shadow-sm"
                >
                  <Github size={18} />
                  View Source Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Projects