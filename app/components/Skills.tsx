

import {    SiJavascript, 
            SiTypescript, 
            SiPython,
            SiReact, 
            SiNextdotjs, 
            SiTailwindcss,
            SiGit, 
            SiGithub,
            SiLinux, 
            SiMysql, 
            SiPostgresql, 
            SiMongodb
 } from "react-icons/si";

const categories = [
    {
    
        title:"Languages",
        
        skills:[
            {logo:SiJavascript, color:"#F7DF1E", name:"JavaScript"},
            {logo:SiTypescript, color:"#3178C6", name:"TypeScript"},
            {logo:SiPython, color:"#3776AB", name:"Python"}
    ]

    },

    {
    
        title:"Frameworks & Libraries",
        
        skills:[
            {logo:SiReact, color:"#61DAFB", name:"React"},
            {logo:SiNextdotjs, color:"#FFFFFF", name:"Next.js"},
            {logo:SiTailwindcss, color:"#06B6D4", name:"Tailwind CSS"}
    ]

    },

    {
    
        title:"Tools & Platforms",
        
        skills:[
            {logo:SiGit, color:"#F05032", name:"Git"},
            {logo:SiGithub, color:"#FFFFFF", name:"GitHub"},
            {logo:SiLinux, color:"#FCC624", name:"Linux"}
    ]

    },
    
    {
    
        title:"Databases",
        
        skills:[
            {logo:SiMongodb, color:"#47A248", name:"MongoDB"},
            {logo:SiMysql, color:"#4479A1", name:"MySQL"},
            {logo:SiPostgresql, color:"#4169E1", name:"PostgreSQL"}
    ]

    },
]
export default function Skill (){  
    
    return(
        <section id="skills" className="max-w-2xl px-8  py-14">
            <div className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-7">// Skills </div>
                            
                <div className="flex flex-col gap-8"> {
                    categories.map((category) => (
                        <div key={category.title}>
                            <h3 className="text-sm text-white/40 mb-3 font-medium">{category.title}</h3>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">{
                                    category.skills.map((skill) => (
                                        <div key={skill.name} className="bg-white/4 border border-white/8 rounded-xl px-4 py-3.5 flex items-center gap-3">
                                            <skill.logo size={20} style={{color: skill.color}}/>
                                            <span className="text-sm text-neutral-200">{skill.name}</span>
                                        </div>
                                    ))}</div>
                        </div>
                    ))}</div>
                
        </section>
    );
}