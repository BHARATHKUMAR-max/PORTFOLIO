import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform built with Next.js, featuring advanced search, real-time inventory, and seamless payment integration.',
    tech: ['Next.js', 'TypeScript', 'Stripe'],
    category: 'Web App',
    icon: 'fas fa-shopping-cart',
    gradient: 'from-primary/30 to-accent/30',
    categoryColor: 'bg-primary',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'AI Task Manager',
    description: 'Intelligent task management system that uses AI to prioritize tasks, suggest optimal schedules, and boost productivity.',
    tech: ['React', 'OpenAI', 'Node.js'],
    category: 'AI App',
    icon: 'fas fa-brain',
    gradient: 'from-accent/30 to-pink-400/30',
    categoryColor: 'bg-accent',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Collaboration Hub',
    description: 'Real-time collaboration platform with video calls, shared workspaces, and integrated project management tools.',
    tech: ['Vue.js', 'Socket.io', 'WebRTC'],
    category: 'Platform',
    icon: 'fas fa-users',
    gradient: 'from-pink-400/30 to-purple-500/30',
    categoryColor: 'bg-pink-400',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Crypto Dashboard',
    description: 'Advanced cryptocurrency trading dashboard with real-time charts, portfolio tracking, and automated trading strategies.',
    tech: ['React', 'D3.js', 'WebSocket'],
    category: 'FinTech',
    icon: 'fas fa-chart-line',
    gradient: 'from-green-500/30 to-blue-500/30',
    categoryColor: 'bg-green-500',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Fitness Tracker',
    description: 'Mobile fitness application with workout tracking, nutrition planning, and social features to connect with fitness enthusiasts.',
    tech: ['React Native', 'Firebase', 'HealthKit'],
    category: 'Mobile',
    icon: 'fas fa-heartbeat',
    gradient: 'from-orange-500/30 to-red-500/30',
    categoryColor: 'bg-orange-500',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Social Analytics',
    description: 'Comprehensive social media analytics platform that provides insights, sentiment analysis, and growth recommendations.',
    tech: ['Python', 'Django', 'ML'],
    category: 'Analytics',
    icon: 'fas fa-chart-bar',
    gradient: 'from-purple-500/30 to-indigo-500/30',
    categoryColor: 'bg-purple-500',
    demoUrl: '#',
    codeUrl: '#',
  },
];

export function Projects() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  const handleDemoClick = (url: string) => {
    if (url === '#') {
      console.log('Demo link clicked - would navigate to live demo');
    } else {
      window.open(url, '_blank');
    }
  };

  const handleCodeClick = (url: string) => {
    if (url === '#') {
      console.log('Code link clicked - would navigate to GitHub repo');
    } else {
      window.open(url, '_blank');
    }
  };

  const handleViewAllProjects = () => {
    console.log('View all projects clicked - would navigate to projects page');
  };

  return (
    <section id="projects" className="min-h-screen py-20 relative" ref={targetRef}>
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 glow-text" data-testid="projects-title">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="projects-subtitle">
            Showcasing some of my recent work and personal projects that demonstrate my skills and creativity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card rounded-2xl overflow-hidden backdrop-blur-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              data-testid={`project-${index}`}
            >
              {/* Project Image/Icon */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className={`${project.icon} text-4xl text-white/80`}></i>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 ${project.categoryColor} rounded-full text-xs font-semibold text-white`}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3" data-testid={`project-title-${index}`}>{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4" data-testid={`project-tech-${index}`}>
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-secondary rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <motion.button 
                    onClick={() => handleDemoClick(project.demoUrl)}
                    className="flex-1 text-center px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg text-sm font-medium transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid={`project-demo-${index}`}
                  >
                    Live Demo
                  </motion.button>
                  <motion.button 
                    onClick={() => handleCodeClick(project.codeUrl)}
                    className="flex-1 text-center px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg text-sm font-medium transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid={`project-code-${index}`}
                  >
                    View Code
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button 
            onClick={handleViewAllProjects}
            className="px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 rounded-xl font-semibold transition-all duration-300 magnetic-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-view-all-projects"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
