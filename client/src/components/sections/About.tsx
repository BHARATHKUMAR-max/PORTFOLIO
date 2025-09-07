import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export function About() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section id="about" className="min-h-screen py-20 relative" ref={targetRef}>
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 glow-text" data-testid="about-title">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-subtitle">
            Passionate about creating innovative solutions that bridge the gap between design and technology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-2xl p-8" data-testid="about-journey">
              <h3 className="text-2xl font-bold mb-4 text-primary">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I am a 2nd year student in Mallatreddy University. I have completed two projects and specialize in web development using modern technologies. As an AI-assisted developer, I leverage cutting-edge tools to create efficient and innovative solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I believe in creating user-friendly websites that solve real-world problems while maintaining clean, efficient code standards.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                className="glass-effect rounded-xl p-6 text-center magnetic-hover"
                whileHover={{ scale: 1.05 }}
                data-testid="stat-projects"
              >
                <div className="text-3xl font-bold text-primary mb-2">2+</div>
                <div className="text-muted-foreground">Projects Completed</div>
              </motion.div>
              <motion.div 
                className="glass-effect rounded-xl p-6 text-center magnetic-hover"
                whileHover={{ scale: 1.05 }}
                data-testid="stat-experience"
              >
                <div className="text-3xl font-bold text-accent mb-2">2nd</div>
                <div className="text-muted-foreground">Year Student</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-effect rounded-2xl p-8 space-y-6" data-testid="what-i-do">
              <h3 className="text-2xl font-bold mb-6 text-primary">What I Do</h3>
              
              <div className="space-y-4">
                <motion.div 
                  className="flex items-start space-x-4"
                  whileHover={{ x: 10 }}
                  data-testid="service-fullstack"
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-laptop-code text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Web Development</h4>
                    <p className="text-muted-foreground">Creating responsive and interactive websites using modern web technologies.</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start space-x-4"
                  whileHover={{ x: 10 }}
                  data-testid="service-mobile"
                >
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-mobile-alt text-accent"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">AI-Assisted Development</h4>
                    <p className="text-muted-foreground">Leveraging AI tools to enhance development workflow and create smarter solutions.</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start space-x-4"
                  whileHover={{ x: 10 }}
                  data-testid="service-cloud"
                >
                  <div className="w-12 h-12 bg-pink-400/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-cloud text-pink-400"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Database Management</h4>
                    <p className="text-muted-foreground">Working with MySQL and other databases to store and manage application data.</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
