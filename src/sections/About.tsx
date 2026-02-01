import { useEffect, useRef, useState } from 'react';
import { Target, Users, Globe, Award, Zap, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Target, value: '10+', label: 'Projects Delivered', color: 'blue' },
  { icon: Users, value: '500+', label: 'Defects Tracked', color: 'cyan' },
  { icon: Globe, value: '4', label: 'Countries Served', color: 'green' },
  { icon: Award, value: '95%', label: 'On-Time Delivery', color: 'purple' },
];

const highlights = [
  {
    icon: Zap,
    title: 'Agile Expertise',
    description: 'Proficient in Scrum methodology with hands-on experience in sprint planning, retrospectives, and daily standups.',
  },
  {
    icon: TrendingUp,
    title: 'Quality Focus',
    description: 'Reduced production bugs by over 40% through systematic defect tracking and QA governance.',
  },
  {
    icon: Users,
    title: 'Team Leadership',
    description: 'Successfully led cross-functional teams of 8-15 members across QA, Development, and Design.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="hidden lg:block absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Who I <span className="text-gradient">Am</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A passionate IT professional dedicated to delivering excellence in every project
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left - Story */}
          <div className={`space-y-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="glass-effect rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                My Journey into Tech
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  My journey into tech did not start with a fixed plan. It started with 
                  <span className="text-blue-400 font-medium"> curiosity, consistency, and a strong desire to grow</span>.
                </p>
                <p>
                  Like many people in tech, I began by learning from YouTube tutorials, online articles, 
                  and experienced mentors. I explored different stacks and roles to understand how real 
                  products are built, tested, and delivered.
                </p>
                <p>
                  I started my technical journey with <span className="text-cyan-400 font-medium">front-end web development</span>, 
                  where I learned how user interfaces work. JavaScript remains my favorite programming 
                  language because of its flexibility and problem-solving power.
                </p>
                <p>
                  Later, I expanded into <span className="text-green-400 font-medium">Android development</span> using 
                  Kotlin and Java, which gave me insight into mobile UI/UX and cross-platform project management.
                </p>
              </div>
            </div>
          </div>

          {/* Right - Stats */}
          <div className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-effect rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {highlights.map((item) => (
            <div
              key={item.title}
              className="glass-effect rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7 text-blue-400" />
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{item.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
