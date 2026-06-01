
export default function  Hero () {
    return(
    
        <section className="max-w-2x1 mx-auto px-8 py-20">

        <div className="text-xs text-violet-400 font-mono mb-5 flex items-center gap-2"> 
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
        Available for opportunities 
        </div>

      <h1 className="text-5xl font-semibold leading-tight tracking-tight mb-5">Stéphane Richeca <span className="text-violet-400">JEAN LOUIS</span> </h1>

      <p className="text-base text-white/55 leading-relaxed max-w-xl mb-8">{"Computer science student at ESIH (Port-au-Prince, Haiti), I build applications that integrate artificial intelligence to solve concrete problems."}</p>

      <div className="flex gap-3 flex-wrap">

        <a href="https://github.com/stephanericheca-jeanlouis" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-violet-400 text-neutral-950 rounded-lg text-sm font-medium hover:opacity-85 transition-opacity">GitHub</a>

        <a href="mailto:richecajeanlouis803@gmail.com" className="px-5 py-2.5 border border-white/15 text-white/70 rounded-lg text-sm hover:border-violet-400 hover:text-violet-400 transition-colors">Email</a>
      </div>

        </section>
    );
}

