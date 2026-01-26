<template>
  <div class="portfolio-wrapper" :class="{ 'dark-mode': isDarkMode }">
    <nav :class="{ scrolled: isScrolled }">
      <div class="nav-container">
        <div class="nav-brand">Muhoho Jeremy</div>
        <div class="nav-right">
          <ul class="nav-links">
            <li v-for="section in sections" :key="section.id">
              <a
                @click="scrollToSection(section.id)"
                :class="{ active: activeSection === section.id }"
              >
                {{ section.name }}
              </a>
            </li>
          </ul>
          <button class="theme-toggle" @click="toggleDarkMode">
            <svg v-if="isDarkMode" class="theme-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
            <svg v-else class="theme-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>

    <section id="hero" class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1>Software Engineer</h1>
          <p class="subtitle">Building scalable cloud infrastructure and modern web applications</p>
          <div class="hero-meta">
            <span>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Nyeri, Kenya
            </span>
            <span>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              6+ Years Experience
            </span>
          </div>
          <button class="btn-primary" @click="scrollToSection('contact')">Get In Touch</button>
        </div>
        <div class="hero-cards">
          <div class="hero-card">
            <svg class="hero-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
            </svg>
            <h3>Cloud Native</h3>
            <p>AWS & Kubernetes Expert</p>
          </div>
          <div class="hero-card">
            <svg class="hero-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
            </svg>
            <h3>Full Stack</h3>
            <p>Vue.js, Laravel & Angular</p>
          </div>
          <div class="hero-card">
            <svg class="hero-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
            </svg>
            <h3>DevOps</h3>
            <p>CI/CD & Infrastructure as Code</p>
          </div>
          <div class="hero-card">
            <svg class="hero-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
            </svg>
            <h3>Microservices</h3>
            <p>Distributed Systems Architecture</p>
          </div>
        </div>
      </div>
    </section>

    <section id="about">
      <h2 class="section-title">About Me</h2>
      <div class="about-content">
        <p>Experienced Software Engineer specializing in cloud-native applications and modern web development. With over 6 years of professional experience, I've built and deployed scalable solutions using cutting-edge technologies across the full stack.</p>
        <p>My expertise spans from architecting microservices on AWS and Kubernetes to developing responsive frontends with Vue.js and Angular. I'm passionate about infrastructure as code, CI/CD automation, and building systems that are both robust and maintainable.</p>
      </div>
    </section>

    <section id="education">
      <h2 class="section-title">Education</h2>
      <div class="education-card">
        <img src="https://mku.ac.ke/wp-content/uploads/2021/03/Mount-Kenya-University-Logo.png" alt="Mount Kenya University" class="education-logo">
        <div class="education-info">
          <h3>Mount Kenya University - MKU</h3>
          <p>Bachelor's Degree, Bachelor of Business Information Technology</p>
        </div>
      </div>
    </section>

    <section id="experience">
      <h2 class="section-title">Experience</h2>
      <div class="timeline">
        <div class="timeline-item" v-for="job in experience" :key="job.id">
          <div class="timeline-header">
            <div>
              <div class="company">{{ job.company }}</div>
              <h3>{{ job.title }}</h3>
            </div>
          </div>
          <div class="timeline-meta">
            {{ job.period }} • {{ job.location }}
          </div>
          <div class="timeline-description">
            {{ job.description }}
          </div>
          <div class="timeline-skills">
            <span class="skill-tag" v-for="skill in job.skills" :key="skill">{{ skill }}</span>
          </div>
        </div>
      </div>
    </section>

    <section id="projects">
      <h2 class="section-title">Featured Project</h2>
      <div class="project-card">
        <div class="project-header">
          <h3>Springboot Microservices</h3>
          <div class="project-meta">Apr 2024 - Present • GRIFFIN Global Technologies, LLC</div>
        </div>
        <div class="project-description">
          Currently working on a microservices-based project with a focus on decoupling components, enabling individual scalability, and enhancing system resilience. The project leverages various AWS services, including ECS, SNS, and SQS, to ensure efficient deployment and communication across services. Using Terraform to build and manage the infrastructure, and GitHub Actions for seamless CI/CD automation. Initiated this personal project to apply my experience while exploring new tools and techniques, and it has been an exciting opportunity for both learning and growth.
        </div>
        <div class="timeline-skills">
          <span class="skill-tag">Kotlin</span>
          <span class="skill-tag">Spring Boot</span>
          <span class="skill-tag">AWS ECS</span>
          <span class="skill-tag">AWS SNS</span>
          <span class="skill-tag">AWS SQS</span>
          <span class="skill-tag">Terraform</span>
          <span class="skill-tag">GitHub Actions</span>
        </div>
      </div>
    </section>

    <section id="skills">
      <h2 class="section-title">Skills & Technologies</h2>
      <div class="skills-grid">
        <div class="skill-category">
          <h3>
            <svg class="skill-category-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
            </svg>
            Cloud & Infrastructure
          </h3>
          <div class="skill-list">
            <div class="skill-item">AWS (EKS, ECS, EC2, S3, RDS)</div>
            <div class="skill-item">Kubernetes</div>
            <div class="skill-item">CloudFront</div>
            <div class="skill-item">API Gateway</div>
            <div class="skill-item">Elastic Load Balancing</div>
            <div class="skill-item">AWS Lightsail</div>
            <div class="skill-item">AWS Networking</div>
          </div>
        </div>
        <div class="skill-category">
          <h3>
            <svg class="skill-category-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
            </svg>
            Frontend Development
          </h3>
          <div class="skill-list">
            <div class="skill-item">Vue.js</div>
            <div class="skill-item">Angular</div>
            <div class="skill-item">JavaScript/TypeScript</div>
            <div class="skill-item">HTML/CSS</div>
            <div class="skill-item">Responsive Design</div>
          </div>
        </div>
        <div class="skill-category">
          <h3>
            <svg class="skill-category-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/>
            </svg>
            Backend Development
          </h3>
          <div class="skill-list">
            <div class="skill-item">PHP/Laravel</div>
            <div class="skill-item">Python</div>
            <div class="skill-item">RESTful APIs</div>
            <div class="skill-item">Microservices</div>
            <div class="skill-item">ETL Pipelines</div>
          </div>
        </div>
        <div class="skill-category">
          <h3>
            <svg class="skill-category-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            DevOps & Tools
          </h3>
          <div class="skill-list">
            <div class="skill-item">CI/CD</div>
            <div class="skill-item">Terraform</div>
            <div class="skill-item">Docker</div>
            <div class="skill-item">Git</div>
            <div class="skill-item">GitHub Actions</div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact">
      <h2 class="section-title">Get In Touch</h2>
      <div class="contact-content">
        <h3>Let's Work Together</h3>
        <p>I'm always interested in hearing about new projects and opportunities.</p>
        <div class="contact-info">
          <div class="contact-item">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span>Nyeri, Kenya</span>
          </div>
        </div>
        <button class="btn-primary" @click="openEmail">Send Message</button>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Muhoho Jeremy',
  data() {
    return {
      isDarkMode: false,
      isScrolled: false,
      activeSection: 'hero',
      sections: [
        { id: 'about', name: 'About' },
        { id: 'education', name: 'Education' },
        { id: 'experience', name: 'Experience' },
        { id: 'projects', name: 'Projects' },
        { id: 'skills', name: 'Skills' },
        { id: 'contact', name: 'Contact' }
      ],
      experience: [
        {
          id: 1,
          title: 'Software Engineer',
          company: 'GRIFFIN Global Technologies, LLC',
          period: 'Feb 2024 - Present',
          location: 'Nyeri, Kenya • On-site',
          description: 'Building and deploying microservices-based applications on AWS infrastructure. Architecting scalable solutions using Kubernetes, implementing CI/CD pipelines, and managing cloud resources with Terraform.',
          skills: ['Kubernetes', 'Python', 'AWS EKS', 'Terraform', 'CI/CD']
        },
        {
          id: 2,
          title: 'Software Developer',
          company: 'TheJitu.com',
          period: 'Apr 2022 - Present',
          location: 'Nyeri, Kenya • On-site',
          description: 'THE Jitu brings dedicated remote software engineers from Kenya to the world, providing reliability and adaptability across business challenges to empower IT teams. Developing full-stack applications with modern frameworks and cloud technologies.',
          skills: ['DevOps', 'CakePHP', 'Vue.js', 'AWS', 'Laravel']
        },
        {
          id: 3,
          title: 'Back End Developer',
          company: 'Solutech Limited',
          period: 'Nov 2021 - Apr 2022',
          location: 'Nairobi, Kenya',
          description: 'Working with a great team on Africa\'s preferred Sales Force Automation Partner. Solving Africa\'s informal retail and supply chain challenges with the power of retail intelligence.',
          skills: ['Laravel', 'Git', 'PHP', 'AWS']
        },
        {
          id: 4,
          title: 'Software Engineer',
          company: 'Electronic card services',
          period: 'Feb 2019 - Mar 2021',
          location: 'Kenya',
          description: 'Developed full-stack solutions for electronic card management systems. Built scalable backend services and modern frontend applications.',
          skills: ['Java', 'Git', 'Angular', 'SQL']
        },
        {
          id: 5,
          title: 'Software Engineer',
          company: 'kaziflow and Freelance',
          period: 'Jan 2018 - Apr 2022',
          location: 'Kenya • On-site',
          description: 'Kaziflow was a startup aimed at streamlining task management for academic writers by addressing inefficiencies. The platform allowed employers to assign tasks to employees, who could work on multiple papers.',
          skills: ['SQL', 'PHP', 'Laravel']
        }
      ]
    };
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
    this.handleScroll();

    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme !== null) {
      this.isDarkMode = savedTheme === 'true';
    } else if (prefersDark) {
      this.isDarkMode = true;
    }
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 50;

      const sections = ['hero', 'about', 'education', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            this.activeSection = section;
            break;
          }
        }
      }
    },
    scrollToSection(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    },
    openEmail() {
      window.location.href = 'mailto:your.email@example.com';
    },
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem('darkMode', this.isDarkMode);
    }
  }
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.portfolio-wrapper {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #1e293b;
}

