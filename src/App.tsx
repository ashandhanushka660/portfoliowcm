import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Palette, 
  Cpu, 
  MessageSquare,
  Send,
  X,
  Sparkles,
  Terminal,
  Layers,
  Monitor,
  Camera
} from 'lucide-react';
import { Groq } from "groq-sdk";

// --- Types ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
  category: 'featured' | 'multimedia';
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Socio-cultural Meanings of Color",
    description: "An interactive exploration of how different cultures perceive and utilize color in art and daily life.",
    tags: ["Research", "Design", "Interactive"],
    link: "#",
    image: "https://lh3.googleusercontent.com/d/1z4QtOUsu6ofv3VeNM5INl8AxNZ1FmPtP",
    category: 'multimedia'
  },
  {
    title: "Foundational Art & Design",
    description: "A collection of core design principles applied to modern digital interfaces and traditional media.",
    tags: ["Art", "Principles", "Visual"],
    link: "#",
    image: "https://lh3.googleusercontent.com/d/1LyyPcD317CaadtsZqYYr8TMsNJTSd3OP",
    category: 'multimedia'
  },
  {
    title: "3D Interior Simulation",
    description: "High-fidelity 3D architectural visualization using modern rendering techniques for interior spaces.",
    tags: ["3D", "Simulation", "Architecture"],
    link: "#",
    image: "https://lh3.googleusercontent.com/d/19eomZGMdfZJ9LRCAaXuOwkwlffaLRRWo",
    category: 'multimedia'
  },
  {
    title: "Night City Environment",
    description: "A procedurally generated cyberpunk city environment with dynamic lighting and atmospheric effects.",
    tags: ["Environment", "Cyberpunk", "Procedural"],
    link: "#",
    image: "https://lh3.googleusercontent.com/d/1VhT037rtuNHdXVNvAoFU_Y0KYGeKBC61",
    category: 'multimedia'
  }
];

const FEATURED_PROJECTS: Project[] = [
  {
    title: "AI Chatbot with Groq AI",
    description: "An intelligent chatbot implementation leveraging Groq AI for lightning-fast inference and natural language processing.",
    tags: ["Groq AI", "LLM", "React", "AI Integration"],
    link: "#",
    image: "https://lh3.googleusercontent.com/d/1ITmCcOTzYZ-dlPnXC423TovEGjh2wy3g",
    category: 'featured'
  },
  {
    title: "React & Expo Mobile Ecosystem",
    description: "Developing consistent mobile applications for web platforms using React Native and Expo, integrated with Google AI Studio.",
    tags: ["React Native", "Expo", "Mobile", "AI Studio"],
    link: "#",
    image: "https://lh3.googleusercontent.com/d/1C6AkNTkFVyCpIOByT3_x5IHnvv895BgN",
    category: 'featured'
  },
  {
    title: "Crypto Currency Website Design",
    description: "A high-performance, responsive web application design for the digital cryptocurrency domain, focusing on modern UI/UX and real-time data visualization.",
    tags: ["React", "Tailwind", "Crypto", "Responsive", "UI/UX"],
    link: "https://wallet-iota-opal.vercel.app/",
    image: "https://lh3.googleusercontent.com/d/1SMUxyb-FiShELfwvYz-qo0s3UQjlPoRC",
    category: 'featured'
  },
  {
    title: "Domain-Specific Software Suite",
    description: "Targeted software for library management, real-time sports scoreboards, and secure voting systems.",
    tags: ["Java Swing", "C#", ".NET", "SQL", "UI/UX Design"],
    link: "https://github.com/ashandhanushka660/Library-Management-System-Java",
    image: "https://picsum.photos/seed/software/800/600",
    category: 'featured'
  },
  {
    title: "Full-Stack Development Ecosystems",
    description: "Scalable web architectures focusing on health-tech and content management using the MERN stack.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    link: "https://github.com/ashandhanushka660/MERN-Workout-Tracker",
    image: "https://lh3.googleusercontent.com/d/1Th2eQkhX5hoBC7Zk3vuOowWZawh5_v56",
    category: 'featured'
  },
  {
    title: "Mobile & System Utility Tools",
    description: "Native Android development and performance-oriented system programming using C++ and Java.",
    tags: ["Android SDK", "Java", "C++", "Firebase", "OOP"],
    link: "https://github.com/ashandhanushka660/Android-App-Collection",
    image: "https://picsum.photos/seed/mobile/800/600",
    category: 'featured'
  },
  {
    title: "Camera Simulation Education Tools",
    description: "Educational simulation to study camera anatomy and real-time rendering logic using Three.js.",
    tags: ["React", "Three.js", "Simulation", "JavaScript", "OOP"],
    link: "https://github.com/ashandhanushka660/camera-simulation-for-education-Tools",
    image: "https://lh3.googleusercontent.com/d/10ZGq0r8MWyqpRwO0MDOKK0xscSmZFD4T",
    category: 'featured'
  },
  {
    title: "SOAP Protocol Architecture",
    description: "Implementation of enterprise webservices using SOAP protocol, XML processing, and PHP.",
    tags: ["PHP", "SOAP", "XML", "API Design"],
    link: "https://github.com/ashandhanushka660/SOAP-webservices-development-for-beginners",
    image: "https://picsum.photos/seed/soap/800/600",
    category: 'featured'
  }
];

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">A</div>
          <span className="font-mono font-medium tracking-tighter text-lg">ASHAN.DEV</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#multimedia" className="hover:text-white transition-colors">Multimedia</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, icon: Icon }: { title: string, subtitle?: string, icon?: any }) => (
  <div className="mb-12">
    <div className="flex items-center gap-2 text-blue-500 mb-2">
      {Icon && <Icon size={18} />}
      <span className="text-xs font-mono font-bold uppercase tracking-widest">{subtitle || "Section"}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
  </div>
);

