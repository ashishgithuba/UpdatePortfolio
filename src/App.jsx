import React, { useState, useEffect } from 'react';
import { Mail, Code2, Database, Layout, Server, ChevronDown, MonitorSmartphone, Smartphone, GraduationCap, Briefcase, Copy, Check, X, Sparkles, Cpu, ExternalLink, ArrowUpRight, UserCheck, MapPin, Send, ShieldCheck, Download, Award, Zap, Activity, Layers, Lock, RefreshCw, Palette, Loader2 } from 'lucide-react';

const GithubIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const roles = [
  "Full Stack Developer",
  "React.js & Node.js Engineer",
  "Spring Boot & Java Developer",
  "PostgreSQL & Database Architect"
];

// Color Theme Palettes
const themes = {
  blue: {
    name: "Ocean Sapphire",
    primary: "text-blue-400",
    primaryBg: "bg-blue-500/10",
    borderPrimary: "border-blue-500/30",
    hoverBorder: "hover:border-blue-500/50",
    btnGradient: "from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500",
    textGradient: "from-blue-400 via-indigo-400 to-cyan-400",
    glow1: "bg-blue-600/10",
    glow2: "bg-indigo-600/10",
    cursorSpotlight: "rgba(59, 130, 246, 0.15)",
    cursorDot: "bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.8)]",
    cursorRing: "border-blue-400/50 bg-blue-500/10",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  },
  emerald: {
    name: "Emerald Cyber",
    primary: "text-emerald-400",
    primaryBg: "bg-emerald-500/10",
    borderPrimary: "border-emerald-500/30",
    hoverBorder: "hover:border-emerald-500/50",
    btnGradient: "from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500",
    textGradient: "from-emerald-400 via-teal-400 to-cyan-400",
    glow1: "bg-emerald-600/10",
    glow2: "bg-teal-600/10",
    cursorSpotlight: "rgba(16, 185, 129, 0.15)",
    cursorDot: "bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]",
    cursorRing: "border-emerald-400/50 bg-emerald-500/10",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
  },
  purple: {
    name: "Royal Violet",
    primary: "text-purple-400",
    primaryBg: "bg-purple-500/10",
    borderPrimary: "border-purple-500/30",
    hoverBorder: "hover:border-purple-500/50",
    btnGradient: "from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500",
    textGradient: "from-purple-400 via-pink-400 to-rose-400",
    glow1: "bg-purple-600/10",
    glow2: "bg-pink-600/10",
    cursorSpotlight: "rgba(168, 85, 247, 0.15)",
    cursorDot: "bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]",
    cursorRing: "border-purple-400/50 bg-purple-500/10",
    badge: "bg-purple-500/10 text-purple-400 border-purple-500/20"
  }
};

