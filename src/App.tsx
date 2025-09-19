import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, Download, Code, Database, Globe, Award, Briefcase, GraduationCap, User, FolderOpen, Star, ExternalLink, Calendar, CheckCircle } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'education', 'experience', 'certifications', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const skills = [
    { name: 'Python', level: 90, icon: '🐍' },
    { name: 'C/C++', level: 85, icon: '⚡' },
    { name: 'Java', level: 80, icon: '☕' },
    { name: 'JavaScript', level: 88, icon: '🚀' },
    { name: 'HTML/CSS', level: 95, icon: '🎨' },
    { name: 'PHP', level: 75, icon: '🔧' },
    { name: 'SQL/DBMS', level: 82, icon: '🗄️' },
    { name: 'Web Development', level: 90, icon: '🌐' },
  ];

  const projects = [
    {
      title: 'Interactive Dashboard in Power BI',
      description: 'Comprehensive business intelligence dashboards with real-time data analysis and interactive visualizations for better decision making.',
      tech: ['Power BI', 'SQL', 'Data Analysis', 'Business Intelligence'],
      icon: <Database className="w-8 h-8" />,
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'Traffic Management using ML',
      description: 'Machine learning solution for optimizing traffic flow and reducing congestion in urban areas using computer vision and predictive algorithms.',
      tech: ['Python', 'Machine Learning', 'OpenCV', 'TensorFlow', 'Computer Vision'],
      icon: <Code className="w-8 h-8" />,
      image: 'https://images.pexels.com/photos/2882566/pexels-photo-2882566.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'POS Software with React',
      description: 'Full-featured Point of Sale system with inventory management, sales tracking, reporting capabilities, and modern user interface.',
      tech: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'REST API'],
      icon: <Globe className="w-8 h-8" />,
      image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  const certifications = [
    {
      title: 'Google Digital Marketing & E-commerce',
      provider: 'Coursera',
      date: '2024',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=300',
      skills: ['Digital Marketing', 'E-commerce', 'Analytics']
    },
    {
      title: 'Google Business Intelligence',
      provider: 'Coursera',
      date: '2024',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=300',
      skills: ['Business Intelligence', 'Data Analysis', 'Reporting']
    },
    {
      title: 'Google Cybersecurity',
      provider: 'Coursera',
      date: '2024',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=300',
      skills: ['Cybersecurity', 'Network Security', 'Risk Management']
    },
    {
      title: 'Agile Leadership',
      provider: 'Coursera',
      date: '2024',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
      skills: ['Leadership', 'Agile Methodology', 'Team Management']
    },
    {
      title: 'Computer Network',
      provider: 'NPTEL',
      date: '2023',
      image: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=300',
      skills: ['Networking', 'Protocols', 'Infrastructure']
    },
    {
      title: 'Soft Skills',
      provider: 'NPTEL',
      date: '2023',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
      skills: ['Communication', 'Leadership', 'Teamwork']
    }
  ];

  const achievements = [
    'Paper Publication',
    'Department Chairman',
    'Competitive Achievements',
    'Professional Service Director at Rotaract',
    'Best Student Award'
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        activeSection !== 'home' ? 'bg-black/95 backdrop-blur-md border-b border-yellow-400/20' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className={`text-2xl font-bold transition-colors duration-300 ${
              activeSection !== 'home' ? 'text-yellow-400' : 'text-yellow-400'
            }`}>
              Thabrez Ali
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Education', 'Experience', 'Certifications', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-all duration-300 hover:scale-105 ${
                    activeSection === item.toLowerCase()
                      ? 'text-yellow-400 font-semibold'
                      : 'text-white/90 hover:text-yellow-400'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-yellow-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-yellow-400/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['Home', 'About', 'Skills', 'Education', 'Experience', 'Certifications', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-white hover:text-yellow-400 hover:bg-yellow-400/10 rounded-md transition-all duration-200"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400/10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-yellow-400/10 rounded-full animate-pulse delay-500"></div>
          <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-yellow-400/10 rounded-full animate-bounce delay-1500"></div>
        </div>

        <div className={`relative z-10 text-center px-4 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="mb-8">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-5xl font-bold text-black shadow-2xl animate-pulse">
              TA
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
            J THABREZ ALI
          </h1>
          <p className="text-2xl md:text-3xl text-yellow-400 mb-2 font-light">
            B.Sc Information System Management
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Innovative developer passionate about technology, cybersecurity, and creating impactful solutions
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button 
              onClick={() => scrollToSection('about')}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Explore My Work
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 rounded-full font-semibold transform transition-all duration-300 hover:scale-105"
            >
              Get in Touch
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-gray-300">
            <div className="flex items-center">
              <Phone className="w-5 h-5 mr-2 text-yellow-400" />
              <span>9952164830</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 mr-2 text-yellow-400" />
              <span>alithabrez07@gmail.com</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-yellow-400" />
              <span>Coimbatore, Tamil Nadu</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <User className="w-10 h-10 mr-4 text-yellow-400" />
              About Me
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xl text-gray-300 leading-relaxed">
                I'm a passionate technology enthusiast and innovative problem solver who thrives on challenges and continuous learning. Currently pursuing B.Sc in Information System Management with an impressive 8.2 CGPA.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                My expertise spans across programming, cybersecurity, web development, and business intelligence. I believe in creating solutions that make a real difference in people's lives.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-6 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
                  <div className="text-3xl font-bold text-yellow-400">8.2</div>
                  <div className="text-sm text-gray-400">Current CGPA</div>
                </div>
                <div className="text-center p-6 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
                  <div className="text-3xl font-bold text-yellow-400">6+</div>
                  <div className="text-sm text-gray-400">Certifications</div>
                </div>
                <div className="text-center p-6 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
                  <div className="text-3xl font-bold text-yellow-400">3+</div>
                  <div className="text-sm text-gray-400">Major Projects</div>
                </div>
                <div className="text-center p-6 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
                  <div className="text-3xl font-bold text-yellow-400">5+</div>
                  <div className="text-sm text-gray-400">Achievements</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl p-8 border border-yellow-400/30">
                <h3 className="text-2xl font-bold mb-6 text-yellow-400">Key Highlights</h3>
                <ul className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <Code className="w-10 h-10 mr-4 text-yellow-400" />
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div key={skill.name} className="bg-gray-900 rounded-xl p-6 border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="text-4xl mb-4">{skill.icon}</div>
                  <h3 className="font-semibold text-white mb-2">{skill.name}</h3>
                  <div className="text-yellow-400 font-bold text-lg">{skill.level}%</div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-white mb-8">Other Expertise</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Business Intelligence', 'Data Analysis', 'Project Management', 'Team Leadership', 'Event Organization'].map((skill) => (
                <span key={skill} className="bg-yellow-400 text-black px-6 py-3 rounded-full font-medium hover:bg-yellow-500 transform hover:scale-105 transition-all duration-300">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <GraduationCap className="w-10 h-10 mr-4 text-yellow-400" />
              Education
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="space-y-8">
            <div className="bg-black/50 rounded-xl p-8 border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">B.Sc Information System Management</h3>
                  <p className="text-lg text-yellow-400 font-semibold mb-2">Sri Krishna Arts And Science College</p>
                  <p className="text-gray-400">2023 - 2026</p>
                </div>
                <div className="text-right mt-4 md:mt-0">
                  <div className="text-4xl font-bold text-yellow-400">8.2</div>
                  <div className="text-gray-400">CGPA</div>
                </div>
              </div>
            </div>

            <div className="bg-black/50 rounded-xl p-8 border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">HSSC Completion</h3>
                  <p className="text-lg text-yellow-400 font-semibold mb-2">Mani Hr. Sec. School</p>
                  <p className="text-gray-400">2022 - 2023</p>
                </div>
                <div className="text-right mt-4 md:mt-0">
                  <div className="text-4xl font-bold text-yellow-400">89%</div>
                  <div className="text-gray-400">Percentage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <Briefcase className="w-10 h-10 mr-4 text-yellow-400" />
              Work Experience
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="bg-gray-900 rounded-xl p-8 border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-black" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">IT Support Intern</h3>
                <p className="text-yellow-400 font-semibold mb-2">Virtual Guru Edutech Limited, Coimbatore</p>
                <p className="text-gray-400 mb-4 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  One Month Duration
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Gained hands-on experience in technical troubleshooting, system maintenance, and customer service 
                  in an educational technology environment. Worked with various IT systems and provided technical support 
                  to enhance operational efficiency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <Award className="w-10 h-10 mr-4 text-yellow-400" />
              Certifications
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-black/50 rounded-xl overflow-hidden border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                  <p className="text-yellow-400 font-semibold mb-2">{cert.provider}</p>
                  <p className="text-gray-400 mb-4 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {cert.date}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <FolderOpen className="w-10 h-10 mr-4 text-yellow-400" />
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-900 rounded-xl overflow-hidden border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center text-black mr-4">
                      {project.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
              <Mail className="w-10 h-10 mr-4 text-yellow-400" />
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
            <p className="text-xl text-gray-300 mt-6 max-w-2xl mx-auto">
              Ready to collaborate on exciting projects or discuss opportunities? Let's connect!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105">
              <Phone className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-semibold mb-2 text-white">Phone</h3>
              <p className="text-gray-300">+91 9952164830</p>
            </div>

            <div className="text-center p-8 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105">
              <Mail className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-semibold mb-2 text-white">Email</h3>
              <p className="text-gray-300">alithabrez07@gmail.com</p>
            </div>

            <div className="text-center p-8 bg-black/50 rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-semibold mb-2 text-white">Location</h3>
              <p className="text-gray-300">Coimbatore, Tamil Nadu</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="flex justify-center space-x-6">
              <a href="https://github.com/Thabrez-Ali" className="w-14 h-14 bg-yellow-400/20 hover:bg-yellow-400 text-yellow-400 hover:text-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Github className="w-6 h-6" />
              </a>
              
              <a href="mailto:alithabrez07@gmail.com" className="w-14 h-14 bg-yellow-400/20 hover:bg-yellow-400 text-yellow-400 hover:text-black rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-400/20 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Thabrez Ali J. Crafted with passion using React & TypeScript.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;