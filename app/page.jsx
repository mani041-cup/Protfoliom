"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei"
import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, Code2, GraduationCap, Award, Sparkles, ExternalLink, Download, BookOpen } from "lucide-react"

function Avatar() {
  const { scene } = useGLTF("/genkub_greeting_robot.glb")
  return <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.35}><primitive object={scene} scale={1.35} position={[0, -1.25, 0]} rotation={[0, -Math.PI / 2, 0]} /></Float>
}

function AvatarFallback() {
  return <Float speed={1.4}><mesh><icosahedronGeometry args={[1.15, 2]} /><meshStandardMaterial color="#78e7ff" wireframe /></mesh></Float>
}

const skills = ["C++", "Python", "Java", "Object-Oriented Programming", "Problem Solving", "AI & Machine Learning"]
const certificates = ["IBM — Python 101 for Data Science", "NPTEL — C Programming"]

export default function Home() {
  return (
    <main className="site-shell">
      <nav className="nav-wrap">
        <a className="brand" href="#home"><span className="brand-mark">M</span><span>MANIKANDAN<span className="brand-dot">.</span></span></a>
        <div className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a></div>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      </nav>

      <section id="home" className="hero section-container">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="eyebrow"><span className="status-dot"/> AVAILABLE TO LEARN & BUILD</motion.div>
          <motion.p className="hero-kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.15}}>HELLO, I'M</motion.p>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.7}}>M. Manikandan<br/><span>Saminathan.</span></motion.h1>
          <motion.p className="hero-sub" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.35}}>AI & ML Student <i>·</i> Developer <i>·</i> Curious Builder</motion.p>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}>I’m a second-year CSE (AI & ML) student at Ramco Institute of Technology, building my foundations in programming, problem-solving and practical software development.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button-ghost" href="/Manikandan_Saminathan_Resume.pdf" download><Download size={16}/> Download resume</a></motion.div>
          <div className="hero-social"><a href="https://github.com/dashboard" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/m-manikandan-saminathan-36338642b" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div>
        </div>
        <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-label label-top">3D AVATAR <span>✳</span></div><div className="avatar-canvas"><Canvas camera={{position:[0,0,5],fov:42}}><ambientLight intensity={1.5}/><directionalLight position={[3,4,5]} intensity={2.5}/><pointLight position={[-3,1,2]} color="#42d9ff" intensity={12}/><Suspense fallback={<AvatarFallback/>}><Avatar/></Suspense><Environment preset="city"/><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={Math.PI/2.5} maxPolarAngle={Math.PI/1.8}/></Canvas></div><div className="floating-chip chip-code"><Code2 size={16}/> C++ / Python</div><div className="floating-chip chip-ai"><Sparkles size={16}/> AI & ML</div><div className="visual-caption">Curiosity drives the code.</div></div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section id="about" className="content-section section-container"><div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Building a strong<br/><em>foundation.</em></h2></div><div className="about-grid"><p className="about-lead">I’m passionate about learning how technology works and turning ideas into useful applications.</p><div className="about-detail"><p>Currently pursuing B.E. Computer Science and Engineering (AI & ML), I’m strengthening my C++ programming and object-oriented programming skills while exploring Python, Java and the wider world of AI.</p><div className="quick-facts"><div><span>02</span><small>YEAR OF STUDY</small></div><div><span>CSE</span><small>AI & ML</small></div><div><span>RIT</span><small>RAMCO INSTITUTE</small></div></div></div></div></section>

      <section id="skills" className="content-section section-container"><div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Skills & <em>interests.</em></h2></div><div className="skills-layout"><div className="skills-intro"><div className="big-icon"><Code2 size={28}/></div><h3>Learning by doing.</h3><p>My current toolkit is growing through coursework, practice and small projects.</p></div><div className="skill-cloud">{skills.map((skill,i)=><motion.div key={skill} className="skill-pill" initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><span>0{i+1}</span>{skill}</motion.div>)}</div></div></section>

      <section id="projects" className="content-section section-container"><div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><h2>Projects in <em>progress.</em></h2></div><article className="project-card"><div className="project-art"><div className="book-stack"><BookOpen size={68} strokeWidth={1}/><span>LIBRARY<br/>SYSTEM</span></div><div className="project-art-no">PROJECT / 001</div></div><div className="project-info"><div className="project-topline"><span>ACADEMIC PROJECT IDEA</span><span className="project-status">PLANNED</span></div><h3>Library Management<br/>System <em>(C++)</em></h3><p>A beginner-friendly application concept for managing library books and basic issue/return records. Planned features include adding and viewing books, searching by title or ID, issuing books and recording returns.</p><div className="tech-tags"><span>C++</span><span>OOP</span><span>STL / vector</span><span>File handling (optional)</span></div><p className="project-note">This is a suggested project from my resume. I’ll mark it as completed after I build and test it.</p></div></article></section>

      <section id="education" className="content-section section-container"><div className="section-heading"><span className="section-index">04 / JOURNEY</span><h2>Education & <em>certificates.</em></h2></div><div className="journey-grid"><div className="journey-card"><div className="journey-icon"><GraduationCap size={22}/></div><span className="mini-label">EDUCATION</span><h3>B.E. Computer Science and Engineering</h3><p className="accent-text">Artificial Intelligence & Machine Learning</p><p>Ramco Institute of Technology</p><span className="year-pill">2nd Year</span></div><div className="journey-card cert-card"><div className="journey-icon"><Award size={22}/></div><span className="mini-label">CERTIFICATIONS</span>{certificates.map((c,i)=><div className="cert-row" key={c}><span className="cert-number">0{i+1}</span><p>{c}</p><Sparkles size={16}/></div>)}</div></div></section>

      <section id="contact" className="contact-section section-container"><div className="contact-panel"><div><span className="section-index">05 / CONTACT</span><h2>Let’s create<br/><em>something good.</em></h2><p>Have an opportunity, idea or advice to share? I’d be happy to connect.</p></div><div className="contact-links"><a href="mailto:manikandansaminathan445@gamil.com"><Mail size={18}/><span>manikandansaminathan445@gamil.com</span><ArrowUpRight size={16}/></a><a href="tel:+919150625456"><Phone size={18}/><span>+91 91506 25456</span><ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/m-manikandan-saminathan-36338642b" target="_blank" rel="noreferrer"><Linkedin size={18}/><span>Connect on LinkedIn</span><ExternalLink size={16}/></a><a href="https://github.com/dashboard" target="_blank" rel="noreferrer"><Github size={18}/><span>GitHub dashboard</span><ExternalLink size={16}/></a></div></div></section>
      <footer className="footer section-container"><a className="brand" href="#home"><span className="brand-mark">M</span><span>MANIKANDAN<span className="brand-dot">.</span></span></a><span>Designed with curiosity · © {new Date().getFullYear()} M. Manikandan Saminathan</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  )
}
