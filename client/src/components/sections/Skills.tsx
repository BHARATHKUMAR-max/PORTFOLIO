import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const techStack = [
  // Frontend Row
  { name: 'HTML5', icon: 'fab fa-html5', color: 'bg-orange-500', hoverColor: 'hover:shadow-orange-500/50' },
  { name: 'CSS3', icon: 'fab fa-css3-alt', color: 'bg-blue-500', hoverColor: 'hover:shadow-blue-500/50' },
  { name: 'JavaScript', icon: 'fab fa-js-square', color: 'bg-yellow-500', hoverColor: 'hover:shadow-yellow-500/50' },
  { name: 'Tailwind', icon: 'fas fa-wind', color: 'bg-cyan-500', hoverColor: 'hover:shadow-cyan-500/50' },
  { name: 'React', icon: 'fab fa-react', color: 'bg-blue-600', hoverColor: 'hover:shadow-blue-600/50' },
  { name: 'Angular', icon: 'fab fa-angular', color: 'bg-red-500', hoverColor: 'hover:shadow-red-500/50' },
  { name: 'Vue.js', icon: 'fab fa-vuejs', color: 'bg-green-500', hoverColor: 'hover:shadow-green-500/50' },
  { name: 'TypeScript', icon: 'fas fa-code', color: 'bg-blue-700', hoverColor: 'hover:shadow-blue-700/50' },

  // Backend Row
  { name: 'Node.js', icon: 'fab fa-node-js', color: 'bg-green-600', hoverColor: 'hover:shadow-green-600/50' },
  { name: 'Python', icon: 'fab fa-python', color: 'bg-blue-400', hoverColor: 'hover:shadow-blue-400/50' },
  { name: 'Java', icon: 'fab fa-java', color: 'bg-red-600', hoverColor: 'hover:shadow-red-600/50' },
  { name: 'PHP', icon: 'fab fa-php', color: 'bg-purple-600', hoverColor: 'hover:shadow-purple-600/50' },
  { name: 'Laravel', icon: 'fab fa-laravel', color: 'bg-red-500', hoverColor: 'hover:shadow-red-500/50' },
  { name: 'MongoDB', icon: 'fas fa-leaf', color: 'bg-green-500', hoverColor: 'hover:shadow-green-500/50' },
  { name: 'MySQL', icon: 'fas fa-database', color: 'bg-blue-500', hoverColor: 'hover:shadow-blue-500/50' },
  { name: 'PostgreSQL', icon: 'fas fa-elephant', color: 'bg-blue-800', hoverColor: 'hover:shadow-blue-800/50' },

  // Tools Row
  { name: 'Docker', icon: 'fab fa-docker', color: 'bg-blue-500', hoverColor: 'hover:shadow-blue-500/50' },
  { name: 'AWS', icon: 'fab fa-aws', color: 'bg-orange-500', hoverColor: 'hover:shadow-orange-500/50' },
  { name: 'Git', icon: 'fab fa-git-alt', color: 'bg-orange-600', hoverColor: 'hover:shadow-orange-600/50' },
  { name: 'Firebase', icon: 'fas fa-fire', color: 'bg-yellow-500', hoverColor: 'hover:shadow-yellow-500/50' },
  { name: 'Figma', icon: 'fab fa-figma', color: 'bg-pink-500', hoverColor: 'hover:shadow-pink-500/50' },
  { name: 'GraphQL', icon: 'fas fa-project-diagram', color: 'bg-pink-600', hoverColor: 'hover:shadow-pink-600/50' },
];

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: 'fas fa-code',
    color: 'bg-primary/20',
    iconColor: 'text-primary',
    description: 'React, Next.js, TypeScript, Tailwind CSS, Three.js',
  },
  {
    title: 'Backend Development',
    icon: 'fas fa-server',
    color: 'bg-accent/20',
    iconColor: 'text-accent',
    description: 'Node.js, Express, Python, PostgreSQL, MongoDB',
  },
  {
    title: 'DevOps & Cloud',
    icon: 'fas fa-cloud',
    color: 'bg-pink-400/20',
    iconColor: 'text-pink-400',
    description: 'AWS, Docker, Kubernetes, CI/CD, Vercel',
  },
];

export function Skills() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section id="skills" className="min-h-screen py-20 relative" ref={targetRef}>
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 glow-text" data-testid="skills-title">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="skills-subtitle">
            Making apps with modern technologies. These are tools, platforms and ideas.
          </p>
        </motion.div>

        {/* Tech Stack Grid */}
        <motion.div 
          className="max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 mb-8" data-testid="tech-stack-grid">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="tech-icon flex justify-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isIntersecting ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -10,
                  transition: { duration: 0.2 }
                }}
                data-testid={`tech-${tech.name.toLowerCase().replace('.', '-')}`}
              >
                <div className={`w-16 h-16 ${tech.color} rounded-xl flex items-center justify-center shadow-lg ${tech.hoverColor} transition-all duration-300`}>
                  <i className={`${tech.icon} text-white text-2xl`}></i>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Categories */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="glass-effect rounded-2xl p-8 text-center magnetic-hover"
              whileHover={{ scale: 1.05, y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + 0.1 * index }}
              data-testid={`skill-category-${index}`}
            >
              <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <i className={`${category.icon} ${category.iconColor} text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              <p className="text-muted-foreground">{category.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
