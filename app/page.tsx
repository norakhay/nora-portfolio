"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Github, Linkedin, Mail, Phone, MapPin, 
  Code2, Database, Brain, MessageSquare, 
  Award, Languages, ExternalLink 
} from "lucide-react";


const SectionWrapper = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="py-24 px-6 md:px-12 max-w-7xl mx-auto"
  >
    {children}
  </motion.section>
);

export default function Portfolio() {
  
  
  const SOCIAL_LINKS = {
    github: "https://github.com/norakhay", 
    linkedin: "https://www.linkedin.com/in/nora-alkhayyat", 
    email: "mailto:noraalkhayyat07@gmail.com"
  };

  const PROJECTS = [
    {
      title: "Beauty Clinic Java System",
      tech: "Java (OOP)",
      desc: "A management system for clinic reservations featuring patient tracking and loyalty points.",
      link: "https://github.com/norakhay/beautyclinic" 
    },
    {
      title: "Shopping System DB",
      tech: "SQL / Database",
      desc: "Complete database schema for an online store, managing customers, products, and orders.",
      link: "https://github.com/norakhay/shopping-online-system" 
    },
    {
      title: "Chocolate Website",
      tech: "HTML, CSS, JavaScript",
      desc: "A chocolate website that features simple but intregated basic shopping experience.",
      link: "https://github.com/norakhay/chocolux-website" 
    }
  ];

  return (
    <main className="relative bg-[#030014] text-white min-h-screen">

      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-900/20 blur-[120px]" />
      </div>

      <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/5 py-4 px-8 flex justify-between items-center">
        <span className="text-xl font-bold tracking-tighter">NORA AL-KHAYYAT<span className="text-purple-500">.</span></span>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      <SectionWrapper>
        <div className="mt-20 grid md:grid-cols-2 items-center gap-12">
          <div className="text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-4 py-1.5 mb-6 text-sm font-medium border border-purple-500/30 rounded-full bg-purple-500/10 text-purple-300"
            >
              Available for Internships
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Software <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-300">Engineering</span> Student
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-xl">
              Aspiring Data Analyst & Solution Architect. Focused on building impactful, efficient, and scalable tech solutions.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a href="#projects" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold transition-all hover:scale-105">View My Work</a>
              <a href="#contact" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-semibold transition-all">Contact Me</a>
            </div>
          </div>
          
      
          <div className="relative flex justify-center">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="/images/me.png"
                alt="Nora Al-Khayyat"
                className="w-full h-full object-cover"
                onError={(e) => {
                
                  e.currentTarget.src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="about">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold mb-4">About Me</h2>
            <div className="h-1 w-20 bg-purple-600 rounded-full" />
          </div>
          <div className="md:col-span-2 space-y-6 text-gray-300 text-lg">
            <p>
              Third-year student at <span className="text-white font-semibold">Applied Science University (ASU)</span> in Amman. 
              I am motivated by solving complex problems and gaining real-world experience.
            </p>
            <p>
              I have a unique background in <span className="text-purple-400">Esports Administration</span>, which has 
              taught me how to handle high-pressure situations and lead diverse teams.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="experience">
        <h2 className="text-3xl font-bold mb-12 text-center">Work Experience</h2>
        <div className="space-y-6">
          {[
            { role: "Tournament Administrator", company: "Royal Knights LLC", time: "2021 – Present" },
            { role: "Chat Moderator", company: "Royal Knights LLC", time: "2021 – 2025" }
          ].map((job, i) => (
            <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="text-xl font-bold text-purple-300">{job.role}</h3>
                  <p className="text-gray-400">{job.company}</p>
                </div>
                <span className="text-sm font-mono text-purple-500">{job.time}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

    
      <SectionWrapper id="projects">
        <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {PROJECTS.map((proj, index) => (
            <div key={index} className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all">
              <div className="relative z-10">
                <span className="text-xs font-mono text-purple-400 mb-2 block">{proj.tech}</span>
                <h3 className="text-xl font-bold mb-4">{proj.title}</h3>
                <p className="text-gray-400 text-sm mb-6">{proj.desc}</p>
                <a 
                  href={proj.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-purple-400 transition-colors"
                >
                  View Code <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      
      <SectionWrapper id="contact">
        <div className="rounded-[2rem] p-12 bg-gradient-to-br from-purple-900/20 to-transparent border border-white/10 text-center">
          <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
          <div className="flex flex-col md:flex-row justify-center gap-12 mb-12">
            <div className="flex items-center justify-center gap-3">
              <Mail className="text-purple-500" />
              <span className="text-gray-300">noraalkhayyat07@gmail.com</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <MapPin className="text-purple-500" />
              <span className="text-gray-300">Amman, Jordan</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-6">
            <a 
              href={SOCIAL_LINKS.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-purple-600 transition-all"
            >
              <Github size={24} />
            </a>
            <a 
              href={SOCIAL_LINKS.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-purple-600 transition-all"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </SectionWrapper>

      
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} Nora Al-Khayyat. Software Engineering Student.</p>
      </footer>
    </main>
  );
}