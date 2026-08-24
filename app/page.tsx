"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { FormEvent } from "react";
import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Link2,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquareQuote,
  Play,
  RefreshCw,
  Rocket,
  Send,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    title: "Backend",
    icon: Database,
    skills: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "AI & ML",
    icon: BrainCircuit,
    skills: ["Python", "Machine Learning", "RAG Systems"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS Basics", "GitHub Actions"],
  },
  {
    title: "Tools",
    icon: Sparkles,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
  },
];

const experience = [
  {
    title: "Founder",
    company: "Jarosun Technologies Pvt Ltd",
    duration: "2024 — Present",
    description:
      "Leading product strategy, client communication, and technical execution while building impactful digital solutions for real-world needs.",
    icon: Building2,
  },
  {
    title: "Full Stack Developer & Business Analyst (Intern)",
    company: "Coding Arena",
    duration: "March 2026 — Present",
    description:
      "Engineered end-to-end full-stack web applications and conducted business analysis to translate complex requirements into scalable technical architectures, streamlined workflows, and high-performance digital products.",
    icon: Briefcase,
  },
  {
    title: "Tech Enthusiast & Builder",
    company: "Self-driven Learning & Projects",
    duration: "2022 — Present",
    description:
      "Continuously developing practical skills in AI, full-stack engineering, cloud basics, and modern product development to ship useful experiences.",
    icon: Sparkles,
  },
];

const projects = [
  {
    title: "Jarosun Technologies",
    subtitle: "Company Website",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description:
      "Official company website and digital platform for Jarosun Technologies Pvt Ltd, delivering a modern brand presence, client solutions showcase, and high-performance digital experience.",
    results: [
      "Official corporate website & brand presence",
      "Interactive company services & product showcase",
      "High-performance responsive UI/UX architecture",
    ],
    href: "https://jarosun-delta.vercel.app/",
    githubHref: "https://github.com/jarosuntechnologies-rgb/jarosun",
  },
  {
    title: "Health Care RAG Model",
    subtitle: "Clinical AI & Guideline Retrieval Engine",
    stack: ["Python", "FastAPI", "LangChain", "RAG / LLMs", "Vector DB", "React"],
    description:
      "An intelligent clinical Retrieval-Augmented Generation (RAG) assistant designed for evidence-based medical guideline retrieval, clinical document ingestion, and context-grounded AI search.",
    results: [
      "Evidence-based clinical guideline search & retrieval",
      "Medical document ingestion & vector embedding pipeline",
      "Context-grounded medical Q&A with verifiable citations",
    ],
    href: "https://healthcare-rag-frontend-8qf5.onrender.com/",
    githubHref: "https://github.com/sunnybitla",
  },
  {
    title: "AI-Job Applier",
    subtitle: "AI Career Automation",
    stack: ["Python", "FastAPI", "React", "OpenAI / LLMs", "Playwright"],
    description:
      "An intelligent automation platform that parses job descriptions, generates tailored resumes and customized cover letters, and automates application submissions at scale.",
    results: [
      "AI-driven resume & cover letter tailoring",
      "Automated job matching & parsing engine",
      "Streamlined multi-platform application workflow",
    ],
    href: "https://ai-job-applier-agent.onrender.com/",
    githubHref: "https://github.com/sunnybitla/internguru",
  },
  {
    title: "Startup Ecosystem Explorer",
    subtitle: "Discovery & Analytics Platform",
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    description:
      "An interactive platform designed to discover, track, and analyze startup ecosystems, funding trends, incubator networks, and vital founder resources.",
    results: [
      "Startup directory & incubator network tracking",
      "Ecosystem analytics & market intelligence",
      "Interactive funding and resource visualization",
    ],
    href: "https://startup-ecosystem-explorer-khaki.vercel.app/",
    githubHref: "https://github.com/sunnybitla/startup-ecosystem-explorer",
  },
];