const projectsData = [
  {
    id: "livnex",
    title: "Livnex",
    projectType: "Personal",
    liveUrl: "https://livnex.vercel.app/login",
    subtitle: "Multi-Tenant PG & Resident Management Platform",
    category: "Full Stack SaaS",
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Socket.io", "Tailwind CSS"],
    shortDesc: "A comprehensive multi-tenant platform for managing PG accommodations, resident onboarding, and rent tracking.",
    fullDesc: "Livnex is a robust Multi-Tenant PG & Resident Management Platform designed to streamline operations for PG owners and enhance the experience for residents. The platform supports role-based access control, automated rent collection, real-time notifications, and resident complaint management.",
    highlights: [
      "Multi-tenant architecture supporting multiple PG properties from a single administrative dashboard.",
      "Automated resident onboarding and KYC document management.",
      "Real-time rent tracking, payment reminders, and digital receipt generation.",
      "Built-in ticketing system for resident complaints and maintenance requests.",
      "Role-Based Access Control (RBAC) for property owners, managers, and residents."
    ],
    gradient: "from-blue-600 to-indigo-600"
  },
  {
    id: "smartops",
    title: "SmartOps",
    projectType: "Company",
    subtitle: "Multi-Tenant Restaurant & Hospitality Management SaaS",
    category: "Full Stack SaaS",
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Socket.io", "Sequelize ORM", "Hugging Face AI", "ExcelJS"],
    shortDesc: "Contactless QR table-ordering system with live menus, event-driven WebSockets (POS/KDS), and AI menu photography.",
    fullDesc: "SmartOps is a production B2B SaaS platform for hybrid Hotel + Restaurant management. Engineered real-time order synchronization across POS terminals, waiter dashboards, and Kitchen Display Systems (KDS) using event-driven WebSockets. Integrated Hugging Face (FLUX.1-schnell) AI for auto-generated menu photography with 2-tier caching cutting latency and costs by 60%.",
    highlights: [
      "Contactless QR table ordering with Google OAuth 2.0, Mobile OTP, & Guest checkout.",
      "Real-time event-driven WebSockets (Socket.io) for instant order syncing across terminals.",
      "8-role cross-entity RBAC middleware supporting hybrid Hotel + Restaurant establishments.",
      "AI-driven menu photography caching system reducing API costs by 60%.",
      "Async bulk menu-import engine (ExcelJS) with background job tracking & transactions."
    ],
    gradient: "from-blue-600 to-cyan-600"
  },
  {
    id: "idcrm",
    title: "IDCRM & Asha School Platform",
    projectType: "Company",
    subtitle: "Multi-Tenant Educational System & Mobile Backends",
    category: "Educational System",
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Firebase FCM", "Multer", "XLSX", "JWT"],
    shortDesc: "Multi-tenant REST APIs powering Flutter mobile apps & web admin portals with real-time FCM push alerts.",
    fullDesc: "An enterprise educational management ecosystem supporting Trust, School Admin, Teacher, Parent, and Student roles. Developed multi-tenant REST APIs powering Flutter mobile apps and web portals with automated digital ID card generation and real-time Firebase attendance notifications.",
    highlights: [
      "Tenant-level data isolation with JWT auth, RBAC, and strict input validation.",
      "Automated digital ID card generation with photo & signature processing.",
      "Firebase Cloud Messaging (FCM) for real-time attendance & timetable alerts.",
      "Bulk Excel/CSV student record import-export (XLSX).",
      "Multer-based document handling and CORS security."
    ],
    gradient: "from-indigo-600 to-purple-600"
  },
  {
    id: "employeid",
    title: "EmployeID",
    projectType: "Company",
    subtitle: "Enterprise Digital Business Card & Identity Platform",
    category: "Enterprise SaaS",
    tags: ["Node.js", "Express.js", "PostgreSQL", "Bcrypt", "Winston", "Helmet", "Node-cron"],
    shortDesc: "Multi-tenant B2B SaaS replacing physical business cards with dynamic NFC/QR vCard profiles.",
    fullDesc: "Engineered a multi-tenant B2B SaaS backend replacing physical business cards with dynamic digital identity profiles and NFC/QR sharing. Implemented RBAC across 4 user tiers, dynamic vCard exporters, high-throughput bulk employee onboarding, and cron-based analytics.",
    highlights: [
      "Dynamic QR code engine & vCard (.vcf) exporter for one-tap contact saving.",
      "4-tier RBAC (Platform Admin, Org Admin, Senior Manager, Employee).",
      "High-throughput bulk onboarding pipeline (XLSX + bcryptjs).",
      "Node-cron background aggregation engine for profile view analytics.",
      "Hardened API security with Helmet headers, HPP, XSS sanitization & Winston logs."
    ],
    gradient: "from-purple-600 to-pink-600"
  }
];