interface ProjectCardProps {
  project: Project;
  key?: any;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="glass-card rounded-2xl overflow-hidden group"
    >
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono uppercase text-zinc-400">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6">{project.description}</p>
        <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium text-white hover:gap-3 transition-all">
          View Project <ChevronRight size={16} />
        </a>
      </div>
    </motion.div>
  );
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: "Hi! I'm Ashan's AI assistant. Ask me anything about his work or experience!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const groq = new Groq({ 
        apiKey: process.env.GROQ_API_KEY,
        dangerouslyAllowBrowser: true 
      });
      
      const response = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "You are Ashan's helpful, professional, and slightly creative portfolio assistant. Ashan is a multimedia designer and developer. His projects include: Socio-cultural Meanings of Color, Foundational Art & Design, 3D Interior Simulation, and Night City Environment. He specializes in React, Tailwind, and 3D visualization. Keep answers concise."
          },
          {
            role: "user",
            content: userMsg
          }
        ],
        model: "llama-3.3-70b-versatile",
      });

      const aiResponse = response.choices[0]?.message?.content || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having some trouble connecting right now. Please try again later!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/20 hover:scale-110 active:scale-95 transition-all z-50"
      >
        <MessageSquare className="text-white" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-8 w-[350px] h-[500px] glass-card rounded-3xl flex flex-col z-50 overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Ashan's AI</h4>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white/10 text-zinc-100 rounded-tl-none border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none border border-white/5">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/10 bg-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about Ashan..."
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-500 hover:text-blue-400 transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-blue-500/30">
      <div className="noise-overlay" />
      <Navbar />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold mb-8">
                <Terminal size={14} />
                <span>AVAILABLE FOR NEW PROJECTS</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
                CREATING <span className="text-zinc-500">DIGITAL</span> <br />
                EXPERIENCES <span className="text-blue-600">.</span>
              </h1>
              <p className="max-w-2xl text-zinc-400 text-lg md:text-xl leading-relaxed mb-12">
                I'm Ashan, a multimedia designer and developer focused on building 
                immersive digital environments and intelligent web applications.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="px-8 py-4 bg-white text-zinc-950 rounded-full font-bold hover:bg-zinc-200 transition-colors">
                  View Projects
                </a>
                <a href="#contact" className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-colors">
                  Get in Touch
                </a>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/5 pt-12">
              {[
                { label: "EXPERIENCE", value: "5+ YEARS" },
                { label: "PROJECTS", value: "40+" },
                { label: "CLIENTS", value: "15+" },
                { label: "AWARDS", value: "4" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-[10px] font-mono font-bold text-zinc-500 mb-1 uppercase tracking-widest">{stat.label}</div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="py-24 px-6 bg-zinc-900/30">
          <div className="max-w-7xl mx-auto">
            <SectionHeading 
              title="Featured Work" 
              subtitle="Portfolio" 
              icon={Layers} 
            />
            <div className="grid md:grid-cols-2 gap-8">
              {FEATURED_PROJECTS.map((project, i) => (
                <ProjectCard key={i} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Multimedia Section */}
        <section id="multimedia" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionHeading 
              title="Multimedia & Arts" 
              subtitle="Creative" 
              icon={Palette} 
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROJECTS.map((project, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card rounded-xl overflow-hidden group cursor-pointer"
                >
                  <div className="aspect-square relative">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-zinc-950/40 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h4 className="text-sm font-bold leading-tight">{project.title}</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Ecosystem Section */}
        <section id="skills" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionHeading 
              title="Skills & Ecosystem" 
              subtitle="Expertise" 
              icon={Cpu} 
            />
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Frameworks */}
              <div className="glass-card p-8 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-500">
                    <Code2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Frameworks</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Vite.js", img: "https://picsum.photos/seed/vite/100/100" },
                    { name: "Node.js", img: "https://picsum.photos/seed/node/100/100" },
                    { name: "React.js", img: "https://picsum.photos/seed/react/100/100" },
                    { name: "Three.js", img: "https://picsum.photos/seed/three/100/100" },
                    { name: "Tailwind", img: "https://picsum.photos/seed/tailwind/100/100" }
                  ].map((item) => (
                    <div key={item.name} className="flex flex-col items-center p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
                      <img src={item.img} alt={item.name} className="w-10 h-10 rounded-lg mb-2 grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-tighter text-zinc-500 group-hover:text-white">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Platforms */}
              <div className="glass-card p-8 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-500">
                    <Monitor size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Platforms</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Figma", img: "https://picsum.photos/seed/figma/100/100" },
                    { name: "Relume", img: "https://picsum.photos/seed/relume/100/100" },
                    { name: "Uizard", img: "https://picsum.photos/seed/uizard/100/100" },
                    { name: "WordPress", img: "https://picsum.photos/seed/wordpress/100/100" },
                    { name: "Glassmorphism", img: "https://picsum.photos/seed/glass/100/100" }
                  ].map((item) => (
                    <div key={item.name} className="flex flex-col items-center p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
                      <img src={item.img} alt={item.name} className="w-10 h-10 rounded-lg mb-2 grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-tighter text-zinc-500 group-hover:text-white">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Software */}
              <div className="glass-card p-8 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-orange-600/20 rounded-xl flex items-center justify-center text-orange-500">
                    <Palette size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Software</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "3ds Max", img: "https://picsum.photos/seed/3dsmax/100/100" },
                    { name: "Maya", img: "https://picsum.photos/seed/maya/100/100" },
                    { name: "CorelDraw", img: "https://picsum.photos/seed/corel/100/100" },
                    { name: "Photoshop", img: "https://picsum.photos/seed/photoshop/100/100" }
                  ].map((item) => (
                    <div key={item.name} className="flex flex-col items-center p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
                      <img src={item.img} alt={item.name} className="w-10 h-10 rounded-lg mb-2 grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-tighter text-zinc-500 group-hover:text-white">{item.name}</span>
                    </div>
                  ))}
                  <div className="col-span-2 flex items-center justify-center p-2 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                    & Many More
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-zinc-900/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeading 
                  title="About Me" 
                  subtitle="Story" 
                  icon={Cpu} 
                />
                <div className="space-y-6 text-zinc-400 leading-relaxed">
                  <p>
                    I am a multidisciplinary creator with a passion for blending technology and art. 
                    With a background in multimedia design, I've spent the last few years exploring 
                    how digital spaces can be more immersive and meaningful.
                  </p>
                  <p>
                    My work ranges from 3D architectural simulations to AI-powered web applications. 
                    I believe that the future of the web lies in the intersection of high-fidelity 
                    visuals and intelligent interactivity.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <Monitor className="text-blue-500 mb-2" size={20} />
                      <h5 className="text-white font-bold text-sm mb-1">Frontend</h5>
                      <p className="text-xs">React, Next.js, Tailwind</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <Camera className="text-blue-500 mb-2" size={20} />
                      <h5 className="text-white font-bold text-sm mb-1">Design</h5>
                      <p className="text-xs">3D Modeling, UI/UX</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://lh3.googleusercontent.com/d/16On0Ta69IcTdgv2r3PPe8buAH48fo2z4" 
                    alt="Ashan" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110 cursor-crosshair"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-2xl flex items-center justify-center p-6 text-center leading-tight font-bold text-sm">
                  BASED IN COLOMBO, SL
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading 
              title="Let's Work Together" 
              subtitle="Contact" 
              icon={Mail} 
            />
            <p className="text-zinc-400 text-lg mb-12">
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>
            <a 
              href="mailto:wcm24b126@uovt.ac.lk" 
              className="text-3xl md:text-5xl font-bold hover:text-blue-500 transition-colors break-all underline underline-offset-8 decoration-white/10 hover:decoration-blue-500"
            >
              wcm24b126@uovt.ac.lk
            </a>
            
            <div className="flex justify-center gap-8 mt-16">
              <a href="#" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">
                <Github size={16} /> Github
              </a>
              <a href="#" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a href="#" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">
                <Mail size={16} /> Email
              </a>
            </div>
          </div>
        </section>
        {/* Cinematic Video Showcase */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[2000ms]"
              >
                <source 
                  src="https://res.cloudinary.com/dhuf9berm/video/upload/v1776086117/Untitled_video-13_04_2026_17_55_sxqttw.mp4" 
                  type="video/mp4" 
                />
                Your browser does not support the video tag.
              </video>
              <div className="absolute bottom-8 left-8 z-20">
                <div className="flex items-center gap-3 text-white/50 text-xs font-mono tracking-widest uppercase">
                  <div className="w-8 h-[1px] bg-white/30" />
                  <span>Cinematic Showcase</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-12 px-6 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-zinc-500 text-xs font-mono">
            © {new Date().getFullYear()} ASHAN.DEV — BUILT WITH REACT & GEMINI
          </div>
          <div className="flex gap-6 text-zinc-500 text-xs font-mono">
            <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
}
