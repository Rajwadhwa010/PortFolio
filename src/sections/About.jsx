import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-title mb-8"
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass-card p-8 md:p-12 rounded-3xl mb-12 relative overflow-hidden text-left md:text-center"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-600"></div>
          <p className="text-slate-600 dark:text-slate-300 text-[17px] md:text-[19px] leading-relaxed mb-5">
            Hi, I’m <span className="font-bold text-blue-600 dark:text-cyan-400">Raj Wadhwa</span>, a Computer Science and Engineering student at <span className="font-semibold text-slate-800 dark:text-slate-100">Lovely Professional University</span> with a strong interest in Data Structures, Algorithms, and scalable software development.
          </p>
          <p className="text-slate-600 dark:text-slate-300 text-[17px] md:text-[19px] leading-relaxed mb-5">
            I’m a <span className="font-semibold text-slate-900 dark:text-white">Full-Stack Web Developer</span> specializing in the MERN stack (MongoDB, Express.js, React, Node.js). I build responsive user interfaces using Tailwind CSS and develop efficient backend systems with a focus on performance and clean architecture.
          </p>
          <p className="text-slate-600 dark:text-slate-300 text-[17px] md:text-[19px] leading-relaxed mb-5">
            I have a solid foundation in Data Structures and Algorithms, and I’ve solved <span className="font-semibold text-slate-900 dark:text-white">150+ problems</span> on platforms like LeetCode and CodeChef. This has helped me improve my logical thinking, problem-solving skills, and ability to write optimized code.
          </p>
          <p className="text-slate-600 dark:text-slate-300 text-[17px] md:text-[19px] leading-relaxed">
            I’m always eager to learn, take on new challenges, and build impactful projects that combine strong fundamentals with practical development.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About