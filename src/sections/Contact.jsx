import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

function Contact() {
  return (
    <section id="contact" className="section-padding relative">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl -z-10 animate-float"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="section-title mb-4">
          Contact <span className="text-gradient">Me</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Have a question or want to work together? Let's connect!
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card p-8 rounded-3xl h-full flex flex-col justify-between relative overflow-hidden">
               <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl"></div>
              
               <div>
                  <h3 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">Get In Touch</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                    Whether you have an idea for a project or just want to say hi, feel free to shoot me a message. I'll get back to you as soon as I can!
                  </p>
               </div>

              <div className="space-y-6">
                <a href="mailto:wadhwaraj51@gmail.com" className="flex items-center gap-4 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail size={20} className="text-blue-600 dark:text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Email Me</p>
                    <p className="font-semibold">wadhwaraj51@gmail.com</p>
                  </div>
                </a>

                <a href="https://www.github.com/Rajwadhwa010" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Github size={20} className="text-slate-700 dark:text-slate-300" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">GitHub</p>
                    <p className="font-semibold">Rajwadhwa010</p>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/raj-wadhwa" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Linkedin size={20} className="text-blue-600 dark:text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">LinkedIn</p>
                    <p className="font-semibold">raj-wadhwa</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300 group pt-2">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin size={20} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Location: India</p>
                    <p className="font-semibold text-[13px] text-indigo-600 dark:text-indigo-400 mt-0.5 tracking-tight">Open to internship / full-time opportunities</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl">
              <h3 className="text-2xl font-bold mb-8 text-slate-800 dark:text-white">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Name</label>
                    <input
                      type="text"
                      placeholder=""
                      className="w-full p-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-cyan-500/50 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 backdrop-blur-sm shadow-inner"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Email</label>
                    <input
                      type="email"
                      placeholder=""
                      className="w-full p-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-cyan-500/50 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 backdrop-blur-sm shadow-inner"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Message</label>
                  <textarea
                    placeholder="How can I help you?"
                    rows="5"
                    className="w-full p-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-cyan-500/50 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 backdrop-blur-sm shadow-inner resize-none"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  <Send size={18} className="animate-pulse" />
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  )
}

export default Contact