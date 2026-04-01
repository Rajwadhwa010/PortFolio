import { motion } from 'framer-motion';
import { Layout, Server, Code2, Wrench } from 'lucide-react';

function Skills() {
  const skillCategories = [
    {
      title: "Frontend & UI",
      icon: <Layout className="text-blue-500" size={24} />,
      color: "from-blue-500/10 to-cyan-500/10",
      border: "hover:border-blue-500/50",
      skills: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
        { name: 'Redux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg' },
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      ]
    },
    {
      title: "Backend & Databases",
      icon: <Server className="text-emerald-500" size={24} />,
      color: "from-emerald-500/10 to-teal-500/10",
      border: "hover:border-emerald-500/50",
      skills: [
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
      ]
    },
    {
      title: "Core Languages",
      icon: <Code2 className="text-orange-500" size={24} />,
      color: "from-orange-500/10 to-rose-500/10",
      border: "hover:border-orange-500/50",
      skills: [
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
        { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
        { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      ]
    },
    {
      title: "Tools & Version Control",
      icon: <Wrench className="text-purple-500" size={24} />,
      color: "from-purple-500/10 to-fuchsia-500/10",
      border: "hover:border-purple-500/50",
      skills: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring" } }
  };

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-white/30 dark:bg-black/20">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-[100px] -z-10 animate-float translate-x-[-20%]"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -z-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-6xl mx-auto relative z-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical capabilities and the tools I use to build complete modern applications.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              variants={itemVariants}
              className={`glass-card rounded-[2rem] p-8 md:p-10 relative overflow-hidden group border border-gray-200/50 dark:border-white/5 transition-all duration-300 ${category.border} hover:shadow-lg`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex items-center gap-5 mb-8">
                <div className="bg-white/80 dark:bg-white/10 p-4 rounded-2xl shadow-sm backdrop-blur-md">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300">
                  {category.title}
                </h3>
              </div>

              <div className="relative z-10 flex flex-wrap gap-4">
                {category.skills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col items-center justify-center gap-2 bg-white/70 dark:bg-black/20 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm hover:-translate-y-2 hover:bg-white dark:hover:bg-white/10 hover:shadow-md transition-all duration-300 border border-gray-200/50 dark:border-white/5 min-w-[80px]"
                  >
                    <img 
                      src={skill.icon} 
                      alt={skill.name} 
                      className="w-10 h-10 filter transition-transform duration-300 transform group-hover:scale-110 drop-shadow-sm"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracker-wide mt-1">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;