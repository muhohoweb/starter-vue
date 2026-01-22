<template>
  <div>
    <UPageHero
      title="Muhoho Jeremy"
      description="Full-Stack Developer & Cloud Architect. Building scalable web applications and cloud infrastructure solutions with modern technologies."
      :links="[{
        label: 'View My Work',
        to: '#projects',
        trailingIcon: 'i-lucide-arrow-down',
        size: 'xl'
      }, {
        label: 'Get In Touch',
        to: '#contact',
        icon: 'i-lucide-mail',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle'
      }]"
    />

    <UPageSection
      id="about"
      title="About Me"
      description="Passionate developer with expertise in building modern web applications and cloud infrastructure. I specialize in creating efficient, scalable solutions that solve real-world problems."
    />

    <UPageSection
      id="skills"
      title="Technical Skills"
      description="A comprehensive toolkit for building end-to-end solutions"
      :features="[{
        icon: 'i-lucide-code-2',
        title: 'Frontend Development',
        description: 'Vue.js, React, TypeScript, Tailwind CSS. Building responsive, accessible, and performant user interfaces.'
      }, {
        icon: 'i-lucide-server',
        title: 'Backend Development',
        description: 'Node.js, Python, RESTful APIs, GraphQL. Creating robust server-side applications and microservices.'
      }, {
        icon: 'i-lucide-cloud',
        title: 'Cloud & DevOps',
        description: 'AWS (S3, EC2, Lambda), Docker, CI/CD, GitHub Actions. Deploying and managing scalable cloud infrastructure.'
      }, {
        icon: 'i-lucide-database',
        title: 'Database & Storage',
        description: 'PostgreSQL, MongoDB, Redis. Designing efficient data models and optimizing database performance.'
      }, {
        icon: 'i-lucide-git-branch',
        title: 'Version Control',
        description: 'Git, GitHub, GitLab. Collaborative development with modern workflows and best practices.'
      }, {
        icon: 'i-lucide-blocks',
        title: 'Architecture & Design',
        description: 'System design, microservices, serverless architecture. Building scalable and maintainable solutions.'
      }]"
    />

    <UPageSection
      id="projects"
      title="Featured Projects"
      description="Recent work showcasing my development capabilities"
      :features="[{
        icon: 'i-lucide-globe',
        title: 'Cloud-Based Web Platform',
        description: 'Built a scalable web application deployed on AWS with automated CI/CD pipeline, serving thousands of users daily.'
      }, {
        icon: 'i-lucide-layout-dashboard',
        title: 'Real-Time Dashboard',
        description: 'Developed an analytics dashboard with live data visualization, WebSocket integration, and responsive design.'
      }, {
        icon: 'i-lucide-shopping-cart',
        title: 'E-Commerce Solution',
        description: 'Full-stack e-commerce platform with payment integration, inventory management, and admin panel.'
      }, {
        icon: 'i-lucide-workflow',
        title: 'ETL Data Pipeline',
        description: 'Automated data processing pipeline handling large-scale data transformation and storage in cloud infrastructure.'
      }]"
    />

    <UPageSection
      id="experience"
      title="Professional Experience"
      description="Building innovative solutions and growing as a developer"
    >
      <div class="space-y-8 max-w-3xl mx-auto">
        <div class="border-l-2 border-primary pl-6 py-4">
          <h3 class="text-xl font-semibold mb-2">Full-Stack Developer</h3>
          <p class="text-muted-foreground mb-3">2023 - Present</p>
          <p class="text-foreground/80">
            Developing and maintaining web applications using modern frameworks. Implementing cloud infrastructure solutions and optimizing application performance.
          </p>
        </div>

        <div class="border-l-2 border-muted pl-6 py-4">
          <h3 class="text-xl font-semibold mb-2">Software Engineer</h3>
          <p class="text-muted-foreground mb-3">2021 - 2023</p>
          <p class="text-foreground/80">
            Built responsive web applications and RESTful APIs. Collaborated with cross-functional teams to deliver high-quality software solutions.
          </p>
        </div>
      </div>
    </UPageSection>

    <UPageSection id="contact">
      <UPageCTA
        title="Let's Work Together"
        description="I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out."
        variant="subtle"
        :links="[{
          label: 'Send Email',
          to: 'mailto:muhoho.jeremy@example.com',
          icon: 'i-lucide-mail',
          color: 'neutral'
        }, {
          label: 'GitHub',
          to: 'https://github.com/muhohoweb',
          target: '_blank',
          icon: 'simple-icons:github',
          color: 'neutral',
          variant: 'outline'
        }, {
          label: 'LinkedIn',
          to: 'https://linkedin.com/in/muhoho-jeremy',
          target: '_blank',
          icon: 'simple-icons:linkedin',
          color: 'neutral',
          variant: 'outline'
        }]"
      />
    </UPageSection>
  </div>
</template>

<script setup lang="ts">
// You can add any reactive data or computed properties here
// For example, dynamic project data or skills from an API
</script>
