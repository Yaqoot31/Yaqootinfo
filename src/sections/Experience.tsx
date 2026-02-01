import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'IT Project Manager / Product Manager',
    company: 'DoceHero',
    location: 'Remote, Contract',
    period: 'May 2021 – Present',
    type: 'Current',
    description: 'Leading end-to-end delivery of web and SaaS projects for international clients with focus on quality and timely delivery.',
    achievements: [
      'Led 10+ web and SaaS projects with 95% on-time delivery and zero critical post-launch failures',
      'Managed cross-functional teams of 8–15 members across QA, Development, and Design',
      'Identified and tracked 500+ defects, reducing production bugs by over 40%',
      'Coordinated with stakeholders across Germany, UK, USA, and UAE',
    ],
  },
  {
    id: 2,
    role: 'SQA Engineer → Associate Project Lead',
    company: 'TechX Solutions',
    location: 'Islamabad, Pakistan',
    period: 'Jan 2019 – Apr 2021',
    type: 'Past',
    description: 'Transitioned from QA role into project coordination and delivery leadership, strengthening client relationships.',
    achievements: [
      'Managed sprint coordination, task delegation, and progress tracking',
      'Reported and tracked 500+ defects, driving measurable quality improvements',
      'Supported roadmap discussions and release planning with senior stakeholders',
      'Strengthened client trust through clear reporting and communication',
    ],
  },
  {
    id: 3,
    role: 'SQA Intern → Team Lead',
    company: 'Virtual House | Mindbridge | Codersbrain',
    location: 'Lahore, Pakistan',
    period: '2016 – 2019',
    type: 'Past',
    description: 'Started career in software quality assurance and grew into team leadership roles across multiple organizations.',
    achievements: [
      'Assisted in manual and automated testing of web applications',
      'Created comprehensive test cases and performed regression testing',
      'Progressed from intern to team lead through consistent performance',
      'Gained expertise in SDLC and QA governance frameworks',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
      id="experience"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            Work Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My Professional <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A track record of delivering excellence across diverse industries and international markets
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-cyan-500/50 to-blue-500/50 hidden md:block" />

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-[#080b14] hidden md:block z-10" />

                <div className={`md:grid md:grid-cols-2 md:gap-8 ${index % 2 === 0 ? '' : 'md:direction-rtl'}`}>
                  {/* Card */}
                  <div className={`${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:col-start-2'}`}>
                    <div 
                      className="glass-effect rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                      onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            {exp.type === 'Current' && (
                              <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                                Current
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-cyan-400 font-medium">{exp.company}</span>
                          </div>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-sm mb-4">{exp.description}</p>

                      {/* Achievements */}
                      <div className={`space-y-2 overflow-hidden transition-all duration-300 ${expandedId === exp.id ? 'max-h-96' : 'max-h-0'}`}>
                        <div className="pt-4 border-t border-white/10">
                          <h4 className="text-sm font-semibold text-white mb-3">Key Achievements:</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                                <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Expand/Collapse Indicator */}
                      <div className="flex items-center gap-2 mt-4 text-sm text-blue-400">
                        <span>{expandedId === exp.id ? 'Show Less' : 'Show More'}</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
