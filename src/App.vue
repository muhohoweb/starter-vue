<style scoped>
/* Your existing styles remain the same */
/* ... */

/* Theme Toggle Button */
.nav-right {
  display: flex;
  align-items: center;
  gap: 2rem;
}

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
