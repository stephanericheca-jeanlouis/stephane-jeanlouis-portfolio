
export default function Navbar (){
    return(
        <nav className="flex justify-between items-center px-8 py-5 border-b border-white/8 sticky top-0 bg-neutral-950/85 backdrop-blur-md z-10"> 
       
        <span className="font-mono text-sm text-violet-400"> 
            Stépahne.dev
        </span>
           
            <div className="flex gap-6">
                <a href="#Skills" className="text-xs text-white/50 hover:text-violet-400 transition-colors">Skills</a>
                <a href="#Projects" className="text-xs text-white/50 hover:text-violet-400 transition-colors">Projects</a>
                <a href="#Contact" className="text-xs text-white/50 hover:text-violet-400 transition-colors">Contact</a>
            </div>
        </nav>
        );
}