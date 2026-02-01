import { useEffect, useRef, useState } from 'react';
import { 
  Code2, 
  Users, 
  ClipboardCheck, 
  BarChart3, 
  MessageSquare, 
  Shield,
  GitBranch,
  Layers,
  Clock,
  Target
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Project Management',
    icon: ClipboardCheck,
    color: 'blue',
    skills: [
      { name: 'Agile & Scrum', level: 95 },
      { name: 'Sprint Planning', level: 90 },
      { name: 'Risk Management', level: 88 },
      { name: 'Stakeholder Management', level: 92 },
      { name: 'Timeline Management', level: 90 },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: Code2,
    color: 'cyan',
    skills: [
      { name: 'Jira', level: 95 },
      { name: 'ClickUp', level: 90 },
      { name: 'Trello', level: 88 },
      { name: 'Asana', level: 85 },
      { name: 'SDLC & QA Governance', level: 90 },
    ],
  },
  {
    title: 'Leadership',
    icon: Users,
    color: 'green',
    skills: [
      { name: 'Team Leadership', level: 92 },
      { name: 'Cross-Functional Coordination', level: 90 },
      { name: 'Client Communication', level: 95 },
      { name: 'Mentoring', level: 85 },
      { name: 'Conflict Resolution', level: 88 },
    ],
  },
  {
    title: 'Technical Skills',
    icon: GitBranch,
    color: 'purple',
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'Frontend Development', level: 80 },
      { name: 'Mobile Development (Kotlin/Java)', level: 75 },
      { name: 'Quality Assurance', level: 90 },
      { name: 'Test Case Creation', level: 92 },
    ],
  },
];

const coreCompetencies = [
  { icon: Target, title: 'End-to-End Delivery', desc: 'Complete project lifecycle management' },
  { icon: BarChart3, title: 'Data-Driven Decisions', desc: 'Analytics-based project optimization' },
  { icon: MessageSquare, title: 'Clear Communication', desc: 'Effective stakeholder reporting' },
  { icon: Shield, title: 'Risk Mitigation', desc: 'Proactive issue identification' },
  { icon: Layers, title: 'Scope Management', desc: 'Controlled project boundaries' },
  { icon: Clock, title: 'Time Management', desc: 'Efficient deadline handling' },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skills progressively
          setTimeout(() => {
            const allSkills = new Set<string>();
            skillCategories.forEach((cat, catIndex) => {
              cat.skills.forEach((_, skillIndex) => {
                setTimeout(() => {
                  allSkills.add(`${catIndex}-${skillIndex}`);
                  setAnimatedSkills(new Set(allSkills));
                }, (catIndex * 200) + (skillIndex * 100));
              });
            });
          }, 500);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="hidden sm:block absolute top-1/2 left-0 sm:w-96 sm:h-96 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="hidden sm:block absolute top-1/3 right-0 sm:w-72 sm:h-72 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            Skills & Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What I Bring to the <span className="text-gradient">Table</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive skill set honed through years of hands-on experience
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`glass-effect rounded-2xl p-6 transition-all duration-700 hover:bg-white/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${catIndex * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-${category.color}-500/20 flex items-center justify-center`}>
                  <category.icon className={`w-6 h-6 text-${category.color}-400`} />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-300">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-${category.color}-500 to-${category.color}-400 rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: animatedSkills.has(`${catIndex}-${skillIndex}`) ? `${skill.level}%` : '0%',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Core Competencies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {coreCompetencies.map((item, index) => (
              <div
                key={item.title}
                className="glass-effect rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className={`mt-12 text-center transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-lg font-semibold text-white mb-4">Languages</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['English', 'Urdu', 'Punjabi'].map((lang) => (
              <span
                key={lang}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
