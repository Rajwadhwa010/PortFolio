import { Download, Github, Linkedin, Mail, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background animated elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl -z-10 animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/20 dark:bg-cyan-600/10 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="section-padding flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center md:text-left space-y-8 relative"
        >
          <div className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-blue-600 dark:text-cyan-400 mb-2 border border-blue-100 dark:border-cyan-400/20">
            Welcome to my portfolio
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 dark:text-white leading-tight tracking-tight">
            Hi, I'm <br />
            <span className="text-gradient">Raj Wadhwa</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300">
            Full Stack Developer <span className="text-blue-500">|</span> DSA Enthusiast
          </h2>

          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Building scalable web applications and solving complex problems using Data Structures and Algorithms with React, Node.js, and modern technologies.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 justify-center md:justify-start pt-4">
            <a
              href="#projects"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 active:scale-95 shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              <Briefcase size={18} />
              View Projects
            </a>

            <a
              href="/newoneraj.pdf"
              download
              className="w-full sm:w-auto glass-card text-slate-800 dark:text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 hover:bg-white dark:hover:bg-white/10"
            >
              <Download size={18} />
              Download Resume
            </a>
            
            <a
              href="#contact"
              className="w-full sm:w-auto glass-card border-blue-200 dark:border-cyan-900/50 text-blue-600 dark:text-cyan-400 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 hover:bg-blue-50 dark:hover:bg-cyan-900/20"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <div className="flex justify-center md:justify-start gap-6 pt-4">
            <a href="https://www.linkedin.com/in/raj-wadhwa" aria-label="Visit my LinkedIn profile" target="_blank" rel="noreferrer" className="p-3 rounded-full glass-card text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 hover:-translate-y-1 active:scale-95 transition-all duration-300">
              <Linkedin size={22} />
            </a>
            <a href="https://www.github.com/Rajwadhwa010" aria-label="Visit my GitHub profile" target="_blank" rel="noreferrer" className="p-3 rounded-full glass-card text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 hover:-translate-y-1 active:scale-95 transition-all duration-300">
              <Github size={22} />
            </a>
            <a href="mailto:wadhwaraj51@gmail.com" aria-label="Send me an email" className="p-3 rounded-full glass-card text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 hover:-translate-y-1 active:scale-95 transition-all duration-300">
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex-1 flex justify-center items-center"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 dark:from-cyan-400/20 dark:to-blue-600/20 rounded-[3rem] rotate-6 scale-105 backdrop-blur-3xl animate-pulse"></div>
            <div className="absolute inset-0 glass-card rounded-[3rem] -rotate-3 scale-105 border border-white/40 dark:border-white/10"></div>
            
            <div className="absolute inset-0 z-10 rounded-[3rem] overflow-hidden p-2 bg-white dark:bg-white/5 shadow-2xl">
                <img
                  src="/profile.jpg"
                  alt="Raj Wadhwa"
                  className="w-full h-full object-cover rounded-[2.5rem]"
                  onError={(e) => {
                    e.target.src = "https://ui-avatars.com/api/?name=Raj+Wadhwa&size=512&background=0D8ABC&color=fff";
                  }}
                />
                {/* Internal shadow overlay replacing border */}
                <div className="absolute inset-2 rounded-[2.5rem] shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] pointer-events-none"></div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero