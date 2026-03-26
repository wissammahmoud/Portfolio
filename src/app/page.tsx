"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Shield, Code, User, Mail, MessageSquare } from "lucide-react";

const NavItem = ({ icon: Icon, label }: { icon: any; label: string }) => (
  <motion.button
    whileHover={{ scale: 1.1, backgroundColor: "rgba(192, 132, 252, 0.15)" }}
    whileTap={{ scale: 0.95 }}
    className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 backdrop-blur-md transition-all"
    title={label}
  >
    <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
    <span className="absolute right-14 scale-0 rounded bg-white/10 border border-white/20 px-2 py-1 text-xs text-white backdrop-blur-lg group-hover:scale-100 transition-all origin-right whitespace-nowrap">
      {label}
    </span>
  </motion.button>
);

const ServiceCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any; title: string; description: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.6 }}
    whileHover={{ y: -5, borderColor: "rgba(192, 132, 252, 0.3)" }}
    className="w-full max-w-[320px] p-6 rounded-2xl glass border border-white/10 space-y-3 group"
  >
    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
      <Icon className="h-5 w-5 text-primary" />
    </div>
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </motion.div>
);

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Hero Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-40 mix-blend-lighten"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
      </div>

      {/* Floating Futuristic Navbar */}
      <nav className="fixed right-8 top-1/2 z-50 -translate-y-1/2 flex flex-col gap-4">
        <div className="flex flex-col gap-4 p-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
          <NavItem icon={Cpu} label="System Core" />
          <NavItem icon={Code} label="Spec Driven" />
          <NavItem icon={User} label="Profile" />
          <NavItem icon={MessageSquare} label="Connect" />
        </div>
      </nav>

      {/* Main Content Layout */}
      <main className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-12 px-8 lg:px-24 items-center">
        
        {/* Left Most: Text and Subtext */}
        <div className="lg:col-span-4 space-y-6 pt-20 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary uppercase tracking-widest">
              <Zap className="h-3 w-3 fill-primary" />
              Agentic Intelligence
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white leading-[0.9]">
              Wissam <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">
                Mahmoud
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-md leading-relaxed">
              GenAI Engineer with 3+ years pioneering **Agentic RAG Systems** and 
              **Spec-Driven Development** for secure, private-tier AI ecosystems.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 rounded-full bg-primary text-black font-semibold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(192,132,252,0.3)]">
                Deploy Agent
              </button>
              <button className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all">
                View Specs
              </button>
            </div>
          </motion.div>
        </div>

        {/* Middle: Empty Space */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* Right Most: Cards on top of each other */}
        <div className="lg:col-span-4 flex flex-col items-end gap-6 pb-20 lg:pb-0">
          <ServiceCard 
            icon={Shield} 
            title="Private AI Ecosystems" 
            description="Architecting high-security GenAI environments for enterprise-grade private systems with zero data leakage."
            delay={0.2}
          />
          <ServiceCard 
            icon={Code} 
            title="Spec-Driven Engineering" 
            description="Formalizing AI-driven development through rigorous specification-first approaches for predictable Agentic behavior."
            delay={0.4}
          />
        </div>
      </main>

      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-[20%] w-64 h-64 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-[10%] w-96 h-96 bg-accent/5 rounded-full blur-[140px] pointer-events-none" />
    </div>
  );
}