// ════════════════════════════════════════════════════════════════════════════
// Animated Fog (from top) + Floating Particles Background
// ════════════════════════════════════════════════════════════════════════════
const AnimatedBackground = ({ themeKey }) => {
  const canvasRef = React.useRef(null);

  const THEME = {
    blue:    { c: [[59,130,246],[99,102,241],[6,182,212]] },
    emerald: { c: [[16,185,129],[20,184,166],[6,182,212]] },
    purple:  { c: [[168,85,247],[236,72,153],[139,92,246]] },
  };

  const themeVideoFilter = {
    blue:    'hue-rotate(0deg) saturate(1.15) brightness(1.05)',
    emerald: 'hue-rotate(90deg) saturate(1.25) brightness(1.0)',
    purple:  'hue-rotate(265deg) saturate(1.3) brightness(1.1)',
  };

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const setSize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const cols = (THEME[themeKey] || THEME.blue).c;
    const W = () => canvas.width;
    const H = () => canvas.height;

    // Floating particles (drifting dots with soft halos)
    const particles = Array.from({ length: 90 }, () => ({
      x:   Math.random() * window.innerWidth,
      y:   Math.random() * window.innerHeight,
      r:   0.6 + Math.random() * 1.8,
      vy: -(0.15 + Math.random() * 0.45),
      vx:  (Math.random() - 0.5) * 0.25,
      a:   0.25 + Math.random() * 0.55,
      ci:  Math.floor(Math.random() * 3),
      ph:  Math.random() * Math.PI * 2,
      gR:  6 + Math.random() * 10,
    }));

    // Ambient floating soft orbs in background
    const orbs = Array.from({ length: 6 }, (_, i) => ({
      x:  Math.random() * window.innerWidth,
      y:  Math.random() * window.innerHeight,
      r:  140 + Math.random() * 180,
      vx: (Math.random() * 0.12 + 0.04) * (Math.random() > 0.5 ? 1 : -1),
      vy: (Math.random() * 0.09 + 0.03) * (Math.random() > 0.5 ? 1 : -1),
      a:  0.06 + Math.random() * 0.06,
      ci: i % 3,
      ph: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      const cw = W(), ch = H();
      ctx.clearRect(0, 0, cw, ch);

      // ── Draw ambient glowing orbs ──────────────────────────────────────
      ctx.globalCompositeOperation = 'screen';
      orbs.forEach(o => {
        o.x  += o.vx;  o.y  += o.vy;  o.ph += 0.005;
        if (o.x < -o.r)     o.x = cw + o.r;
        if (o.x > cw + o.r) o.x = -o.r;
        if (o.y < -o.r)     o.y = ch + o.r;
        if (o.y > ch + o.r) o.y = -o.r;
        const [r, g, b] = cols[o.ci];
        const pulse  = 1 + 0.15 * Math.sin(o.ph);
        const radius = o.r * pulse * 2;
        const alpha  = o.a * (0.8 + 0.2 * Math.sin(o.ph));
        const g2 = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, radius);
        g2.addColorStop(0,    `rgba(${r},${g},${b},${alpha})`);
        g2.addColorStop(0.4,  `rgba(${r},${g},${b},${alpha * 0.4})`);
        g2.addColorStop(1,    `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = g2;
        ctx.beginPath(); ctx.arc(o.x, o.y, radius, 0, Math.PI * 2); ctx.fill();
      });

      // ── Draw floating particles ────────────────────────────────────────
      ctx.globalCompositeOperation = 'source-over';
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.ph += 0.025;
        if (p.y < -10) { p.y = ch + 10; p.x = Math.random() * cw; }
        if (p.x < 0)     p.x = cw;
        if (p.x > cw)    p.x = 0;

        const [r, g, b] = cols[p.ci];
        const pulse = 1 + 0.28 * Math.sin(p.ph);
        const alpha = p.a * (0.7 + 0.3 * Math.sin(p.ph));
        const gR    = p.gR * pulse;

        // Glow halo
        const gp = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, gR);
        gp.addColorStop(0,    `rgba(${r},${g},${b},${alpha * 0.55})`);
        gp.addColorStop(0.45, `rgba(${r},${g},${b},${alpha * 0.18})`);
        gp.addColorStop(1,    `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = gp;
        ctx.beginPath(); ctx.arc(p.x, p.y, gR, 0, Math.PI * 2); ctx.fill();

        // Particle core
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2); ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setSize);
    };
  }, [themeKey]);

  return (
    <>
      {/* ── Realistic Top-down Animated Billowing Smoke / Fog (from phianinfotec reference) ── */}
      {/* Absolute to page top (Hero area) so it smoothly rolls in from ceiling and doesn't block scrolled sections */}
      <div 
        className="absolute top-0 left-0 right-0 h-[620px] md:h-[720px] pointer-events-none overflow-hidden"
        style={{
          zIndex: 0,
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0) 100%)',
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60 transition-all duration-700"
          style={{
            mixBlendMode: 'screen',
            filter: themeVideoFilter[themeKey] || themeVideoFilter.blue,
          }}
        >
          <source src="/top-fog.mp4" type="video/mp4" />
        </video>
        {/* Soft dark bottom fade into page background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/30 to-[#030712] pointer-events-none" />
      </div>

      {/* ── HTML5 Canvas: Floating Particles + Glowing Ambient Orbs (Fixed across entire site) ── */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />
    </>
  );
};
// ════════════════════════════════════════════════════════════════════════════

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('blue');
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedText, setCopiedText] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  // Custom Dual Cursor State
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [isHovered, setIsHovered] = useState(false);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const t = themes[currentTheme];

  // Mouse movement and hover detection for custom cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const target = e.target;
      const isInteractive = target.closest('button, a, input, textarea, [role="button"], .cursor-pointer');
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typing effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 30 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2500);
  };

  // Zero Redirection AJAX Submission using FormData & _captcha: false
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("name", contactForm.name);
    formData.append("email", contactForm.email);
    formData.append("message", contactForm.message);
    formData.append("_subject", `New Portfolio Contact from ${contactForm.name}`);
    formData.append("_captcha", "false"); // Prevents any redirection page!

    try {
      const response = await fetch("https://formsubmit.co/ajax/ashishkumarsingh8512@gmail.com", {
        method: "POST",
        body: formData
      });

      const resData = await response.json();

      if (response.ok || resData.success === "true") {
        setFormSubmitted(true);
        setContactForm({ name: '', email: '', message: '' });
        setTimeout(() => setFormSubmitted(false), 5000);
      } else {
        triggerMailtoFallback();
      }
    } catch (err) {
      console.error('Submission error:', err);
      triggerMailtoFallback();
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerMailtoFallback = () => {
    const mailtoUrl = `mailto:ashishkumarsingh8512@gmail.com?subject=Portfolio Message from ${encodeURIComponent(contactForm.name)}&body=${encodeURIComponent(`Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`)}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const companyProjects = projectsData.filter(p => p.projectType === 'Company');
  const personalProjects = projectsData.filter(p => p.projectType === 'Personal');

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const ProjectCard = ({ project }) => (
    <div
      onClick={() => setSelectedProject(project)}
      className={`group bg-slate-900/60 rounded-3xl border border-slate-800/80 overflow-hidden ${t.hoverBorder} transition-all hover:bg-slate-900/80 cursor-pointer flex flex-col justify-between shadow-xl backdrop-blur-xl hover:-translate-y-1`}
    >
      <div>
        <div className={`h-44 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}>
          <div className="flex justify-between items-center z-10">
            <div className="flex gap-2">
              <span className="px-3.5 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-xs font-medium border border-white/20">
                {project.projectType}
              </span>
              <span className="px-3.5 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-xs font-medium border border-white/20">
                {project.category}
              </span>
            </div>
            <div className="p-2 bg-white/10 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md flex items-center gap-1">
              <ArrowUpRight size={18} />
            </div>
          </div>
          <h3 className="text-2xl font-black text-white z-10">{project.title}</h3>
        </div>

        <div className="p-6 space-y-3">
          <p className={`text-xs ${t.primary} font-semibold`}>{project.subtitle}</p>
          <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{project.shortDesc}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-slate-800/80 text-[11px] text-slate-300 rounded-lg border border-slate-700/50 font-medium">
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className={`px-2.5 py-1 ${t.badge} text-[11px] rounded-lg font-medium`}>
              +{project.tags.length - 4} more
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-500/30 relative overflow-hidden">

      {/* ── Full-page Animated Fog + Particles + Orbs Background ── */}
      <AnimatedBackground themeKey={currentTheme} />

      {/* Custom Glowing Center Cursor Dot */}
      <div
        className={`fixed pointer-events-none z-50 w-2.5 h-2.5 rounded-full ${t.cursorDot} transition-transform duration-75 ease-out hidden md:block`}
        style={{
          left: `${mousePos.x - 5}px`,
          top: `${mousePos.y - 5}px`,
          transform: isHovered ? 'scale(1.8)' : 'scale(1)'
        }}
      />

      {/* Custom Outer Trailing Expanding Magnetic Ring */}
      <div
        className={`fixed pointer-events-none z-40 border rounded-full ${t.cursorRing} transition-all duration-200 ease-out hidden md:block`}
        style={{
          width: isHovered ? '48px' : '32px',
          height: isHovered ? '48px' : '32px',
          left: isHovered ? `${mousePos.x - 24}px` : `${mousePos.y - 16}px`,
          left: `${mousePos.x - (isHovered ? 24 : 16)}px`,
          top: `${mousePos.y - (isHovered ? 24 : 16)}px`,
          backdropFilter: isHovered ? 'blur(4px)' : 'none'
        }}
      />

      {/* Interactive Cursor Ambient Background Spotlight */}
      <div
        className="fixed pointer-events-none z-30 transition-transform duration-100 ease-out rounded-full blur-[110px]"
        style={{
          width: '500px',
          height: '500px',
          left: `${mousePos.x - 250}px`,
          top: `${mousePos.y - 250}px`,
          background: `radial-gradient(circle, ${t.cursorSpotlight} 0%, rgba(0,0,0,0) 70%)`
        }}
      />

      {/* Toast Notification */}
      {copiedText && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2">
          <Check size={18} className={t.primary} />
          <span className="font-medium text-sm">Copied {copiedText} to clipboard!</span>
        </div>
      )}

      {/* Senior Header / Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-[#030712]/90 backdrop-blur-xl border-b border-slate-800/80 py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${t.btnGradient} flex items-center justify-center text-white font-extrabold text-sm shadow-lg border border-white/10`}>
              AK
            </div>
            <div>
              <div className="text-base font-extrabold tracking-tight text-white leading-none">Ashish Kumar Singh</div>
              <div className={`text-[11px] font-semibold mt-0.5 tracking-wide ${t.primary}`}>Full Stack Developer</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">About</button>
            <button onClick={() => scrollTo('experience')} className="hover:text-white transition-colors">Experience</button>
            <button onClick={() => scrollTo('projects')} className="hover:text-white transition-colors">Projects</button>
            <button onClick={() => scrollTo('skills')} className="hover:text-white transition-colors">Skills</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors">Contact</button>
          </div>

          {/* Palette Theme Selector */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-900/90 border border-slate-800 p-1.5 rounded-2xl gap-1.5 shadow-inner">
              <button
                onClick={() => setCurrentTheme('blue')}
                className={`w-6 h-6 rounded-xl bg-blue-500 transition-transform ${currentTheme === 'blue' ? 'scale-110 ring-2 ring-blue-400' : 'opacity-60 hover:opacity-100'}`}
                title="Ocean Sapphire Theme"
              />
              <button
                onClick={() => setCurrentTheme('emerald')}
                className={`w-6 h-6 rounded-xl bg-emerald-500 transition-transform ${currentTheme === 'emerald' ? 'scale-110 ring-2 ring-emerald-400' : 'opacity-60 hover:opacity-100'}`}
                title="Emerald Cyber Theme"
              />
              <button
                onClick={() => setCurrentTheme('purple')}
                className={`w-6 h-6 rounded-xl bg-purple-500 transition-transform ${currentTheme === 'purple' ? 'scale-110 ring-2 ring-purple-400' : 'opacity-60 hover:opacity-100'}`}
                title="Royal Violet Theme"
              />
            </div>

            <button
              onClick={() => scrollTo('contact')}
              className={`bg-gradient-to-r ${t.btnGradient} text-white px-5 py-2 rounded-xl text-xs font-semibold shadow-lg transition-all hover:scale-105 active:scale-95 hidden sm:block`}
            >
              Connect With Me
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-24 px-6 relative overflow-hidden" style={{zIndex:1}}>

        <div className="max-w-4xl mx-auto text-center relative" style={{zIndex:10}}>
          <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 ${t.primary} text-xs font-semibold mb-8 shadow-sm backdrop-blur-md`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Available for Full-Time Roles • Bengaluru, KA
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-white tracking-tight leading-tight">
            Building Modern Web Applications & <span className={`text-transparent bg-clip-text bg-gradient-to-r ${t.textGradient}`}>Scalable Backend Systems</span>
          </h1>

          <div className="h-12 flex items-center justify-center mb-8">
            <span className="text-2xl md:text-3xl text-slate-300 font-medium">
              <span>{displayText}</span>
              <span className={`animate-pulse ${t.primary} font-bold ml-1`}>|</span>
            </span>
          </div>

          <p className="text-lg md:text-xl text-slate-100 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Full Stack Developer with <span className={`font-bold ${t.primary}`}>1+ year experience</span> building web applications using <span className="text-white font-semibold">JavaScript, React.js, Node.js, Express.js, PostgreSQL</span>, and <span className="text-white font-semibold">Spring Boot</span>.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => scrollTo('projects')}
              className={`bg-gradient-to-r ${t.btnGradient} text-white px-8 py-3.5 rounded-xl font-semibold shadow-xl transition-all flex items-center gap-2 hover:scale-105 active:scale-95`}
            >
              View Featured Projects <ChevronDown size={18} />
            </button>
            <a
              href="https://github.com/ashishgithuba"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-800 px-8 py-3.5 rounded-xl font-semibold transition-all flex items-center gap-2 hover:scale-105 active:scale-95 shadow-md"
            >
              <GithubIcon size={18} /> GitHub Profile
            </a>
          </div>

          {/* Key Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-16 pt-10">
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className={`text-3xl font-extrabold ${t.primary}`}>1+ Year</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Industry Experience</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className={`text-3xl font-extrabold ${t.primary}`}>3 SaaS</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Production Platforms</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className={`text-3xl font-extrabold ${t.primary}`}>8 Roles</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">RBAC Security Guard</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className="text-3xl font-extrabold text-emerald-400">60% Cut</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">AI API Cost & Latency</div>
            </div>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 scroll-mt-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${t.btnGradient}`} />
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">About Me</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10 leading-relaxed text-base">
            <div className="space-y-6 text-slate-100 text-base md:text-lg leading-relaxed font-normal">
              <p>
                Full Stack Developer with <span className={`font-bold ${t.primary}`}>1+ year of hands-on experience</span> building production web applications using <span className="text-white font-semibold">JavaScript, React.js, Node.js, Express.js, PostgreSQL</span>, along with working knowledge of <span className="text-white font-semibold">Java</span> and <span className="text-white font-semibold">Spring Boot</span>.
              </p>
              <p>
                Strong understanding of <span className="text-white font-semibold">OOP concepts, Java Collections, REST APIs, SQL query optimization</span>, authentication workflows, <span className="text-white font-semibold">RBAC permission models</span>, and <span className="text-white font-semibold">real-time WebSockets</span>.
              </p>
              <p>
                Experienced across development workflows utilizing <span className="text-white font-semibold">Git, GitHub, Postman, Maven, IntelliJ IDEA, VS Code</span>, and <span className="text-white font-semibold">Docker</span>.
              </p>
            </div>

            <div className="bg-slate-900/60 rounded-3xl p-6 border border-slate-800/80 space-y-4 backdrop-blur-xl shadow-xl">
              <h3 className="text-white font-bold border-b border-slate-800 pb-3 flex items-center gap-2 text-lg">
                <UserCheck size={20} className={t.primary} /> Executive Overview
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center bg-slate-800/40 p-3.5 rounded-2xl border border-slate-700/40">
                  <span className="text-slate-400">Email</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-100 font-medium text-xs sm:text-sm">ashishkumarsingh8512@gmail.com</span>
                    <button onClick={() => copyToClipboard('ashishkumarsingh8512@gmail.com', 'Email')} className={`${t.primary} transition-colors`}>
                      <Copy size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-800/40 p-3.5 rounded-2xl border border-slate-700/40">
                  <span className="text-slate-400">Phone</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-100 font-medium">+91-8863933610</span>
                    <button onClick={() => copyToClipboard('+91-8863933610', 'Phone')} className={`${t.primary} transition-colors`}>
                      <Copy size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-800/40 p-3.5 rounded-2xl border border-slate-700/40">
                  <span className="text-slate-400">Location</span>
                  <span className="text-slate-100 font-medium flex items-center gap-1">
                    <MapPin size={14} className={t.primary} /> Bengaluru, KA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 scroll-mt-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${t.btnGradient}`} />
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Professional Experience</h2>
            </div>
            <p className="text-slate-200 text-sm md:text-base mt-1.5 ml-4 font-medium">Production software engineering and scalable backend development.</p>
          </div>

          <div className={`relative pl-8 border-l ${t.borderPrimary} space-y-12`}>
            <div className="relative group">
              <div className="absolute -left-[41px] top-0 bg-[#030712] p-2 rounded-full border-2 border-slate-700 group-hover:scale-125 transition-transform shadow-lg">
                <Briefcase className={t.primary} size={16} />
              </div>
              <div className={`bg-slate-900/60 border border-slate-800/80 p-8 rounded-3xl ${t.hoverBorder} transition-all backdrop-blur-xl shadow-xl`}>
                <div className="flex flex-wrap justify-between items-start mb-3 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-white">UNNI AI LABS PVT LTD</h3>
                    <div className={`${t.primary} font-semibold text-sm md:text-base mt-1`}>Backend Developer / Full Stack Developer (Remote)</div>
                  </div>
                  <span className={`px-4 py-1.5 ${t.badge} text-xs font-semibold rounded-full`}>
                    June 2025 – July 2026
                  </span>
                </div>

                <ul className="list-disc pl-5 text-slate-100 text-sm md:text-[15px] space-y-3 leading-relaxed mt-5">
                  <li>Developed full-stack applications using <span className="text-white font-semibold">React.js, Node.js, Express.js, PostgreSQL</span>, and <span className="text-white font-semibold">Sequelize ORM</span>.</li>
                  <li>Implemented secure RESTful APIs with <span className="text-white font-semibold">JWT Authentication</span> and <span className="text-white font-semibold">Role-Based Access Control (RBAC)</span>.</li>
                  <li>Built real-time features using <span className="text-white font-semibold">Socket.IO</span> and backend modules for multi-tenant applications.</li>
                  <li>Worked with <span className="text-white font-semibold">Java</span> and <span className="text-white font-semibold">Spring Boot</span> for backend service development and REST API concepts.</li>
                  <li>Integrated <span className="text-white font-semibold">Firebase</span> and <span className="text-white font-semibold">Twilio APIs</span> and used <span className="text-white font-semibold">Git, GitHub, Postman, Maven,</span> and <span className="text-white font-semibold">Docker</span> across development workflow.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 scroll-mt-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${t.btnGradient}`} />
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Featured Projects</h2>
            </div>
            <p className="text-slate-200 text-sm md:text-base mt-1.5 ml-4 font-medium flex items-center gap-1.5">
              <span className={`${t.primary} font-bold`}>✦</span> Click cards to expand full technical features &amp; architecture details.
            </p>
          </div>

          {/* Company Projects Swimlane */}
          <div className="mb-20 relative">
            <div className="flex items-center gap-4 mb-8 pb-4">
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-2xl">
                <Briefcase className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Enterprise & Company Work</h3>
                <p className="text-slate-200 text-sm md:text-base mt-1 font-medium">Production-grade systems built during my professional tenure.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {companyProjects.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>

          {/* Personal Projects Swimlane */}
          <div className="relative">
            <div className="flex items-center gap-4 mb-8 pb-4">
              <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-2xl">
                <Sparkles className="text-purple-400" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Personal Projects & Innovations</h3>
                <p className="text-slate-200 text-sm md:text-base mt-1 font-medium">Independent ventures, side-projects, and experiments.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {personalProjects.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-[#0b0f19] border border-slate-700/80 max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
            <div className={`p-6 bg-gradient-to-r ${selectedProject.gradient} flex justify-between items-start`}>
              <div>
                <div className="flex gap-2 mb-2">
                  <span className="px-3.5 py-1 bg-black/40 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                    {selectedProject.projectType}
                  </span>
                  <span className="px-3.5 py-1 bg-black/40 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                    {selectedProject.category}
                  </span>
                </div>
                <h3 className="text-3xl font-extrabold text-white mt-2">{selectedProject.title}</h3>
                <p className="text-white/80 text-sm mt-1">{selectedProject.subtitle}</p>
              </div>
              <button onClick={() => setSelectedProject(null)} className="p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-300">
              <div>
                <h4 className="text-white font-bold mb-2 text-base">Architecture & System Scope</h4>
                <p className="leading-relaxed text-slate-300">{selectedProject.fullDesc}</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-3 text-base">Key Technical Accomplishments</h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-slate-300">
                      <span className={`${t.primary} font-bold mt-0.5`}>✓</span> {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-3 text-base">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map(tItem => (
                    <span key={tItem} className={`px-3 py-1 ${t.badge} text-xs rounded-lg font-medium`}>
                      {tItem}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-900/80 border-t border-slate-800 flex justify-between items-center">
              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
                >
                  <ExternalLink size={14} /> Visit Live Platform
                </a>
              ) : (
                <div />
              )}
              <button onClick={() => setSelectedProject(null)} className={`px-6 py-2.5 bg-gradient-to-r ${t.btnGradient} text-white text-xs font-semibold rounded-xl transition-all hover:scale-105`}>
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 scroll-mt-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${t.btnGradient}`} />
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Technical Skills</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 hover:bg-slate-900/80 transition-all backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3 mb-4 text-white">
                <Code2 className={t.primary} /> <h3 className="font-bold text-lg">Languages & Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Java', 'JavaScript', 'SQL', 'Basic Python', 'React.js', 'Basic Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux Toolkit', 'TanStack Query'].map(skill => (
                  <span key={skill} className={`px-3 py-1.5 bg-slate-800/80 border border-slate-700/50 rounded-xl text-xs text-slate-300 font-medium ${t.hoverBorder} transition-colors cursor-default`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 hover:bg-slate-900/80 transition-all backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3 mb-4 text-white">
                <Server className={t.primary} /> <h3 className="font-bold text-lg">Backend & Core Java</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Spring Boot', 'Node.js', 'Express.js', 'RESTful APIs', 'Core Java', 'OOP', 'Collections', 'Exception Handling'].map(skill => (
                  <span key={skill} className={`px-3 py-1.5 bg-slate-800/80 border border-slate-700/50 rounded-xl text-xs text-slate-300 font-medium ${t.hoverBorder} transition-colors cursor-default`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 hover:bg-slate-900/80 transition-all backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3 mb-4 text-white">
                <Database className={t.primary} /> <h3 className="font-bold text-lg">Databases & Architecture</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['PostgreSQL', 'MySQL', 'MongoDB', 'Authentication', 'RBAC', 'Multi-Tenant Architecture', 'API Integration', 'Debugging'].map(skill => (
                  <span key={skill} className={`px-3 py-1.5 bg-slate-800/80 border border-slate-700/50 rounded-xl text-xs text-slate-300 font-medium ${t.hoverBorder} transition-colors cursor-default`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 hover:bg-slate-900/80 transition-all backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3 mb-4 text-white">
                <Cpu className={t.primary} /> <h3 className="font-bold text-lg">Tools & Integrations</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Git', 'GitHub', 'Postman', 'Maven', 'IntelliJ IDEA', 'VS Code', 'Docker', 'Socket.io', 'Firebase', 'Twilio', 'JWT', 'ExcelJS/XLSX'].map(skill => (
                  <span key={skill} className={`px-3 py-1.5 bg-slate-800/80 border border-slate-700/50 rounded-xl text-xs text-slate-300 font-medium ${t.hoverBorder} transition-colors cursor-default`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education Subsection */}
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2.5 ${t.primaryBg} rounded-2xl ${t.primary}`}>
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Education &amp; Qualifications</h3>
                <p className="text-slate-200 text-sm font-medium">Formal academic foundation and qualifications.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1: B.E. */}
              <div className={`p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 ${t.hoverBorder} transition-all backdrop-blur-xl shadow-xl flex flex-col justify-between group`}>
                <div>
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <span className={`px-3 py-1 ${t.badge} text-xs font-semibold rounded-full`}>
                      B.E. Degree
                    </span>
                    <span className="text-xs text-slate-300 font-medium">
                      2021 – 2025
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                    The Oxford College of Engineering
                  </h4>
                  <div className="text-xs text-slate-400 mt-1">Bengaluru, Karnataka</div>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  <div className={`text-sm font-semibold ${t.primary}`}>
                    Information Science &amp; Engineering
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">Visvesvaraya Technological University</div>
                </div>
              </div>

              {/* Card 2: 12th */}
              <div className={`p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 ${t.hoverBorder} transition-all backdrop-blur-xl shadow-xl flex flex-col justify-between group`}>
                <div>
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <span className="px-3 py-1 bg-slate-800 text-slate-200 text-xs font-semibold rounded-full border border-slate-700/50">
                      Senior Secondary (12th)
                    </span>
                    <span className="text-xs text-slate-300 font-medium">
                      2019 – 2021
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                    Jay Prakash College
                  </h4>
                  <div className="text-xs text-slate-400 mt-1">Patna, Bihar</div>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  <div className="text-sm font-semibold text-slate-200">
                    Higher Secondary Certificate
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">BSEB Board</div>
                </div>
              </div>

              {/* Card 3: 10th */}
              <div className={`p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 ${t.hoverBorder} transition-all backdrop-blur-xl shadow-xl flex flex-col justify-between group`}>
                <div>
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <span className="px-3 py-1 bg-slate-800 text-slate-200 text-xs font-semibold rounded-full border border-slate-700/50">
                      Secondary (10th)
                    </span>
                    <span className="text-xs text-slate-300 font-medium">
                      Completed 2019
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                    Delhi Model Public School
                  </h4>
                  <div className="text-xs text-slate-400 mt-1">Patna, Bihar</div>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  <div className="text-sm font-semibold text-slate-200">
                    Secondary School Certificate
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">CBSE Board</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 scroll-mt-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">Contact Me</h2>
            <p className="text-slate-200 max-w-xl mx-auto text-base md:text-lg font-medium leading-relaxed">
              Send a message below — delivered directly to <span className={`text-white font-bold underline decoration-2 ${t.borderPrimary}`}>ashishkumarsingh8512@gmail.com</span>!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <div
                onClick={() => copyToClipboard('ashishkumarsingh8512@gmail.com', 'Email')}
                className={`bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 cursor-pointer ${t.hoverBorder} transition-all group backdrop-blur-xl shadow-lg`}
              >
                <div className={`p-3.5 ${t.primaryBg} rounded-2xl ${t.primary} group-hover:scale-110 transition-transform`}>
                  <Mail size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Email</div>
                  <div className="text-sm font-semibold text-white">ashishkumarsingh8512@gmail.com</div>
                </div>
              </div>

              <div
                onClick={() => copyToClipboard('+918863933610', 'Phone')}
                className={`bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 cursor-pointer ${t.hoverBorder} transition-all group backdrop-blur-xl shadow-lg`}
              >
                <div className={`p-3.5 ${t.primaryBg} rounded-2xl ${t.primary} group-hover:scale-110 transition-transform`}>
                  <Smartphone size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Phone</div>
                  <div className="text-sm font-semibold text-white">+91-8863933610</div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <a href="https://github.com/ashishgithuba" target="_blank" rel="noreferrer" className="flex-1 bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 text-white font-medium text-sm transition-all shadow-md">
                  <GithubIcon size={18} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/ashish-kumar-singh-03531a268/" target="_blank" rel="noreferrer" className="flex-1 bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 text-white font-medium text-sm transition-all shadow-md">
                  <LinkedinIcon size={18} /> LinkedIn
                </a>
                <a href="https://leetcode.com/u/AshishkumarSingh1/" target="_blank" rel="noreferrer" className="flex-1 bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 text-white font-medium text-sm transition-all shadow-md">
                  <Code2 size={18} className={t.primary} /> LeetCode
                </a>
              </div>
            </div>

            {/* Direct Email Delivery Form */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-3xl relative backdrop-blur-xl shadow-xl">
              {formSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3 animate-fadeIn">
                  <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">
                    <Check size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Delivered!</h3>
                  <p className="text-sm text-slate-400">Your message has been sent directly to <span className="text-slate-200 font-medium">ashishkumarsingh8512@gmail.com</span>.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-800/50 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Your Email</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="rahul@example.com"
                      className="w-full bg-slate-800/50 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Type your message here..."
                      className="w-full bg-slate-800/50 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 bg-gradient-to-r ${t.btnGradient} text-white font-semibold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending Email...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Send Direct Email
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 text-xs bg-[#030611]">
        <p>© 2026 Ashish Kumar Singh. Built with React.js & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
