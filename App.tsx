
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { supabase, mockData } from './lib/supabase';
import { Project, Skill, Certificate, ContactMessage } from './types';

// UI Components
const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`glass glass-card rounded-2xl p-6 ${className}`}>
    {children}
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`glass px-8 py-3 rounded-full flex items-center justify-between border border-white/10 ${isScrolled ? 'shadow-lg' : ''}`}>
          <Link to="/" className="text-xl font-bold tracking-tighter text-white hover:text-blue-400 transition-colors">
            S.S.A<span className="text-blue-500">.</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#data" className="hover:text-white transition-colors">Data Analysis</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <Link to="/admin" className="glass px-4 py-1.5 rounded-full text-blue-400 hover:bg-white/5 transition-all">Admin</Link>
          </div>
          <button className="md:hidden text-white"><i className="fas fa-bars"></i></button>
        </div>
      </div>
    </nav>
  );
};

// --- PORTFOLIO SECTIONS ---

const Hero = () => (
  <section className="relative pt-32 pb-20 overflow-hidden">
    <div className="absolute top-20 right-[10%] w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
    <div className="absolute bottom-10 left-[5%] w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none"></div>
    
    <div className="container mx-auto px-6 text-center">
      <div className="inline-flex items-center px-4 py-2 glass rounded-full text-xs font-semibold tracking-widest text-blue-400 uppercase mb-8 border border-blue-500/20">
        <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
        Available for New Opportunities
      </div>
      <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight max-w-4xl mx-auto">
        Building the future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Web & Education</span>.
      </h1>
      <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
        I am {mockData.profile.name}, a multi-disciplinary developer and EdTech system designer creating high-impact digital solutions.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
        <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-white transition-all shadow-lg shadow-blue-900/20 active:scale-95">
          View Projects
        </a>
        <a href="#contact" className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/5 rounded-xl font-bold text-white transition-all active:scale-95">
          Contact Me
        </a>
      </div>

      <div className="mt-20 flex justify-center space-x-8 opacity-40">
        <i className="fab fa-react text-4xl animate-float" style={{ animationDelay: '0s' }}></i>
        <i className="fab fa-node-js text-4xl animate-float" style={{ animationDelay: '0.5s' }}></i>
        <i className="fas fa-database text-4xl animate-float" style={{ animationDelay: '1s' }}></i>
        <i className="fas fa-microchip text-4xl animate-float" style={{ animationDelay: '1.5s' }}></i>
      </div>
    </div>
  </section>
);

const SkillsBento = () => (
  <section id="skills" className="py-20 container mx-auto px-6">
    <div className="mb-12">
      <h2 className="text-3xl font-bold mb-2">Technical Arsenal</h2>
      <p className="text-slate-400">Deep expertise across the full development lifecycle.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {mockData.skills.map((skill, idx) => (
        <GlassCard key={idx} className={`${idx === 0 ? 'md:col-span-2' : ''} group`}>
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
              <i className={`${skill.icon} text-2xl`}></i>
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{skill.category}</span>
          </div>
          <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full transition-all duration-1000" style={{ width: `${skill.proficiency}%` }}></div>
          </div>
          <div className="mt-2 text-right text-xs text-slate-400 font-medium">{skill.proficiency}% Proficiency</div>
        </GlassCard>
      ))}
    </div>
  </section>
);

