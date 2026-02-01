import { useEffect, useRef } from 'react';
import { ArrowDown, Linkedin, Github, Instagram, Mail } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      
      const orbs = heroRef.current.querySelectorAll('.orb');
      orbs.forEach((orb, index) => {
        const factor = (index + 1) * 0.5;
        (orb as HTMLElement).style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/yaqoot-nawab-3a781117b/', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/Yaqoot31', label: 'GitHub' },
    { icon: Instagram, href: 'https://www.instagram.com/yaqoot_itpm/', label: 'Instagram' },
    { icon: Mail, href: 'mailto:coders31official@gmail.com', label: 'Email' },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb absolute top-20 left-6 w-44 h-44 sm:left-10 sm:w-72 sm:h-72 bg-blue-500/20 rounded-full blur-3xl transition-transform duration-300 ease-out" />
        <div className="orb absolute bottom-20 right-6 w-56 h-56 sm:right-10 sm:w-96 sm:h-96 bg-cyan-500/15 rounded-full blur-3xl transition-transform duration-300 ease-out" />
        <div className="orb hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:w-[420px] md:w-[600px] sm:h-[420px] md:h-[600px] bg-blue-600/10 rounded-full blur-3xl transition-transform duration-300 ease-out" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-blue-300 font-medium">Open to Work</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4">
              <span className="text-white">Hi, I'm</span>
              <br />
              <span className="text-gradient">Yaqoot Nawab</span>
            </h1>

            {/* Role */}
            <div className="mb-6">
              <span className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-light">
                IT Project Manager
              </span>
              <div className="flex items-center justify-center lg:justify-start gap-3 mt-2">
                <span className="text-sm text-gray-400">Product Manager</span>
                <span className="w-1 h-1 rounded-full bg-gray-500" />
                <span className="text-sm text-gray-400">SQA Engineer</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Results-driven IT Project Manager with <span className="text-blue-400 font-semibold">6+ years</span> of experience 
              delivering software and digital solutions for international clients across 
              <span className="text-cyan-400 font-semibold"> Germany, UK, USA, and UAE</span>. 
              Expert in Agile/Scrum execution, cross-functional team leadership, and turning 
              complex requirements into structured delivery plans.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Get In Touch
              </a>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                View My Work
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-3xl opacity-30 animate-pulse-glow" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden border-2 border-white/10 glow-blue">
                <img
                  src="/profile.png"
                  alt="Yaqoot Nawab"
                  className="w-full h-full object-cover"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b14]/60 via-transparent to-transparent" />
              </div>

              {/* Floating Stats Cards */}
              <div className="hidden sm:block absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 glass-effect rounded-2xl p-4 animate-float">
                <div className="text-2xl sm:text-3xl font-bold text-blue-400">6+</div>
                <div className="text-xs sm:text-sm text-gray-400">Years Exp.</div>
              </div>

              <div className="hidden sm:block absolute -top-4 -right-4 sm:-top-6 sm:-right-6 glass-effect rounded-2xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="text-2xl sm:text-3xl font-bold text-cyan-400">10+</div>
                <div className="text-xs sm:text-sm text-gray-400">Projects</div>
              </div>

              <div className="hidden sm:block absolute top-1/2 -right-8 sm:-right-12 glass-effect rounded-2xl p-3 animate-float" style={{ animationDelay: '2s' }}>
                <div className="text-lg sm:text-xl font-bold text-green-400">95%</div>
                <div className="text-xs text-gray-400">Success</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
          <span className="text-xs text-gray-500">Scroll Down</span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 animate-bounce"
          >
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