/* Navigation */
nav {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  z-index: 1000;
  border-bottom: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

nav.scrolled {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  text-decoration: none;
  color: #64748b;
  font-weight: 500;
  transition: color 0.3s ease;
  cursor: pointer;
}

.nav-links a:hover,
.nav-links a.active {
  color: #2563eb;
}

/* Theme Toggle Button */
.theme-toggle {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.theme-toggle:hover {
  background: rgba(37, 99, 235, 0.1);
}

.theme-icon {
  width: 20px;
  height: 20px;
  color: inherit;
}

/* Hero Section */
.hero {
  padding: 8rem 2rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-text h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: #0f172a;
  line-height: 1.2;
}

.hero-text .subtitle {
  font-size: 1.25rem;
  color: #64748b;
  margin-bottom: 2rem;
}

.hero-meta {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  color: #64748b;
}

.hero-meta span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary {
  display: inline-block;
  padding: 0.875rem 2rem;
  background: #2563eb;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.btn-primary:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.2);
}

.hero-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.hero-card {
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.hero-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.hero-card-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
  color: #2563eb;
}

.hero-card h3 {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
}

.hero-card p {
  color: #64748b;
  font-size: 0.875rem;
}

/* Section Styling */
section {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 3rem;
  text-align: center;
  color: #0f172a;
}

/* About Section */
.about-content {
  background: white;
  padding: 3rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.about-content p {
  font-size: 1.125rem;
  color: #475569;
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

/* Education */
.education-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 2rem;
}

.education-logo {
  width: 80px;
  height: 80px;
  object-fit: contain;
  flex-shrink: 0;
}

.education-info h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.education-info p {
  color: #64748b;
}

/* Experience Timeline */
.timeline {
  position: relative;
  padding-left: 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e2e8f0;
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.timeline-item:hover {
  transform: translateX(8px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -2.5rem;
  top: 2rem;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #2563eb;
  border: 3px solid white;
  box-shadow: 0 0 0 2px #e2e8f0;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
}

.timeline-header h3 {
  font-size: 1.5rem;
  color: #0f172a;
}

.timeline-header .company {
  color: #2563eb;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.timeline-meta {
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.timeline-description {
  color: #475569;
  line-height: 1.7;
  margin-bottom: 1rem;
}

.timeline-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  padding: 0.375rem 0.875rem;
  background: #eff6ff;
  color: #2563eb;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
}

/* Projects */
.project-card {
  background: white;
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.project-header {
  margin-bottom: 1rem;
}

.project-header h3 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
  color: #0f172a;
}

.project-meta {
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

.project-description {
  color: #475569;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

/* Skills Grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.skill-category {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.skill-category h3 {
  font-size: 1.25rem;
  margin-bottom: 1.5rem;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.skill-category-icon {
  width: 24px;
  height: 24px;
  color: #2563eb;
}

.skill-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.skill-item {
  color: #475569;
  padding-left: 1.25rem;
  position: relative;
}

.skill-item::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: #2563eb;
}

/* Contact Section */
.contact-content {
  background: white;
  padding: 3rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.contact-content h3 {
  font-size: 1.75rem;
  margin-bottom: 1rem;
  color: #0f172a;
}

.contact-content p {
  font-size: 1.125rem;
  color: #64748b;
  margin-bottom: 2rem;
}

.contact-info {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #475569;
}

/* Responsive */
@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .hero-content {
    grid-template-columns: 1fr;
  }

  .hero-text h1 {
    font-size: 2.5rem;
  }

  .hero-cards {
    grid-template-columns: 1fr;
  }

  .timeline-header {
    flex-direction: column;
  }

  .education-card {
    flex-direction: column;
    text-align: center;
  }
}

/* Dark Mode Variables */
.portfolio-wrapper {
  /* Your existing light mode styles */
  --bg-primary: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  --bg-secondary: #ffffff;
  --text-primary: #1e293b;
  --text-secondary: #475569;
  --text-muted: #64748b;
  --text-inverse: #f8fafc;
  --border-color: #e2e8f0;
  --shadow-color: rgba(0, 0, 0, 0.1);
  --shadow-hover: rgba(0, 0, 0, 0.15);
  --skill-tag-bg: #eff6ff;
  --skill-tag-text: #2563eb;
  --nav-bg: rgba(255, 255, 255, 0.9);
  --hero-card-bg: #ffffff;
}

/* Dark Mode Classes */
.portfolio-wrapper.dark-mode {
  --bg-primary: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  --bg-secondary: #1e293b;
  --text-primary: #f1f5f9;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  --text-inverse: #0f172a;
  --border-color: #334155;
  --shadow-color: rgba(0, 0, 0, 0.3);
  --shadow-hover: rgba(0, 0, 0, 0.4);
  --skill-tag-bg: rgba(30, 64, 175, 0.2);
  --skill-tag-text: #60a5fa;
  --nav-bg: rgba(15, 23, 42, 0.9);
  --hero-card-bg: #334155;
}

.portfolio-wrapper {
  background: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Apply dark mode styles to all components */
.portfolio-wrapper.dark-mode nav {
  background: var(--nav-bg);
  border-bottom-color: var(--border-color);
}

.portfolio-wrapper.dark-mode .nav-brand {
  color: var(--text-primary);
}

.portfolio-wrapper.dark-mode .nav-links a {
  color: var(--text-secondary);
}

.portfolio-wrapper.dark-mode .nav-links a:hover,
.portfolio-wrapper.dark-mode .nav-links a.active {
  color: #60a5fa;
}

.portfolio-wrapper.dark-mode .hero-card,
.portfolio-wrapper.dark-mode .about-content,
.portfolio-wrapper.dark-mode .education-card,
.portfolio-wrapper.dark-mode .timeline-item,
.portfolio-wrapper.dark-mode .project-card,
.portfolio-wrapper.dark-mode .skill-category,
.portfolio-wrapper.dark-mode .contact-content {
  background: var(--bg-secondary);
  box-shadow: 0 4px 6px -1px var(--shadow-color);
}

.portfolio-wrapper.dark-mode .hero-text h1 {
  color: var(--text-primary);
}

.portfolio-wrapper.dark-mode .subtitle,
.portfolio-wrapper.dark-mode .hero-text .subtitle,
.portfolio-wrapper.dark-mode .hero-meta,
.portfolio-wrapper.dark-mode .hero-card p,
.portfolio-wrapper.dark-mode .education-info p,
.portfolio-wrapper.dark-mode .timeline-meta,
.portfolio-wrapper.dark-mode .timeline-description,
.portfolio-wrapper.dark-mode .project-meta,
.portfolio-wrapper.dark-mode .project-description,
.portfolio-wrapper.dark-mode .skill-item,
.portfolio-wrapper.dark-mode .about-content p,
.portfolio-wrapper.dark-mode .contact-content p {
  color: var(--text-secondary);
}

.portfolio-wrapper.dark-mode .hero-card-icon,
.portfolio-wrapper.dark-mode .skill-category-icon {
  color: #60a5fa;
}

.portfolio-wrapper.dark-mode .skill-tag {
  background: var(--skill-tag-bg);
  color: var(--skill-tag-text);
}

.portfolio-wrapper.dark-mode .timeline-header .company {
  color: #60a5fa;
}

.portfolio-wrapper.dark-mode .timeline::before {
  background: var(--border-color);
}

.portfolio-wrapper.dark-mode .timeline-item::before {
  background: #60a5fa;
  border-color: var(--bg-secondary);
  box-shadow: 0 0 0 2px var(--border-color);
}

.portfolio-wrapper.dark-mode .btn-primary {
  background: #3b82f6;
}

.portfolio-wrapper.dark-mode .btn-primary:hover {
  background: #2563eb;
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.3);
}

.portfolio-wrapper.dark-mode .contact-item {
  color: var(--text-secondary);
}

.portfolio-wrapper.dark-mode .hero-card:hover,
.portfolio-wrapper.dark-mode .timeline-item:hover,
.portfolio-wrapper.dark-mode .project-card:hover {
  box-shadow: 0 10px 20px var(--shadow-hover);
}

/* Dark mode hover effects */
.portfolio-wrapper.dark-mode .hero-card:hover {
  background: #475569;
}

.portfolio-wrapper.dark-mode .timeline-item:hover {
  background: #334155;
}

/* Icon colors in dark mode */
.portfolio-wrapper.dark-mode svg {
  color: var(--text-secondary);
}

/* Smooth transitions for all elements */
nav,
.hero-card,
.about-content,
.education-card,
.timeline-item,
.project-card,
.skill-category,
.contact-content,
.btn-primary,
.skill-tag,
.nav-links a {
  transition: all 0.3s ease;
}

/* Responsive adjustments for dark mode */
@media (max-width: 768px) {
  .portfolio-wrapper.dark-mode .nav-links {
    /* If you implement mobile menu later, add dark mode styles */
  }
}

/* Animation for theme toggle */
.theme-toggle {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
  100% {
    opacity: 1;
  }
}
</style>
