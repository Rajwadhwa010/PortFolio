import { useState, useEffect } from 'react';
import { Menu, X, Home, User, Code, Briefcase, Mail, Moon, Sun, GraduationCap } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'contact'];
      let current = '';

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust offset as needed for your sticky header height and when to trigger
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
          }
        }
      });

      if (current) {
        setActiveSection(current);
      } else if (window.scrollY === 0) {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navItems = [
    { id: 'home', href: '#home', label: 'Home', icon: Home },
    { id: 'about', href: '#about', label: 'About', icon: User },
    { id: 'education', href: '#education', label: 'Education', icon: GraduationCap },
    { id: 'skills', href: '#skills', label: 'Skills', icon: Code },
    { id: 'projects', href: '#projects', label: 'Projects', icon: Briefcase },
    { id: 'contact', href: '#contact', label: 'Contact', icon: Mail },
  ];

  return (
    <nav className="flex justify-between items-center px-6 py-4 glass fixed w-full top-0 z-50 transition-all duration-300">
      <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-cyan-400 tracking-tight cursor-pointer" onClick={() => window.scrollTo(0,0)}>
        Raj.
      </h1>

      <div className="flex items-center gap-6">
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-slate-700 dark:text-slate-300 font-medium items-center">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={`group relative flex items-center gap-2 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-300 ${activeSection === item.id ? 'text-blue-600 dark:text-cyan-400' : ''}`}>
                <item.icon size={16} className={`opacity-70 group-hover:opacity-100 transition-opacity ${activeSection === item.id ? 'opacity-100' : ''}`} />
                <span className="text-sm font-semibold">{item.label}</span>
                <span className={`absolute -bottom-1.5 left-0 h-0.5 bg-blue-600 dark:bg-cyan-400 transition-all duration-300 ${activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 focus:outline-none transition-all duration-300 backdrop-blur-md"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <Sun size={20} className="text-amber-400 animate-fade-in" /> : <Moon size={20} className="text-slate-600 animate-fade-in" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2.5 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full glass shadow-xl md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 py-4' : 'max-h-0 py-0'}`}>
        <ul className="flex flex-col gap-2 px-6 text-slate-700 dark:text-slate-300 font-medium">
          {navItems.map((item) => (
            <li key={item.href}>
              <a 
                href={item.href} 
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-cyan-400 transition-all duration-200" 
                onClick={() => setIsOpen(false)}
              >
                <item.icon size={18} className="opacity-80" />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar