import { motion } from 'framer-motion';

function CodingProfiles() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="section-padding relative bg-slate-50 dark:bg-[#0a0a0a]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="section-title mb-4">
          Coding <span className="text-gradient">Profiles</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Track my problem-solving journey across various competitive programming platforms.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="flex flex-wrap justify-center gap-6 md:gap-10 max-w-4xl mx-auto"
      >

        <motion.a
          variants={itemVariants}
          href="https://www.github.com/Rajwadhwa010"
          target="_blank" rel="noreferrer"
          className="group glass-card px-8 py-6 rounded-2xl hover:-translate-y-2 active:scale-95 hover:shadow-xl hover:shadow-slate-200 dark:hover:shadow-cyan-900/20 transition-all duration-300 flex items-center gap-4 w-full sm:w-auto min-w-[200px] justify-center"
        >
          <span className="font-bold text-xl text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">GitHub</span>
        </motion.a>

        <motion.a
          variants={itemVariants}
          href="https://leetcode.com/"
          target="_blank" rel="noreferrer"
          className="group glass-card px-8 py-5 rounded-2xl hover:-translate-y-2 active:scale-95 hover:shadow-xl hover:shadow-orange-200 dark:hover:shadow-orange-900/20 transition-all duration-300 flex flex-col items-center justify-center min-w-[200px]"
        >
          <span className="font-bold text-xl text-slate-800 dark:text-slate-100 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors mb-1">LeetCode</span>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-orange-400/80 transition-colors">Solved 200+ Problems</span>
        </motion.a>

        <motion.a
          variants={itemVariants}
          href="https://hackerrank.com/"
          target="_blank" rel="noreferrer"
          className="group glass-card px-8 py-6 rounded-2xl hover:-translate-y-2 active:scale-95 hover:shadow-xl hover:shadow-green-200 dark:hover:shadow-green-900/20 transition-all duration-300 flex items-center gap-4 w-full sm:w-auto min-w-[200px] justify-center"
        >
          <span className="font-bold text-xl text-slate-800 dark:text-slate-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">HackerRank</span>
        </motion.a>

      </motion.div>

    </section>
  )
}

export default CodingProfiles