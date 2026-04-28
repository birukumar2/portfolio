import { useState, useEffect } from 'react';
import { Mail, Phone, Github, Linkedin, Award, Briefcase } from 'lucide-react';
import HeroScene from './components/HeroScene';
import ParticleBackground from './components/ParticleBackground';
import CertificationCard from './components/CertificationCard';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);

      const sections = ['home', 'about', 'projects', 'skills', 'certifications', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const certifications = [
    { title: 'Oracle Certified Foundations Associate', org: 'Oracle', date: 'Aug 2025 – Aug 2027', id: '', skills: 'Valid till Aug 2027' },
    { title: 'Copado Essentials+', org: 'Copado', date: 'Feb 2026', id: '', skills: 'Certified' },
    { title: 'Copado AI', org: 'Copado', date: 'Feb 2026', id: '', skills: 'Certified' },
    { title: 'Artificial Intelligence Foundations', org: 'IBM', date: 'Dec 2025', id: '' },
    { title: 'C++ Training Completion Certificate', org: 'Spoken Tutorial, IIT Bombay', date: 'Dec 2025', id: '' },
    { title: 'Data Visualisation Job Simulation', org: 'Tata / Forage', date: 'Mar 2026', id: '' },
    { title: 'Cybersecurity Analyst Job Simulation', org: 'Tata / Forage', date: 'Aug 2025', id: '' },
    { title: 'IDE Bootcamp Certificate of Participation', org: 'Wadhwani Foundation', date: 'Apr 2026', id: '', skills: 'National Level' }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-xl z-40 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              BIRU
            </div>

            <div className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'certifications', label: 'Certifications' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-cyan-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-cyan-500/20">
            <div className="px-4 py-4 space-y-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'certifications', label: 'Certifications' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-2 text-gray-400 hover:text-cyan-400"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with 3D */}
      <section id="home" className="min-h-screen relative overflow-hidden pt-16">
        <ParticleBackground />
        <HeroScene />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="z-10 text-center space-y-8 px-4">
            <h1 className="text-6xl md:text-8xl font-bold">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                BIRU KUMAR
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              National Level Winner — IDE Bootcamp | B.Tech CSE | Aspiring AI/ML Engineer
            </p>
            <p className="text-lg text-gray-400">
              Buxar, Bihar
            </p>
            <button
              onClick={() => scrollToSection('about')}
              className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 font-semibold"
            >
              Explore My Work ↓
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-blue-900/10 to-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">About Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm Biru Kumar, a Computer Science Engineering student at Government Engineering College, Buxar (2025-2029).
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                National Level Winner at IDE Bootcamp Phase 2 (Top 5 out of 40+ teams, 170+ participants from 7 states), aspiring AI/ML Engineer with passion for building impactful solutions using AI, Blockchain, and Web Technologies.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Founder of OrganicMandi, a blockchain-powered agricultural supply chain platform. All Bihar Rank 6 for the startup pitched at Tech Miti '25, MIT Muzaffarpur. Selected for the prestigious Abdul Kalam Susandhi Fellowship Program.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Actively working on innovative projects combining AI, Blockchain, IoT, and Web Development to solve real-world problems.
              </p>

              <div className="flex flex-wrap gap-3 pt-6">
                <span className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-full text-sm">AI/ML Engineer</span>
                <span className="px-4 py-2 border border-blue-400 text-blue-400 rounded-full text-sm">Blockchain Dev</span>
                <span className="px-4 py-2 border border-purple-400 text-purple-400 rounded-full text-sm">Full Stack</span>
                <span className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-full text-sm">IoT Enthusiast</span>
                <span className="px-4 py-2 border border-blue-400 text-blue-400 rounded-full text-sm">Web Builder</span>
                <span className="px-4 py-2 border border-purple-400 text-purple-400 rounded-full text-sm">Startup Founder</span>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src="/ChatGPT_Image_Mar_28,_2026,_10_52_30_PM.png"
                alt="Biru Kumar"
                className="relative rounded-3xl w-full object-cover shadow-2xl"
              />
            </div>
          </div>

          {/* Education Cards */}
          <div className="mt-20 space-y-6">
            <h3 className="text-3xl font-bold text-cyan-400 mb-8">Education</h3>
            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
                <h4 className="text-xl font-bold text-cyan-400">B.Tech – Computer Science Engineering</h4>
                <p className="text-gray-400">Government Engineering College, Buxar | 2025–2029</p>
                <p className="text-gray-500 text-sm">Bihar Engineering University</p>
              </div>
              <div className="p-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
                <h4 className="text-xl font-bold text-cyan-400">Class XII – 85.8%</h4>
                <p className="text-gray-400">C.M.S.C. College, Darbhanga | 2025</p>
              </div>
              <div className="p-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
                <h4 className="text-xl font-bold text-cyan-400">Class X – 90% | School Topper – 1st Rank</h4>
                <p className="text-gray-400">High School Hulaspatti | 2023</p>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-cyan-400 mb-8">Work Experience</h3>
            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – EDC IIT Delhi</h4>
                <p className="text-gray-400 text-sm mb-3">Entrepreneurship Development Cell, IIT Delhi | Dec 2025 – Feb 2026</p>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>• Promoted IIT Delhi's tech fest across campus, driving student participation and awareness</li>
                  <li>• Coordinated outreach activities representing the event at GEC Buxar</li>
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – Careers360</h4>
                <p className="text-gray-400 text-sm mb-3">Oct 2025 – Dec 2025</p>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>• Promoted the platform and collected verified college reviews from students across campus</li>
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – GUESSS India 2025</h4>
                <p className="text-gray-400 text-sm mb-3">IIT Mandi | Sep 2025 – Dec 2025</p>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>• Promoted the GUESSS India 2025 entrepreneurship survey; engaged students, faculty and entrepreneurship cells</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-blue-900/10 to-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Projects</span>
          </h2>

          <div className="space-y-8">
            {/* Sahayak */}
            <div className="p-8 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
              <div className="flex items-start space-x-4">
                <Briefcase className="text-cyan-400 mt-1" size={32} />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">Sahayak – WhatsApp Health Assistant</h3>
                  <p className="text-gray-400 text-sm mb-3">Python, Flask, Twilio API, WhatsApp API | Apr 2026</p>
                  <ul className="space-y-2 text-gray-300 mb-4 text-sm">
                    <li>• Built a WhatsApp-based health chatbot for elderly patient care with medicine reminders, health check-ins, progress tracking and emergency alerts</li>
                    <li>• Implemented full patient onboarding flow, auto-scheduled medicine reminders using background threads, and 6-hourly health check-ins via Twilio</li>
                    <li>• Deployed on Railway with gunicorn; patient data persisted via JSON database</li>
                    <li className="font-semibold text-cyan-300">• Top 5 out of 40+ teams at IDE Bootcamp Phase 2, Edition 3 – National Level, NIT Patna (170+ participants, 7 states)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* OrganicMandi */}
            <div className="p-8 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg hover:border-purple-500/60 transition-all">
              <div className="flex items-start space-x-4">
                <Award className="text-purple-400 mt-1" size={32} />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-purple-400 mb-2">OrganicMandi – Blockchain Agricultural Supply Chain</h3>
                  <p className="text-gray-400 text-sm mb-3">Polygon Blockchain, IoT Sensors, Smart Contracts, QR Code, GPS, React.js | 2025</p>
                  <ul className="space-y-2 text-gray-300 mb-4 text-sm">
                    <li>• Designed a blockchain-powered transparent supply chain to eliminate middlemen and ensure fair farmer pricing</li>
                    <li>• Integrated IoT sensors and lab verification to permanently record crop data on the Polygon blockchain</li>
                    <li>• Built a QR code-based consumer verification system enabling farm-to-table food traceability</li>
                    <li>• Used smart contracts to automate quality checks, pricing, and supply chain stage updates</li>
                    <li className="font-semibold text-purple-300">• All Bihar Rank 6 – pitched at Tech Miti '25, MIT Muzaffarpur</li>
                  </ul>
                  <a href="https://organicmandi.store" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 font-semibold">
                    Visit Website →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-purple-900/10 to-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Technical Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Languages', skills: 'C, C++, Python, HTML, CSS' },
              { title: 'AI Tools', skills: 'Claude AI, Gemini, Manus AI, Queen AI, Bolt.new, Replit, ChatGPT' },
              { title: 'Hosting & Tools', skills: 'GitHub, Firebase, Netlify, Vercel, Railway, Twilio, Domain Management' },
              { title: 'Frameworks', skills: 'Flask, React.js (Basic), WhatsApp API, Telegram Bot API' },
              { title: 'Blockchain', skills: 'Polygon, Smart Contracts, QR Verification, IoT Integration' },
              { title: 'Office & Docs', skills: 'MS Word, MS Excel, MS PowerPoint, Overleaf (LaTeX)' },
              { title: 'Other', skills: 'AI-assisted Development, Website Building, Chatbot Deployment, Full Stack Basics' },
            ].map((skill, idx) => (
              <div key={idx} className="p-6 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">{skill.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{skill.skills}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-green-900/10 to-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">Certifications</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <CertificationCard key={idx} certification={cert} />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-yellow-900/10 to-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">Achievements</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'National Level Winner (Top 5) – IDE Bootcamp Phase 2, Edition 3, NIT Patna – 40+ teams, 170+ participants, 7 states (Apr 2026)',
              'All Bihar Rank 6 – OrganicMandi startup pitched at Tech Miti \'25, MIT Muzaffarpur',
              'Selected – Abdul Kalam Susandhi Fellowship Program',
              'BCECE Rank 339 | Bihar Free JEE Coaching – All Bihar Rank 28, 4th Division Rank',
              'Aakash Talent Hunt Exam – All Bihar Rank 33',
              'Class 10 School Topper – 1st Rank, High School Hulaspatti | 90%',
              'C Language Coding Competition – 1st Rank, Government Engineering College Buxar',
              'Dainik Jagran Pratibha Samman – Class XII Academic Excellence Award',
              'Hindustan Pratibha Samman – Class X Academic Excellence Award',
              'Essay Writing – Runner-Up (Intra College); Selected for Patna Divisional Round – Umang 2026',
              'Rangoli Competition – Runner-Up, Intra College Event',
            ].map((achievement, idx) => (
              <div key={idx} className="p-4 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30 rounded-lg hover:border-yellow-500/60 transition-all">
                <p className="text-yellow-300 font-semibold text-sm">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-blue-900/10 to-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Let's Connect</span>
          </h2>

          <div className="space-y-6">
            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <a
                href="mailto:birukumar0352@gmail.com"
                className="p-6 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" size={32} />
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-cyan-300 font-semibold">birukumar0352@gmail.com</p>
                  </div>
                </div>
              </a>

              <a
                href="tel:7779875162"
                className="p-6 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <Phone className="text-cyan-400 group-hover:scale-110 transition-transform" size={32} />
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-cyan-300 font-semibold">+91 7779875162</p>
                  </div>
                </div>
              </a>
            </div>

            {/* Quick Links */}
            <div className="grid md:grid-cols-2 gap-4 mb-8 text-center">
              <a
                href="https://organicmandi.store"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg hover:border-purple-500/60 text-purple-300 font-semibold"
              >
                organicmandi.store
              </a>
              <a
                href="https://github.com/birukumar2"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 text-cyan-300 font-semibold"
              >
                github.com/birukumar2
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/birukumar2"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-cyan-900/50 to-blue-900/50 border border-cyan-500/30 text-cyan-300 rounded-lg hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all flex items-center space-x-2"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/birukumar"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30 text-blue-300 rounded-lg hover:border-blue-500/60 hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center space-x-2"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/birukumar.05/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-pink-900/50 to-purple-900/50 border border-pink-500/30 text-pink-300 rounded-lg hover:border-pink-500/60 hover:shadow-lg hover:shadow-pink-500/20 transition-all flex items-center space-x-2"
              >
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <p className="text-center mt-16 text-gray-400">
            © 2026 Biru Kumar. All rights reserved. Made with AI precision.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
