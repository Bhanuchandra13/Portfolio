import React, { useState, useEffect } from 'react';
import './App.scss';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Dark mode toggle
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Mobile menu toggle
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  // Apply dark mode class to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  return (
    <div className={`App ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>Bhanuchandra</h2>
          </div>
          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <a href="#home" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            </li>
            <li className="nav-item">
              <a href="#projects" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            </li>
          </ul>
          <div className="nav-controls">
            <button className="theme-toggle" onClick={toggleDarkMode} aria-label="Toggle dark mode">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle mobile menu">
              <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Bhanuchandra</span>
            </h1>
            <h2 className="hero-subtitle">Full Stack Developer</h2>
            <p className="hero-description">
              I create beautiful, responsive websites and applications that provide exceptional user experiences.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="/images/profile/my pic.jpeg" 
              alt="Bhanuchandra - Full Stack Developer"
              className="hero-photo"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate full-stack developer with 5+ years of experience creating 
                digital solutions that make a difference. I love turning complex problems 
                into simple, beautiful designs.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open source projects, or enjoying a good cup of coffee.
              </p>
              <div className="skills">
                <h3>Skills</h3>
                <div className="skills-grid">
                  <div className="skill-item">React</div>
                  <div className="skill-item">Node.js</div>
                  <div className="skill-item">JavaScript</div>
                  <div className="skill-item">Python</div>
                  <div className="skill-item">MongoDB</div>
                  <div className="skill-item">PostgreSQL</div>
                  <div className="skill-item">AWS</div>
                  <div className="skill-item">Docker</div>
                </div>
              </div>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <h3>50+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>5+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>100+</h3>
                <p>Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <img 
                  src="/images/projects/ecommerce-screenshot.jpg" 
                  alt="E-Commerce Platform Screenshot"
                  className="project-screenshot"
                />
              </div>
              <div className="project-content">
                <h3>E-Commerce Platform</h3>
                <p>A full-stack e-commerce solution built with React, Node.js, and MongoDB.</p>
                <div className="project-tech">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
                <div className="project-links">
                  <a href="https://example-ecommerce.com" className="btn btn-small" target="_blank" rel="noopener noreferrer">Live Demo</a>
                  <a href="https://github.com/username/ecommerce-platform" className="btn btn-small btn-outline" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <img 
                  src="/images/projects/taskapp-screenshot.jpg" 
                  alt="Task Management App Screenshot"
                  className="project-screenshot"
                />
              </div>
              <div className="project-content">
                <h3>Task Management App</h3>
                <p>A collaborative task management application with real-time updates.</p>
                <div className="project-tech">
                  <span>Vue.js</span>
                  <span>Express</span>
                  <span>Socket.io</span>
                </div>
                <div className="project-links">
                  <a href="https://example-taskapp.com" className="btn btn-small" target="_blank" rel="noopener noreferrer">Live Demo</a>
                  <a href="https://github.com/username/task-management" className="btn btn-small btn-outline" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <img 
                  src="/images/projects/weather-screenshot.jpg" 
                  alt="Weather Dashboard Screenshot"
                  className="project-screenshot"
                />
              </div>
              <div className="project-content">
                <h3>Weather Dashboard</h3>
                <p>A responsive weather dashboard with location-based forecasts.</p>
                <div className="project-tech">
                  <span>React</span>
                  <span>API Integration</span>
                  <span>Chart.js</span>
                </div>
                <div className="project-links">
                  <a href="https://example-weather.com" className="btn btn-small" target="_blank" rel="noopener noreferrer">Live Demo</a>
                  <a href="https://github.com/username/weather-dashboard" className="btn btn-small btn-outline" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Let's work together!</h3>
              <p>
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Email:</strong> bhanuchandra1044@gmail.com
                </div>
                <div className="contact-item">
                  <strong>Phone:</strong> +91 8096553819
                </div>
                <div className="contact-item">
                  <strong>Location:</strong> Hyderabad, India
                </div>
              </div>
              <div className="social-links">
                <a href="https://linkedin.com/in/johndoe" className="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/johndoe" className="social-link" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://twitter.com/johndoe" className="social-link" target="_blank" rel="noopener noreferrer">Twitter</a>
              </div>
            </div>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Your Email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="subject"
                    placeholder="Subject" 
                    value={formData.subject}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <textarea 
                    name="message"
                    placeholder="Your Message" 
                    rows="5" 
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Bhanuchandra. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;