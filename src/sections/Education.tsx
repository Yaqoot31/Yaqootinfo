import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const education = [
  {
    id: 1,
    degree: 'BS in Software Engineering',
    institution: 'Virtual University',
    location: 'Lahore, Pakistan',
    period: '2018 – 2021',
    description: 'Comprehensive education in software development, project management, and system design fundamentals.',
    highlights: [
      'Gained strong foundation in software development lifecycle',
      'Studied project management methodologies',
      'Developed problem-solving and analytical skills',
    ],
  },
  {
    id: 2,
    degree: 'Diploma in IT & Management',
    institution: 'National College of IT',
    location: 'Lahore, Pakistan',
    period: '2019 – 2021',
    description: 'Specialized diploma combining technical IT skills with management principles.',
    highlights: [
      'Learned IT infrastructure and management',
      'Developed leadership and communication skills',
      'Gained practical experience in team coordination',
    ],
  },
];

const certifications = [
  {
    title: 'Agile & Scrum Certification',
    issuer: 'Professional Training',
    year: '2020',
  },
  {
    title: 'Project Management Professional',
    issuer: 'Industry Experience',
    year: '2021',
  },
  {
    title: 'Quality Assurance Specialist',
    issuer: 'Professional Development',
    year: '2019',
  },
];

export default function Education() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-4">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Academic <span className="text-gradient">Background</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A strong educational foundation supporting professional excellence
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education Cards */}
          <div className="lg:col-span-2 space-y-6">
            {education.map((edu, index) => (
              <div
                key={edu.id}
                className={`glass-effect rounded-2xl p-6 sm:p-8 transition-all duration-700 hover:bg-white/10 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-blue-400" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-cyan-400 font-medium">{edu.institution}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-500" />
                      <div className="flex items-center gap-1 text-gray-400 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4">{edu.description}</p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <BookOpen className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-400">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Sidebar */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="glass-effect rounded-2xl p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Certifications</h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300"
                  >
                    <h4 className="text-sm font-semibold text-white mb-1">{cert.title}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">{cert.issuer}</span>
                      <span className="text-xs text-cyan-400">{cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="text-sm font-semibold text-white mb-3">Continuous Learning</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Committed to ongoing professional development through online courses, 
                  workshops, and industry certifications to stay current with evolving 
                  project management practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
