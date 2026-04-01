import { Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-white dark:bg-[#050505] border-t border-gray-200 dark:border-white/10 py-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 dark:via-cyan-400/50 to-transparent"></div>
      
      {/* Background soft glow */ }
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-blue-500/10 dark:bg-cyan-400/10 blur-[80px] -z-10"></div>

      <div className="max-w-6xl mx-auto px-6 text-center z-10 relative flex flex-col items-center">
        <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 drop-shadow-sm">
          Raj Wadhwa
        </h3>
        
        <p className="text-slate-600 dark:text-slate-400 mb-6 font-medium text-[15px] flex items-center justify-center gap-2 bg-slate-50/50 dark:bg-white/5 px-4 py-1.5 rounded-full border border-slate-200/50 dark:border-white/5">
          Crafted with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" /> by Raj
        </p>
        
        <p className="text-sm font-medium text-slate-400/80 dark:text-slate-500/80 tracking-wide">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer