import { motion } from 'framer-motion';
import { Brain, Star } from 'lucide-react';

function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, type: "spring" } }
  };

  const achievements = [
    {
      title: "5-Star HackerRank (C++)",
      desc: "Achieved a prestigious 5-Star rating in C++ problem solving on HackerRank.",
      icon: <Star size={36} className="fill-green-500 text-green-500" />,
      color: "from-green-400 to-emerald-500",
      bg: "bg-green-500/10",
      iconColor: "text-green-500"
    },
    {
      title: "150+ DSA Problems Solved",
      desc: "Consistently cracking algorithmic challenges with 150+ problems solved across LeetCode and CodeChef.",
      icon: <Brain size={36} />,
      color: "from-orange-400 to-rose-500",
      bg: "bg-orange-500/10",
      iconColor: "text-orange-500"
    }
  ];

  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>
      
      {/* Dynamic Backgrounds */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute top-3/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] -z-10 animate-float" style={{ animationDelay: "2s" }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="section-title mb-4">
          Key <span className="text-gradient">Achievements</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg px-4">
          Highlighting my active dedication to competitive programming and algorithmic problem solving.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto relative z-10 px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {achievements.map((achievement, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-10 rounded-[2rem] relative overflow-hidden group cursor-pointer border border-gray-200/50 dark:border-white/5 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] transition-all duration-300 text-center flex flex-col items-center"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-[0.03] dark:group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className={`w-20 h-20 rounded-3xl ${achievement.bg} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 relative z-10`}>
                <div className={`${achievement.iconColor}`}>
                  {achievement.icon}
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 mb-4 group-hover:from-blue-600 group-hover:to-cyan-500 transition-colors duration-300">
                  {achievement.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-[15px] font-medium leading-relaxed">
                  {achievement.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements