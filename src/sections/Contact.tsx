import { useEffect, useRef, useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Instagram, 
  MessageCircle,
  Send,
  Copy,
  Check
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'coders31official@gmail.com',
    href: 'mailto:coders31official@gmail.com',
    color: 'blue',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+92 312 6406045',
    href: 'tel:+923126406045',
    color: 'green',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Islamabad, Pakistan',
    href: '#',
    color: 'purple',
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Yaqoot Nawab',
    href: 'https://www.linkedin.com/in/yaqoot-nawab-3a781117b/',
    color: 'blue',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Yaqoot31',
    href: 'https://github.com/Yaqoot31',
    color: 'gray',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@yaqoot_itpm',
    href: 'https://www.instagram.com/yaqoot_itpm/',
    color: 'pink',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Message Me',
    href: 'https://wa.me/923126406045',
    color: 'green',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');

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

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setDialogMessage(`${label} copied to clipboard!`);
      setShowDialog(true);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      setDialogMessage('Failed to copy. Please try again.');
      setShowDialog(true);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-[#080b14] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Let's Work <span className="text-gradient">Together</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear from you. Reach out and let's create something amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className={`space-y-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="glass-effect rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-3 sm:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-${item.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                      <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 text-${item.color}-400`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <a 
                        href={item.href}
                        className="text-white font-medium hover:text-blue-400 transition-colors break-words block"
                      >
                        {item.value}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopy(item.value, item.label)}
                      className="p-1 sm:p-2 rounded-lg hover:bg-white/10 transition-colors"
                      title="Copy"
                    >
                      {copiedField === item.label ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
              <div className="glass-effect rounded-2xl p-4 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-6">Connect With Me</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-${social.color}-500/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <social.icon className={`w-4 h-4 sm:w-5 sm:h-5 text-${social.color}-400`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{social.label}</p>
                      <p className="text-xs text-gray-500">{social.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="glass-effect rounded-2xl p-4 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-6">Send Me a Message</h3>
              
              <form 
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDialogMessage('Thank you for your message! I will get back to you soon.');
                  setShowDialog(true);
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Your Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="Project Inquiry"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm sm:text-base font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-[#0f1420] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Notification</DialogTitle>
            <DialogDescription className="text-gray-400">
              {dialogMessage}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
}