const ProjectsBento = () => (
  <section id="projects" className="py-20 bg-slate-900/30">
    <div className="container mx-auto px-6">
      <div className="mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold mb-2">Featured Works</h2>
          <p className="text-slate-400">Crafting solutions for real-world problems.</p>
        </div>
        <button className="text-blue-400 font-semibold hover:underline">View All Projects <i className="fas fa-arrow-right ml-1"></i></button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockData.projects.map((project, idx) => (
          <GlassCard key={idx} className="flex flex-col h-full !p-0 overflow-hidden border-white/5">
            <div className="relative group overflow-hidden h-56">
              <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
              <div className="absolute bottom-4 left-4 flex space-x-2">
                {project.tech_stack.map((tag, tIdx) => (
                  <span key={tIdx} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-wider">{tag}</span>
                ))}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-md font-bold uppercase">{project.category}</span>
              </div>
              <p className="text-slate-400 text-sm mb-6 flex-grow">{project.description}</p>
              <div className="flex space-x-4 pt-4 border-t border-white/5">
                <a href="#" className="flex-1 text-center py-2 glass rounded-lg text-xs font-bold hover:bg-white/5 transition-all"><i className="fab fa-github mr-2"></i>Code</a>
                <a href="#" className="flex-1 text-center py-2 bg-blue-600 rounded-lg text-xs font-bold hover:bg-blue-500 transition-all">Live Demo</a>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const DataAnalysisSection = () => {
  const data = [
    { name: 'Mon', active: 4000, new: 2400 },
    { name: 'Tue', active: 3000, new: 1398 },
    { name: 'Wed', active: 2000, new: 9800 },
    { name: 'Thu', active: 2780, new: 3908 },
    { name: 'Fri', active: 1890, new: 4800 },
    { name: 'Sat', active: 2390, new: 3800 },
    { name: 'Sun', active: 3490, new: 4300 },
  ];

  return (
    <section id="data" className="py-20 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Data-Driven Insights</h2>
          <p className="text-slate-400 mb-6 leading-relaxed">
            As a Data Analyst, I transform raw data into actionable intelligence. My expertise includes building real-time dashboards and identifying key performance indicators for business growth.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="p-4 border-emerald-500/20">
              <div className="text-emerald-400 font-bold text-2xl mb-1">98.5%</div>
              <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Accuracy Rate</div>
            </GlassCard>
            <GlassCard className="p-4 border-blue-500/20">
              <div className="text-blue-400 font-bold text-2xl mb-1">240+</div>
              <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Data Reports</div>
            </GlassCard>
          </div>
        </div>
        <GlassCard className="lg:col-span-3 h-[400px]">
          <h3 className="text-lg font-bold mb-6 text-slate-300">System Engagement Metrics</h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="active" stroke="#3b82f6" fillOpacity={1} fill="url(#colorActive)" />
              <Area type="monotone" dataKey="new" stroke="#10b981" fillOpacity={1} fill="url(#colorNew)" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contact" className="py-20 bg-slate-900/30">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-slate-400">Have a project in mind? Let's talk about it.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <GlassCard className="flex items-center p-6 hover:border-blue-500/40">
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 mr-4">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-0.5">Email Me</div>
                <div className="font-semibold text-slate-200">{mockData.profile.email}</div>
              </div>
            </GlassCard>
            <GlassCard className="flex items-center p-6 hover:border-blue-500/40">
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 mr-4">
                <i className="fab fa-linkedin"></i>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-0.5">Connect</div>
                <div className="font-semibold text-slate-200">LinkedIn Profile</div>
              </div>
            </GlassCard>
          </div>
          <GlassCard>
            <form className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"></textarea>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-white transition-all shadow-lg shadow-blue-900/20 active:scale-95">
                Send Message
              </button>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
      <div className="text-xl font-bold tracking-tighter text-white mb-6 md:mb-0">
        S.S.A<span className="text-blue-500">.</span>
      </div>
      <div className="text-sm text-slate-500 mb-6 md:mb-0">
        &copy; {new Date().getFullYear()} Saka Sheriff Alade. All rights reserved.
      </div>
      <div className="flex space-x-6 text-slate-400">
        <a href="#" className="hover:text-white transition-colors"><i className="fab fa-github"></i></a>
        <a href="#" className="hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
        <a href="#" className="hover:text-white transition-colors"><i className="fab fa-twitter"></i></a>
      </div>
    </div>
  </footer>
);

// --- DASHBOARD COMPONENTS ---

const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified login logic for demo
    if (email === 'admin@saka.com' && password === 'password') {
      onLogin();
    } else {
      setError('Invalid credentials. (Hint: admin@saka.com / password)');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <GlassCard className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="text-3xl font-bold text-white mb-2">Admin Hub</div>
          <p className="text-slate-400">Manage your portfolio content</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" 
              placeholder="admin@saka.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" 
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-white transition-all">
            Enter Dashboard
          </button>
        </form>
        <div className="mt-8 text-center">
          <Link to="/" className="text-slate-500 text-sm hover:text-white"><i className="fas fa-arrow-left mr-2"></i>Back to Portfolio</Link>
        </div>
      </GlassCard>
    </div>
  );
};

// Fix: Explicitly type DashboardLayout as a React functional component to ensure children are correctly handled by TypeScript.
const DashboardLayout: React.FC<{ children: React.ReactNode; onLogout: () => void }> = ({ children, onLogout }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0a0f1a]">
      {/* Sidebar */}
      <div className="w-full md:w-64 glass border-r border-white/10 p-6 flex flex-col">
        <div className="text-xl font-bold tracking-tighter text-white mb-10 flex items-center">
          <div className="w-8 h-8 bg-blue-600 rounded-lg mr-2 flex items-center justify-center text-sm">S</div>
          SSA Admin
        </div>
        <nav className="space-y-2 flex-grow">
          <Link to="/admin" className="flex items-center px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all">
            <i className="fas fa-chart-pie w-6"></i> Overview
          </Link>
          <Link to="/admin/projects" className="flex items-center px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all">
            <i className="fas fa-project-diagram w-6"></i> Projects
          </Link>
          <Link to="/admin/skills" className="flex items-center px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all">
            <i className="fas fa-code w-6"></i> Skills
          </Link>
          <Link to="/admin/messages" className="flex items-center px-4 py-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all">
            <i className="fas fa-comment-alt w-6"></i> Messages
          </Link>
        </nav>
        <button onClick={onLogout} className="mt-10 flex items-center px-4 py-3 rounded-xl hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all">
          <i className="fas fa-sign-out-alt w-6"></i> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-6 md:p-10 overflow-auto">
        {children}
      </div>
    </div>
  );
};

const ManageProjects = () => {
  const [projects, setProjects] = useState<Project[]>(mockData.projects as any);
  
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Manage Projects</h1>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold text-sm text-white transition-all">
          <i className="fas fa-plus mr-2"></i> Add Project
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {projects.map(p => (
          <GlassCard key={p.id} className="flex items-center p-4">
            <img src={p.image_url} className="w-16 h-16 rounded-lg object-cover mr-6" />
            <div className="flex-grow">
              <h3 className="font-bold text-white">{p.title}</h3>
              <p className="text-xs text-slate-500">{p.category}</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 glass text-slate-400 hover:text-blue-400"><i className="fas fa-edit"></i></button>
              <button className="p-2 glass text-slate-400 hover:text-red-400"><i className="fas fa-trash"></i></button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      <div className="min-h-screen text-slate-200">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Navbar />
              <Hero />
              <SkillsBento />
              <ProjectsBento />
              <DataAnalysisSection />
              <ContactSection />
              <Footer />
            </>
          } />

          {/* Admin Routes */}
          <Route path="/admin/*" element={
            isAdmin ? (
              <DashboardLayout onLogout={() => setIsAdmin(false)}>
                <Routes>
                  <Route path="/" element={
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <GlassCard className="bg-blue-600/10 border-blue-600/20">
                        <div className="text-slate-400 text-sm mb-1 uppercase font-bold">Total Projects</div>
                        <div className="text-3xl font-bold text-white">12</div>
                      </GlassCard>
                      <GlassCard className="bg-emerald-600/10 border-emerald-600/20">
                        <div className="text-slate-400 text-sm mb-1 uppercase font-bold">Unread Messages</div>
                        <div className="text-3xl font-bold text-white">4</div>
                      </GlassCard>
                      <GlassCard className="bg-purple-600/10 border-purple-600/20">
                        <div className="text-slate-400 text-sm mb-1 uppercase font-bold">Database Health</div>
                        <div className="text-3xl font-bold text-white">Optimum</div>
                      </GlassCard>
                      <div className="md:col-span-3">
                        <ManageProjects />
                      </div>
                    </div>
                  } />
                  <Route path="/projects" element={<ManageProjects />} />
                  <Route path="/skills" element={<div className="text-white">Skills Management Coming Soon</div>} />
                  <Route path="/messages" element={<div className="text-white">Messages Inbox Coming Soon</div>} />
                </Routes>
              </DashboardLayout>
            ) : (
              <AdminLogin onLogin={() => setIsAdmin(true)} />
            )
          } />
        </Routes>
      </div>
    </Router>
  );
}
