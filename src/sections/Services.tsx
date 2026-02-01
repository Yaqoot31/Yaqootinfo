import { useEffect, useRef, useState } from 'react';
import { 
  ClipboardCheck, 
  Users, 
  Code2, 
  Smartphone, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const services = [
  {
    id: 1,
    icon: ClipboardCheck,
    title: 'Project & Product Management',
    shortDesc: 'End-to-end project delivery with Agile/Scrum methodology',
    fullDesc: 'As a professional IT Project Manager with over 6 years of experience, I excel in project and product management, ensuring quality and efficiency throughout the software development lifecycle. My expertise in implementing robust testing strategies and fostering collaboration among cross-functional teams enables me to deliver high-quality software solutions that meet both client expectations and industry standards.',
    features: [
      'Agile & Scrum project execution',
      'Sprint planning & retrospectives',
      'Stakeholder & client management',
      'Risk, scope & timeline management',
      'End-to-end project delivery',
    ],
    color: 'blue',
  },
  {
    id: 2,
    icon: Users,
    title: 'Software Quality Assurance',
    shortDesc: 'Comprehensive QA testing and defect management',
    fullDesc: 'As a seasoned SQA Engineer with years of experience, I am dedicated to ensuring software quality through meticulous testing, innovative problem-solving, and a strong commitment to delivering reliable and user-friendly solutions. My extensive background in quality assurance enables me to identify and address potential issues proactively.',
    features: [
      'Manual & automated testing',
      'Test case creation & execution',
      'Defect tracking & reporting',
      'Regression testing',
      'QA governance & best practices',
    ],
    color: 'cyan',
  },
  {
    id: 3,
    icon: Code2,
    title: 'Web Development',
    shortDesc: 'Modern web solutions with MERN & WordPress',
    fullDesc: 'With years of experience in full-stack development, I specialize in web development with WordPress and MERN stack. I lead a dedicated team of skilled professionals focused on excellence. By prioritizing quality and efficiency throughout the software development lifecycle, I implement effective testing strategies and foster collaboration among teams.',
    features: [
      'WordPress development',
      'MERN stack applications',
      'Responsive web design',
      'Frontend development (React, Next.js)',
      'API integration & development',
    ],
    color: 'green',
  },
  {
    id: 4,
    icon: Smartphone,
    title: 'Mobile App Development',
    shortDesc: 'Cross-platform apps with React Native & Flutter',
    fullDesc: 'As a freelancer, I provide tailored solutions that ensure innovative, high-quality applications for both web and mobile platforms. My team specializes in cross-platform mobile app development using React Native and Flutter, delivering native-like experiences with efficient code reuse.',
    features: [
      'React Native development',
      'Flutter applications',
      'Cross-platform solutions',
      'Mobile UI/UX design',
      'App store deployment',
    ],
    color: 'purple',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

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
      id="services"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="hidden sm:block absolute top-0 left-1/4 sm:w-96 sm:h-96 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="hidden sm:block absolute bottom-0 right-1/4 sm:w-72 sm:h-72 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-4">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions tailored to your project needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`glass-effect rounded-2xl p-6 sm:p-8 transition-all duration-700 hover:bg-white/10 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 rounded-xl bg-${service.color}-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <service.icon className={`w-7 h-7 text-${service.color}-400`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">{service.shortDesc}</p>
                </div>
              </div>

              {/* Description */}
              <div className={`overflow-hidden transition-all duration-300 ${expandedId === service.id ? 'max-h-96' : 'max-h-0'}`}>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {service.fullDesc}
                </p>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <CheckCircle2 className={`w-4 h-4 text-${service.color}-400 mt-0.5 flex-shrink-0`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Toggle Button */}
              <button
                onClick={() => setExpandedId(expandedId === service.id ? null : service.id)}
                className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${expandedId === service.id ? 'text-gray-400' : 'text-blue-400 group-hover:gap-3'}`}
              >
                <span>{expandedId === service.id ? 'Show Less' : 'Learn More'}</span>
                <ArrowRight className={`w-4 h-4 transition-transform ${expandedId === service.id ? 'rotate-90' : ''}`} />
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gray-400 mb-6">
            Need a custom solution? Let's discuss your project requirements.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
