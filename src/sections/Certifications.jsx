import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const certificates = [
  {
    title: "Java Programming",
    provider: "Neocolab",
    date: "May 2025",
    image: "/cert_java.png",
    fallback: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400",
    color: "from-blue-500/5",
    hoverColor: "group-hover:text-blue-600 dark:group-hover:text-cyan-400",
    link: "https://github.com/Rajwadhwa010/java-programming"
  },
  {
    title: "Data Structures and Algorithms",
    provider: "Neocolab",
    date: "Dec 2024",
    image: "/cert_dsa.png",
    fallback: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80&w=400",
    color: "from-indigo-500/5",
    hoverColor: "group-hover:text-indigo-600 dark:group-hover:text-cyan-400",
    link: "https://github.com/Rajwadhwa010/data-structure-algo"
  },
  {
    title: "Computer Networking",
    provider: "Coursera",
    date: "Dec 2024",
    image: "/cert_network.png",
    fallback: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400",
    color: "from-purple-500/5",
    hoverColor: "group-hover:text-purple-600 dark:group-hover:text-cyan-400",
    link: "https://www.coursera.org/account/accomplishments/verify/5W99ZMF7ADTG"
  },
  {
    title: "Web Development (25 Hours Live Course)",
    provider: "Rising Tech Pro",
    date: "March 2024",
    image: "/cert_web.png",
    fallback: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400",
    color: "from-emerald-500/5",
    hoverColor: "group-hover:text-emerald-600 dark:group-hover:text-cyan-400",
    link: "https://github.com/Rajwadhwa010/web-Development-certificate"
  }
];

function Certifications() {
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
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="section-padding relative bg-slate-50 dark:bg-[#0a0a0a]">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="section-title mb-4">
          My <span className="text-gradient">Certifications</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Professional achievements and courses completed to enhance my technical expertise.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4"
      >
        {certificates.map((cert, index) => (
          <motion.div key={index} variants={itemVariants} className="group glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 text-center relative overflow-hidden flex flex-col items-center">
            <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
            <div className="relative w-full aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
               <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => { e.target.src = cert.fallback; }}
              />
            </div>
            <h3 className={`text-lg font-bold text-slate-800 dark:text-slate-100 ${cert.hoverColor} transition-colors mb-2`}>
              {cert.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              {cert.provider}
            </p>
            {cert.date && (
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                {cert.date}
              </p>
            )}
            <div className="mt-auto pt-4 w-full flex justify-between items-center px-1">
              <span className="text-xs inline-block px-3 py-1 bg-blue-100/50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">
                Certificate
              </span>
              {cert.link && (
                <a href={cert.link} target="_blank" className="flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors z-10 relative">
                  View <ExternalLink size={14} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}

export default Certifications