const achievements = [
  {
    title: "IIT Bombay Incubator Summit",
    subtitle: "Selected Startup Participant",
    icon: Rocket,
  },
  {
    title: "Startup Founder",
    subtitle: "Jarosun Technologies Pvt Ltd",
    icon: Building2,
  },
  {
    title: "Multiple Full Stack Projects",
    subtitle: "Successfully developed and shipped",
    icon: Code2,
  },
  {
    title: "Open Source Contributions",
    subtitle: "GitHub projects and experiments",
    icon: GitBranch,
  },
];

const certifications = [
  "AWS Cloud Fundamentals",
  "Python Certifications",
  "Web Development Certifications",
  "AI/ML Certifications",
];



const stats = [
  { label: "Startup Founder", value: "Jarosun" },
  { label: "AI Developer", value: "Specialist" },
  { label: "Full Stack", value: "Expert" },
  { label: "Projects Built", value: "10+" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export default function Home() {
  const [activeNav, setActiveNav] = useState("about");
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState<{ title: string; href: string } | null>(null);
  const [iframeLoading, setIframeLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [formSuccessMessage, setFormSuccessMessage] = useState("");

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError("Please provide your name, email address, and a message.");
      setFormStatus("error");
      return;
    }

    setFormStatus("submitting");
    setFormError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok && !data.needsActivation) {
        throw new Error(data.error || "Could not send message.");
      }

      if (data.needsActivation) {
        setFormSuccessMessage(
          "Action Required: FormSubmit sent a 1-time 'Activate Form' confirmation email to sunniebitla@gmail.com. Please check your inbox (or Spam/Promotions folder) and click 'Activate Form' so future submissions arrive automatically!"
        );
      } else {
        setFormSuccessMessage(
          "Thank you for reaching out! Your message has been delivered directly to sunniebitla@gmail.com. I will get back to you promptly."
        );
      }

      setFormStatus("success");
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (err: any) {
      console.error("Form error:", err);
      setFormStatus("error");
      setFormError(err.message || "Failed to deliver message. You can also email sunniebitla@gmail.com directly.");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsResumeModalOpen(false);
        setPreviewProject(null);
      }
    };
    if (isResumeModalOpen || previewProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isResumeModalOpen, previewProject]);

  return (
    <div className="relative min-h-screen bg-[#0a0e27] text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 animated-gradient z-0" />

      {/* Floating Orbs */}
      <div className="floating-orb floating-orb-1" />
      <div className="floating-orb floating-orb-2" />
      <div className="floating-orb floating-orb-3" />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <header className="sticky top-0 z-50 border-b border-white/10">
          <div className="glass">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
              <motion.a
                href="#top"
                className="flex items-center gap-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-sm font-bold text-white shadow-lg shadow-purple-500/50">
                  SB
                </div>
                <div>
                  <p className="text-base font-semibold tracking-tight text-white">Sunnie Bitla</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-purple-300">Builder • Founder</p>
                </div>
              </motion.a>

              <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="relative text-slate-300 hover:text-white transition group"
                    whileHover={{ y: -2 }}
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300" />
                  </motion.a>
                ))}
              </nav>

              <motion.a
                href="#contact"
                className="glass-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white border border-white/15 magnetic-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let&apos;s Talk
                <ArrowRight size={16} />
              </motion.a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative px-6 pt-20 pb-20 lg:px-8 lg:pt-32 lg:pb-32">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid items-center gap-12 lg:grid-cols-2"
            >
              {/* Left Content */}
              <motion.div variants={itemVariants} className="space-y-8">
                <motion.div
                  className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 border-purple-500/30 w-fit"
                  whileHover={{ scale: 1.05 }}
                >
                  <Sparkles size={14} className="text-purple-400" />
                  <span className="text-sm font-medium text-purple-200">Open to opportunities</span>
                </motion.div>

                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-purple-300">
                    Software Engineer • Startup Founder • Full Stack Developer
                  </p>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-[-0.02em] bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-blue-200">
                    Building Software That Matters
                  </h1>
                  <p className="text-lg md:text-xl leading-8 text-slate-300 max-w-xl">
                    B.Tech CSE Student | Founder at Jarosun Technologies | Building AI, Full Stack, and Cloud solutions that create real impact.
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <motion.a
                    href="#projects"
                    className="glass-hover inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white border border-purple-500/50 bg-gradient-to-r from-purple-600/20 to-blue-600/20 magnetic-button"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168, 85, 247, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Projects
                    <ArrowRight size={18} />
                  </motion.a>
                  <motion.button
                    type="button"
                    onClick={() => setIsResumeModalOpen(true)}
                    className="glass-hover inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white border border-white/20 magnetic-button cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye size={18} />
                    View Resume
                  </motion.button>
                  <motion.a
                    href="/Bitla_sunny.pdf"
                    download="Sunnie_Bitla_Resume.pdf"
                    className="glass-hover inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-base font-semibold text-purple-200 border border-purple-500/30 bg-purple-500/10 magnetic-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Download PDF Resume"
                  >
                    <Download size={18} />
                    Download
                  </motion.a>
                </div>

                {/* Statistics */}
                <motion.div
                  className="grid grid-cols-2 gap-4 pt-4"
                  variants={containerVariants}
                >
                  {stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      variants={itemVariants}
                      className="glass rounded-xl p-4 group glass-hover cursor-default"
                      whileHover={{ y: -4 }}
                    >
                      <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                        {stat.value}
                      </p>
                      <p className="text-xs uppercase tracking-[0.15em] text-slate-400 mt-2 group-hover:text-slate-300 transition">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right - Profile Card */}
              <motion.div
                variants={itemVariants}
                className="relative"
                whileHover={{ y: -8 }}
              >
                {/* Glow Effect */}
                <div className="absolute -inset-20 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition duration-1000" />

                <motion.div
                  className="glass rounded-3xl p-8 relative glow-effect"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {/* Floating animation */}
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                  >
                    <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />

                    <div className="space-y-6 relative z-10">
                      {/* Profile Status */}
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                            <span className="w-3 h-3 rounded-full bg-yellow-500" />
                            <span className="w-3 h-3 rounded-full bg-red-500" />
                          </div>
                          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Active</span>
                        </div>

                        <h3 className="text-2xl font-bold mb-2">Currently Building</h3>
                        <p className="text-sm text-slate-400">AI-powered solutions & startup products</p>
                      </div>

                      {/* Info Grid */}
                      <div className="space-y-3">
                        <motion.div
                          className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 group/item"
                          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                        >
                          <span className="flex items-center gap-2 text-sm">
                            <Rocket size={16} className="text-purple-400" />
                            Founder Mindset
                          </span>
                          <span className="text-xs font-semibold text-purple-300">Active</span>
                        </motion.div>

                        <motion.div
                          className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 group/item"
                          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                        >
                          <span className="flex items-center gap-2 text-sm">
                            <Code2 size={16} className="text-blue-400" />
                            Full Stack Expert
                          </span>
                          <span className="text-xs font-semibold text-blue-300">Strong</span>
                        </motion.div>

                        <motion.div
                          className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 group/item"
                          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                        >
                          <span className="flex items-center gap-2 text-sm">
                            <BrainCircuit size={16} className="text-pink-400" />
                            AI Developer
                          </span>
                          <span className="text-xs font-semibold text-pink-300">Focused</span>
                        </motion.div>
                      </div>

                      {/* Details */}
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                        <motion.div
                          className="p-3 rounded-xl bg-white/5 border border-white/10"
                          whileHover={{ scale: 1.05 }}
                        >
                          <p className="text-xs text-slate-400 uppercase tracking-[0.1em]">Founder</p>
                          <p className="text-sm font-semibold mt-2">Jarosun</p>
                        </motion.div>
                        <motion.div
                          className="p-3 rounded-xl bg-white/5 border border-white/10"
                          whileHover={{ scale: 1.05 }}
                        >
                          <p className="text-xs text-slate-400 uppercase tracking-[0.1em]">School</p>
                          <p className="text-sm font-semibold mt-2">JBIET</p>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">About Me</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Engineer. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Builder. Founder.</span>
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 lg:grid-cols-3"
            >
              <motion.div
                variants={itemVariants}
                className="glass rounded-2xl p-8 lg:col-span-1 group glass-hover"
              >
                <GraduationCap className="w-10 h-10 text-purple-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Education</h3>
                <p className="text-sm text-slate-400">B.Tech Computer Science Engineering at JBIET</p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="glass rounded-2xl p-8 lg:col-span-1 group glass-hover"
              >
                <Building2 className="w-10 h-10 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Founder</h3>
                <p className="text-sm text-slate-400">Leading Jarosun Technologies with product vision and execution</p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="glass rounded-2xl p-8 lg:col-span-1 group glass-hover"
              >
                <Rocket className="w-10 h-10 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Builder</h3>
                <p className="text-sm text-slate-400">Creating AI, Full Stack, and Cloud solutions with impact</p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="glass rounded-2xl p-8 lg:col-span-3 group glass-hover"
              >
                <p className="text-base leading-8 text-slate-300">
                  I'm a Computer Science Engineering student building software that solves real problems and creates meaningful impact. My journey blends engineering rigor with startup ownership, helping me grow as a developer, product thinker, and founder. I'm passionate about AI, full-stack development, and creating products that matter.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">Skills</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Technical Expertise with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Product Thinking</span>
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {skillGroups.map(({ title, icon: Icon, skills }) => (
                <motion.div
                  key={title}
                  variants={itemVariants}
                  className="glass rounded-2xl p-6 group glass-hover glow-effect"
                  whileHover={{ y: -8 }}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 text-purple-300 group-hover:text-purple-200">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200"
                        whileHover={{ scale: 1.1, borderColor: "rgba(168, 85, 247, 0.5)" }}
                        transition={{ delay: i * 0.05 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">Experience</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Building from <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Idea to Execution</span>
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              {experience.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={itemVariants}
                    className="glass rounded-2xl p-6 md:p-8 group glass-hover glow-effect"
                    whileHover={{ y: -4 }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-0">
                      <div className="flex gap-4 flex-1">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 text-purple-300 flex-shrink-0">
                          <Icon size={20} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl font-bold">{item.title}</h3>
                          <p className="text-purple-300 font-semibold mt-1">{item.company}</p>
                          <p className="text-slate-400 text-sm mt-3">{item.description}</p>
                        </div>
                      </div>
                      <span className="inline-block rounded-full bg-purple-500/20 border border-purple-500/30 px-4 py-2 text-xs font-semibold text-purple-200 whitespace-nowrap">
                        {item.duration}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">Featured Projects</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Projects built with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Technical Depth and Impact</span>
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-2"
            >
              {projects.map((project, idx) => {
                const isLive = project.href.startsWith("http");
                const isJarosun = project.title.toLowerCase().includes("jarosun");

                return (
                  <motion.div
                    key={project.title}
                    variants={itemVariants}
                    className="glass rounded-2xl overflow-hidden group glass-hover glow-effect flex flex-col border border-white/15 hover:border-purple-500/40 transition-all duration-300"
                    whileHover={{ y: -8 }}
                  >
                    {/* Project Browser Mockup Header */}
                    <div
                      className={`relative ${
                        isJarosun
                          ? "bg-gradient-to-b from-[#1a0505] via-[#0d0408] to-[#080812] border-b border-red-500/20"
                          : "bg-gradient-to-br from-purple-900/30 via-slate-900/60 to-blue-900/30 border-b border-white/10"
                      } p-5 flex flex-col justify-between min-h-[160px] relative overflow-hidden`}
                    >
                      {/* Ambient background glow */}
                      <div
                        className={`absolute -right-10 -top-10 w-36 h-36 rounded-full blur-2xl pointer-events-none transition duration-700 ${
                          isJarosun ? "bg-red-600/20 group-hover:bg-red-600/35" : "bg-purple-600/20 group-hover:bg-blue-600/30"
                        }`}
                      />

                      {/* Mockup Browser Top Bar */}
                      <div className="flex items-center justify-between z-10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                        </div>
                        {isLive && (
                          <motion.a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/60 hover:bg-black/90 border border-white/10 hover:border-emerald-500/40 text-[11px] text-slate-300 hover:text-emerald-300 font-mono transition cursor-pointer group/pill shadow-sm"
                            whileHover={{ scale: 1.05 }}
                            title={`Redirect to ${project.href}`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            <span>{project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                            <ExternalLink size={10} className="opacity-70 group-hover/pill:opacity-100" />
                          </motion.a>
                        )}
                      </div>

                      {/* Header Main Content */}
                      <div className="z-10 mt-3 text-center">
                        {isLive ? (
                          <motion.a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block group/title hover:opacity-95 transition cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            title={`Redirect to ${project.title} live website`}
                          >
                            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center justify-center gap-2">
                              {isJarosun && <span className="w-3 h-3 bg-red-600 rounded-sm rotate-45 inline-block shadow-[0_0_8px_rgba(220,38,38,0.8)]" />}
                              <span className="group-hover/title:text-transparent group-hover/title:bg-clip-text group-hover/title:bg-gradient-to-r group-hover/title:from-red-400 group-hover/title:to-purple-300 transition">
                                {project.title}
                              </span>
                              <ExternalLink size={14} className="text-slate-400 group-hover/title:text-purple-300 transition" />
                            </h3>
                          </motion.a>
                        ) : (
                          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center justify-center gap-2">
                            <span>{project.title}</span>
                          </h3>
                        )}
                        {project.subtitle && (
                          <p className={`text-xs font-semibold uppercase tracking-wider mt-1 ${isJarosun ? "text-red-400" : "text-purple-300"}`}>
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Quick Interactive Ribbon */}
                      {isLive ? (
                        <div className="z-10 mt-3 flex items-center justify-center gap-2">
                          <motion.a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 px-3.5 py-1 rounded-full border border-white/20 transition cursor-pointer shadow-md"
                            whileHover={{ scale: 1.05 }}
                          >
                            <span>Live Demo</span>
                            <ExternalLink size={12} />
                          </motion.a>
                        </div>
                      ) : (
                        <div className="z-10 mt-3 flex items-center justify-center">
                          <span className="text-[11px] text-slate-400 font-mono bg-black/40 px-2.5 py-0.5 rounded-full border border-white/5">
                            Built with Passion
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Project Content */}
                    <div className="p-6 space-y-5 flex-1 flex flex-col">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <motion.span
                            key={tech}
                            className="rounded-full bg-blue-500/20 border border-blue-500/30 px-3 py-1 text-xs font-medium text-blue-200"
                            whileHover={{ scale: 1.1 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                      <p className="text-sm md:text-base leading-7 text-slate-300 flex-1">{project.description}</p>

                      <div className="space-y-2">
                        {project.results.map((result) => (
                          <div key={result} className="flex items-center gap-2 text-sm text-slate-400">
                            <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                            <span>{result}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/10 relative z-20">
                        {isLive ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white ${
                              isJarosun
                                ? "bg-gradient-to-r from-red-600 via-rose-600 to-purple-600 hover:from-red-500 hover:to-purple-500 shadow-md shadow-red-500/35 border-red-400/40 hover:shadow-[0_0_25px_rgba(239,68,68,0.5)]"
                                : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-md shadow-purple-500/30 border-purple-400/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]"
                            } flex-1 transition-all duration-200 cursor-pointer border min-w-[130px] hover:scale-[1.03] active:scale-[0.97]`}
                            title={`Redirect to ${project.title} live website (${project.href})`}
                          >
                            <span>Visit Live Website</span>
                            <ExternalLink size={16} />
                          </a>
                        ) : (
                          <a
                            href={project.href}
                            className="glass-hover inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border border-white/20 text-slate-300 flex-1 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <span>Visit Website</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
                        <a
                          href={project.githubHref || project.href}
                          target={project.githubHref?.startsWith("http") ? "_blank" : undefined}
                          rel={project.githubHref?.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="glass-hover inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border border-white/20 text-slate-200 hover:border-purple-400/50 transition-all duration-200 cursor-pointer hover:scale-[1.03] active:scale-[0.97]"
                        >
                          GitHub
                          <GitBranch size={15} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">Achievements</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Recognition for <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Ambition and Execution</span>
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
            >
              {achievements.map(({ title, subtitle, icon: Icon }) => (
                <motion.div
                  key={title}
                  variants={itemVariants}
                  className="glass rounded-2xl p-6 group glass-hover glow-effect"
                  whileHover={{ y: -8 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 text-purple-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{subtitle}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">Certifications</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Learning with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Practical Lens</span>
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
            >
              {certifications.map((item) => (
                <motion.div
                  key={item}
                  variants={itemVariants}
                  className="glass rounded-2xl p-6 group glass-hover glow-effect"
                  whileHover={{ y: -8 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 text-blue-300">
                    <BookOpen size={22} />
                  </div>
                  <p className="mt-5 text-base font-semibold">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>



        {/* Resume Section */}
        <section id="resume" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 md:p-12 text-center group glass-hover glow-effect"
            >
              <FileText className="w-14 h-14 mx-auto text-purple-400 mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Resume</span>
              </h2>
              <p className="text-slate-300 text-lg leading-8 mb-8 max-w-2xl mx-auto">
                ATS-friendly resume designed to help hiring teams quickly evaluate fit and technical depth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  type="button"
                  onClick={() => setIsResumeModalOpen(true)}
                  className="glass-hover inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white border border-purple-500/50 bg-gradient-to-r from-purple-600/20 to-blue-600/20 magnetic-button cursor-pointer"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(168, 85, 247, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Eye size={18} />
                  View Resume
                </motion.button>
                <motion.a
                  href="/Bitla_sunny.pdf"
                  download="Sunnie_Bitla_Resume.pdf"
                  className="glass-hover inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white border border-white/20 magnetic-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download size={18} />
                  Download PDF
                </motion.a>
                <motion.a
                  href="/Bitla_sunny.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="glass-hover inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-slate-300 border border-white/10 hover:text-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink size={18} />
                  Open in New Tab
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">Contact</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                Let&apos;s Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Something Meaningful</span>
              </h2>
            </motion.div>

            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <p className="text-slate-300 leading-8">
                  Whether you're hiring, collaborating, or exploring startup opportunities, I'd love to connect. Let's create something amazing together.
                </p>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "sunniebitla@gmail.com",
                      href: "mailto:sunniebitla@gmail.com",
                    },
                    {
                      icon: Link2,
                      label: "LinkedIn",
                      value: "linkedin.com/in/sunniebitla",
                      href: "https://www.linkedin.com/in/sunniebitla",
                    },
                    {
                      icon: GitBranch,
                      label: "GitHub",
                      value: "github.com/sunnybitla",
                      href: "https://github.com/sunnybitla",
                    },
                    {
                      icon: MapPin,
                      label: "Location",
                      value: "India",
                      href: "#",
                    },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target={item.label !== "Location" ? "_blank" : undefined}
                        rel={item.label !== "Location" ? "noreferrer" : undefined}
                        variants={itemVariants}
                        className="glass rounded-xl p-4 group glass-hover flex items-center gap-3"
                        whileHover={{ x: 8 }}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/30 to-blue-500/30 text-purple-300">
                          <Icon size={18} />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs uppercase tracking-[0.1em] text-slate-400">
                            {item.label}
                          </p>
                          <p className="text-sm font-semibold mt-1">{item.value}</p>
                        </div>
                        {item.label !== "Location" && (
                          <ArrowRight size={16} className="text-purple-400 opacity-0 group-hover:opacity-100 transition" />
                        )}
                      </motion.a>
                    );
                  })}
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                {formStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-5"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white">Message Delivered!</h3>
                      <p className="text-sm text-slate-300 max-w-md mx-auto leading-6">
                        {formSuccessMessage || (
                          <>
                            Thank you for reaching out. Your message has been sent directly to{" "}
                            <span className="text-purple-300 font-semibold">sunniebitla@gmail.com</span>. I&apos;ll get back to you promptly!
                          </>
                        )}
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      onClick={() => setFormStatus("idle")}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-md shadow-purple-500/30 transition cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Send Another Message</span>
                      <RefreshCw size={14} />
                    </motion.button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    {formStatus === "error" && formError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-sm flex items-start gap-3"
                      >
                        <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 space-y-1">
                          <p>{formError}</p>
                          <a
                            href={`mailto:sunniebitla@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(formData.name || "Visitor")}&body=${encodeURIComponent(formData.message || "")}`}
                            className="inline-flex items-center gap-1 text-xs text-red-300 hover:text-white underline underline-offset-2"
                          >
                            <span>Click here to send directly via your email app</span>
                            <ExternalLink size={11} />
                          </a>
                        </div>
                      </motion.div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <motion.label className="block" whileFocus={{ scale: 1.02 }}>
                        <span className="mb-2 block text-sm font-medium text-slate-200">
                          Name <span className="text-red-400">*</span>
                        </span>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          disabled={formStatus === "submitting"}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-purple-500/50 focus:bg-white/10 transition disabled:opacity-50"
                        />
                      </motion.label>
                      <motion.label className="block" whileFocus={{ scale: 1.02 }}>
                        <span className="mb-2 block text-sm font-medium text-slate-200">
                          Email <span className="text-red-400">*</span>
                        </span>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          disabled={formStatus === "submitting"}
                          placeholder="Your email"
                          className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-purple-500/50 focus:bg-white/10 transition disabled:opacity-50"
                        />
                      </motion.label>
                    </div>

                    <motion.label className="block" whileFocus={{ scale: 1.02 }}>
                      <span className="mb-2 block text-sm font-medium text-slate-200">Company</span>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                        disabled={formStatus === "submitting"}
                        placeholder="Company or project name (optional)"
                        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-purple-500/50 focus:bg-white/10 transition disabled:opacity-50"
                      />
                    </motion.label>

                    <motion.label className="block" whileFocus={{ scale: 1.02 }}>
                      <span className="mb-2 block text-sm font-medium text-slate-200">
                        Message <span className="text-red-400">*</span>
                      </span>
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                        disabled={formStatus === "submitting"}
                        placeholder="Tell me about your opportunity, idea, or questions..."
                        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-purple-500/50 focus:bg-white/10 transition resize-none disabled:opacity-50"
                      />
                    </motion.label>

                    <motion.button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="glass-hover w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold text-white border border-purple-500/50 bg-gradient-to-r from-purple-600/20 to-blue-600/20 magnetic-button cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      whileHover={formStatus === "submitting" ? {} : { scale: 1.02, boxShadow: "0 0 25px rgba(168, 85, 247, 0.4)" }}
                      whileTap={formStatus === "submitting" ? {} : { scale: 0.98 }}
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <Loader2 size={18} className="animate-spin text-purple-300" />
                          <span>Sending Message to Inbox...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative px-6 py-10 border-t border-white/10 lg:px-8">
          <div className="mx-auto max-w-7xl text-center text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} Sunnie Bitla. All rights reserved.</p>
          </div>
        </footer>

        {/* Resume Modal */}
        <AnimatePresence>
          {isResumeModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md"
              onClick={() => setIsResumeModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 26, stiffness: 320 }}
                className="relative flex flex-col w-full max-w-5xl h-[88vh] rounded-3xl glass border border-white/20 bg-[#0d1230]/95 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Sunnie Bitla — Resume</h3>
                      <p className="text-xs text-purple-300">Software Engineer • Founder</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <motion.a
                      href="/Bitla_sunny.pdf"
                      download="Sunnie_Bitla_Resume.pdf"
                      className="glass-hover inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white border border-purple-500/40 bg-purple-600/20"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Download PDF"
                    >
                      <Download size={14} />
                      <span className="hidden sm:inline">Download</span>
                    </motion.a>
                    <motion.a
                      href="/Bitla_sunny.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="glass-hover inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-300 border border-white/15"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Open in new tab"
                    >
                      <ExternalLink size={14} />
                      <span className="hidden sm:inline">Full Tab</span>
                    </motion.a>
                    <motion.button
                      type="button"
                      onClick={() => setIsResumeModalOpen(false)}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label="Close Resume Modal"
                    >
                      <X size={18} />
                    </motion.button>
                  </div>
                </div>

                {/* Modal Body - PDF Viewer */}
                <div className="flex-1 w-full h-full bg-[#0a0d24] relative overflow-hidden flex flex-col">
                  <iframe
                    src="/Bitla_sunny.pdf#toolbar=1&navpanes=0&scrollbar=1"
                    title="Sunnie Bitla Resume Preview"
                    className="w-full flex-1 border-none"
                  />
                  <div className="p-2.5 bg-black/40 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 px-6">
                    <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300 font-mono">ESC</kbd> to close</span>
                    <a
                      href="/Bitla_sunny.pdf"
                      download="Sunnie_Bitla_Resume.pdf"
                      className="text-purple-300 hover:text-purple-200 underline underline-offset-4"
                    >
                      Download copy
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
          {/* Live Website Preview Modal */}
          {previewProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-xl"
              onClick={() => setPreviewProject(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 26, stiffness: 320 }}
                className="relative flex flex-col w-full max-w-6xl h-[92vh] rounded-3xl glass border border-white/20 bg-[#080b1e]/98 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Browser Bar */}
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10 bg-white/5 gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => setPreviewProject(null)}
                        className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80 transition cursor-pointer"
                        title="Close preview"
                      />
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                    </div>

                    <motion.button
                      type="button"
                      onClick={() => {
                        setIframeLoading(true);
                        setIframeKey((k) => k + 1);
                      }}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition cursor-pointer flex-shrink-0"
                      title="Reload website"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                    >
                      <RefreshCw size={13} className={iframeLoading ? "animate-spin text-purple-400" : ""} />
                    </motion.button>

                    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-black/50 border border-white/10 text-xs text-slate-300 font-mono truncate max-w-[260px] sm:max-w-md">
                      <Lock size={12} className="text-emerald-400 flex-shrink-0" />
                      <span className="truncate">{previewProject.href}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <motion.a
                      href={previewProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl px-3 sm:px-4 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 shadow-md shadow-red-500/30 transition cursor-pointer border border-red-400/30"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Open in new window"
                    >
                      <span>Open in New Tab</span>
                      <ExternalLink size={13} />
                    </motion.a>
                    <motion.button
                      type="button"
                      onClick={() => setPreviewProject(null)}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label="Close Preview"
                    >
                      <X size={16} />
                    </motion.button>
                  </div>
                </div>

                {/* Modal Iframe Content Area */}
                <div className="flex-1 w-full h-full bg-[#050714] relative overflow-hidden flex flex-col">
                  {/* Loading overlay spinner */}
                  {iframeLoading && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080b1e]/90 backdrop-blur-sm gap-4">
                      <div className="relative flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full border-2 border-red-500/20 border-t-red-500 animate-spin" />
                        <div className="absolute w-8 h-8 rounded-full bg-red-600/30 blur-sm" />
                      </div>
                      <div className="text-center space-y-1">
                        <p className="text-sm font-semibold text-white">Loading {previewProject.title}...</p>
                        <p className="text-xs text-slate-400 font-mono">{previewProject.href}</p>
                      </div>
                    </div>
                  )}

                  <iframe
                    key={iframeKey}
                    src={previewProject.href}
                    title={`${previewProject.title} Live Preview`}
                    className="w-full flex-1 border-0"
                    onLoad={() => setIframeLoading(false)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-presentation"
                  />

                  {/* Modal Footer */}
                  <div className="py-2.5 px-4 sm:px-6 bg-black/75 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-slate-300 font-medium">Live Website Preview:</span>
                      <span className="text-slate-400 hidden sm:inline">{previewProject.title}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <a
                        href={previewProject.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-300 hover:text-white underline underline-offset-4 hidden sm:inline"
                      >
                        Visit live url directly
                      </a>
                      <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300 font-mono">ESC</kbd> to exit</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
