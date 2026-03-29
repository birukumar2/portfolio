import { useState, useEffect } from 'react';
import { Mail, Phone, Github, Linkedin, Award, Briefcase, Code } from 'lucide-react';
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

      const sections = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];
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
    { title: 'Tata Data Visualisation Job Simulation', org: 'Forage', date: 'Mar 2026', id: 'QNTvS43kXsLRyWWKt' },
    { title: 'Copado Essentials+', org: 'Copado', date: 'Feb 2026', id: '060585', skills: 'Salesforce DevOps, Copado AI Agents' },
    { title: 'Copado AI', org: 'Copado', date: 'Feb 2026', id: '060538', skills: 'AI, Prompt Engineering' },
    { title: 'C++ Training Certificate', org: 'IIT Bombay / Spoken Tutorial', date: 'Dec 2025', id: '46432523AJ' },
    { title: 'Oracle Certified Foundations Associate', org: 'Oracle', date: 'Aug 2025–Aug 2027', id: '1023548780CI25AICFA', skills: 'Oracle Cloud, Data Management' },
    { title: 'Artificial Intelligence Foundations', org: 'IBM', date: 'Dec 2025', id: '' },
    { title: 'Artificial Intelligence Fundamentals', org: 'SkillUp Online', date: 'Dec 2025', id: '2c07594d140f4128b76b6fd8e7c2ff2f' },
    { title: 'Tata Cybersecurity Analyst Job Simulation', org: 'Forage', date: 'Aug 2025', id: 'HrLp7HWYFwtRwjryk' }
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
                { id: 'skills', label: 'Skills' },
                { id: 'projects', label: 'Projects' },
                { id: 'certifications', label: 'Certifications' },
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
                { id: 'skills', label: 'Skills' },
                { id: 'projects', label: 'Projects' },
                { id: 'certifications', label: 'Certifications' },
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
              CS Engineer | Blockchain | AI/ML | Cybersecurity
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
                I'm Biru Kumar, a Computer Science Engineering student at Government Engineering College, Buxar, pursuing my B.Tech degree (2025-2029).
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Passionate about Blockchain Technology, Cloud Computing, Cybersecurity, AI, and Machine Learning. As the founder of Organic Mandi, I leverage technology to solve real-world challenges in agricultural supply chains using blockchain and IoT.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Selected for the prestigious Abdul Kalam Susandhi Fellowship Program, I continuously expand my knowledge through hands-on projects, hackathons, and collaborative learning. Fluent in Hindi and English with strong technical communication skills.
              </p>

              <div className="flex flex-wrap gap-3 pt-6">
                <span className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-full text-sm">Blockchain Developer</span>
                <span className="px-4 py-2 border border-blue-400 text-blue-400 rounded-full text-sm">Supply Chain Solutions</span>
                <span className="px-4 py-2 border border-purple-400 text-purple-400 rounded-full text-sm">Web3 DApps</span>
                <span className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-full text-sm">IoT & Hardware</span>
                <span className="px-4 py-2 border border-blue-400 text-blue-400 rounded-full text-sm">Cloud & AI</span>
                <span className="px-4 py-2 border border-purple-400 text-purple-400 rounded-full text-sm">Cybersecurity</span>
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
                <h4 className="text-xl font-bold text-cyan-400">B.Tech in Computer Science & Engineering</h4>
                <p className="text-gray-400">Government Engineering College, Buxar (2025–2029, Ongoing)</p>
              </div>
              <div className="p-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
                <h4 className="text-xl font-bold text-cyan-400">Class XII (Science) – 85.8%</h4>
                <p className="text-gray-400">C.M. Science College, Darbhanga (Bihar Board)</p>
              </div>
              <div className="p-6 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
                <h4 className="text-xl font-bold text-cyan-400">Class X – 90%</h4>
                <p className="text-gray-400">High School, Hulaspatti (Bihar Board)</p>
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
              { title: 'Programming Languages', skills: 'C (Basic), Python, JavaScript/TypeScript, SQL' },
              { title: 'Blockchain & Web3', skills: 'Polygon Blockchain, Supply Chain Transparency Projects, Smart Contracts, Web3 DApps' },
              { title: 'Cloud & AI', skills: 'Oracle Cloud Infrastructure, Oracle Cloud 2025 Certified AI Foundations, Gemini for Google Workspace' },
              { title: 'Cybersecurity', skills: 'Network Security Basics, Ethical Hacking Concepts, Tata Cybersecurity Fundamentals, Cryptography Basics' },
              { title: 'Web Development', skills: 'React.js, Node.js, HTML5, CSS3, Tailwind CSS, REST APIs' },
              { title: 'IoT Solutions', skills: 'IoT Fundamentals, Sensor Integration, GPS & QR Code Systems, Arduino & Raspberry Pi' },
              { title: 'Data & Visualization', skills: 'Data Analysis, Python Libraries, Visualization Tools, Tata Data Visualisation Training' },
              { title: 'Database Management', skills: 'MySQL, PostgreSQL, MongoDB, Supabase, Database Design' },
              { title: 'Tools & Productivity', skills: 'GitHub, Google Workspace, MS Office, Figma, ChatGPT, Canva, Postman' },
            ].map((skill, idx) => (
              <div key={idx} className="p-6 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">{skill.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{skill.skills}</p>
              </div>
            ))}
          </div>

          {/* Tools */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-cyan-400 mb-8">Tools & Platforms</h3>
            <div className="flex flex-wrap gap-3">
              {['GitHub', 'VS Code', 'Google Workspace', 'MS Office', 'Figma', 'Canva', 'Postman', 'Jira', 'Notion', 'Slack', 'Linux Terminal', 'ChatGPT'].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-900/50 to-blue-900/50 border border-cyan-500/30 text-cyan-300 rounded-full text-sm hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 relative overflow-hidden bg-gradient-to-b from-black via-blue-900/10 to-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Projects & Experience</span>
          </h2>

          <div className="space-y-8">
            {/* Organic Mandi */}
            <div className="p-8 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg hover:border-cyan-500/60 transition-all">
              <div className="flex items-start space-x-4">
                <Briefcase className="text-cyan-400 mt-1" size={32} />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">Organic Mandi (Founder & Developer)</h3>
                  <p className="text-gray-300 mb-4">
                    Blockchain-based farm-to-consumer supply chain platform with IoT, QR codes, GPS, and Polygon Layer-2 solutions. Ensures transparency, fair pricing for farmers, and safe food for families.
                  </p>
                  <a href="https://organicmandi.store" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                    Visit Website →
                  </a>
                </div>
              </div>
            </div>

            {/* Smart India Hackathon */}
            <div className="p-8 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg hover:border-purple-500/60 transition-all">
              <div className="flex items-start space-x-4">
                <Award className="text-purple-400 mt-1" size={32} />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-purple-400 mb-2">Smart India Hackathon (Team Leader, 2025)</h3>
                  <p className="text-gray-300 mb-4">
                    Led team for "Blockchain-Based Supply Chain Transparency for Agricultural Produce". Designed prototype ensuring end-to-end traceability in agricultural products.
                  </p>
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <div className="mt-12">
              <h3 className="text-3xl font-bold text-cyan-400 mb-6">Work Experience</h3>
              <div className="space-y-4">
                <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                  <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – EDC IIT Delhi</h4>
                  <p className="text-gray-400 text-sm mb-3">Entrepreneurship Development Cell, IIT Delhi | Sep 2025 – Dec 2025</p>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Promoted IIT Delhi's tech fest across campus, driving student participation and awareness</li>
                    <li>• Coordinated outreach activities representing the event at GEC Buxar</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                  <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – Careers360</h4>
                  <p className="text-gray-400 text-sm mb-3">Oct 2025 – Dec 2025</p>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Promoted the Careers360 platform and collected verified college reviews from students</li>
                    <li>• Conducted campus-wide outreach through the Careers360 review portal</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                  <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – GUESSS India 2025</h4>
                  <p className="text-gray-400 text-sm mb-3">IIT Mandi | Dec 2025 – Feb 2026</p>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Promoted the GUESSS India 2025 entrepreneurship survey to boost student participation</li>
                    <li>• Engaged with students, faculty, and entrepreneurship cells for awareness and outreach</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all">
                  <h4 className="text-xl font-bold text-cyan-300 mb-1">Campus Ambassador – Anthrasync Solutions Pvt. Ltd.</h4>
                  <p className="text-gray-400 text-sm mb-3">Oct 2025 – Mar 2026</p>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Promoted AI-powered real-time learning platform within campus networks</li>
                    <li>• Led outreach campaigns and facilitated expert-led sessions</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-12">
              <h3 className="text-3xl font-bold text-cyan-400 mb-6">Achievements & Awards</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Selected for Abdul Kalam Susandhi Fellowship Program',
                  'Bihar Free JEE Coaching - All Bihar Rank 28',
                  'Akash Talent Hunt Exam - All Bihar Rank 33',
                  'BCECE Rank - 339',
                  'Class 10th School Topper - 1st Rank',
                  'Dainik Jagran Pratibha Samman Award',
                  'Hindustan Pratibha Samman Award',
                  'Vidyadhan Scholarship (since Class 11)',
                ].map((achievement, idx) => (
                  <div key={idx} className="p-4 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30 rounded-lg hover:border-yellow-500/60 transition-all">
                    <p className="text-yellow-300 font-semibold text-sm">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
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
            <span className="bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">Licenses & Certifications</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <CertificationCard key={idx} certification={cert} />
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
                href="https://www.linkedin.com/in/birukumar/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30 text-blue-300 rounded-lg hover:border-blue-500/60 hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center space-x-2"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/knight__450/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-pink-900/50 to-purple-900/50 border border-pink-500/30 text-pink-300 rounded-lg hover:border-pink-500/60 hover:shadow-lg hover:shadow-pink-500/20 transition-all flex items-center space-x-2"
              >
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <p className="text-center mt-16 text-gray-400">
            © 2026 Biru Kumar. All rights reserved. Made with 3D precision.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
