import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { motion } from 'framer-motion';

function Education() {
  const educationData = [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Lovely Professional University',
      location: 'Punjab, India',
      duration: 'Since August 2023',
      grade: 'CGPA: 7.22',
      icon: GraduationCap,
      color: 'bg-blue-600 dark:bg-cyan-500'
    },
    {
      degree: 'Intermediate',
      institution: 'Saket Public School',
      location: 'Madhya Pradesh, India',
      duration: 'Jun 2020 – May 2022',
      grade: 'Percentage: 76.4%',
      icon: Award,
      color: 'bg-indigo-500 dark:bg-indigo-400'
    },
    {
      degree: 'Matriculation',
      institution: 'Saket Public School',
      location: 'Madhya Pradesh, India',
      duration: 'Jun 2019 – Apr 2020',
      grade: 'Percentage: 88%',
      icon: Award,
      color: 'bg-purple-500 dark:bg-purple-400'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="education" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A look at my academic journey and educational qualifications.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-500/20 before:to-transparent"
        >
          {educationData.map((item, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-12 last:mb-0`}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#0a0a0a] ${item.color} shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10`}>
                <item.icon className="w-4 h-4 text-white" />
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-6 md:p-8 rounded-2xl group-hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/50 to-indigo-500/50"></div>
                
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  {item.degree}
                </h3>
                <h4 className="text-lg font-semibold text-blue-600 dark:text-cyan-400 mb-4">
                  {item.institution}
                </h4>

                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-200 dark:border-slate-800/50 font-medium text-slate-700 dark:text-slate-300">
                    <span>{item.grade}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Education;
