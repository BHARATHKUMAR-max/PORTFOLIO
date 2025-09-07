import { motion } from 'framer-motion';
import { ParticleSystem } from '@/components/three/ParticleSystem';
import { TechOrbit } from '@/components/three/TechOrbit';

export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    // TODO: Implement CV download functionality
    console.log('Download CV clicked');
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <ParticleSystem />
      
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
      
      {/* Central Glow Effect */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/30 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            className="text-center lg:text-left space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div 
              className="inline-flex items-center px-4 py-2 glass-effect rounded-full border border-border mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              data-testid="hero-badge"
            >
              <i className="fas fa-star text-accent mr-2"></i>
              <span className="text-sm text-muted-foreground">Full Stack Developer Portfolio</span>
            </motion.div>

            <motion.h1 
              className="text-5xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              data-testid="hero-title"
            >
              Providing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-pink-400 glow-text">the best</span><br />
              project experience.
            </motion.h1>

            <motion.p 
              className="text-xl text-muted-foreground max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              data-testid="hero-description"
            >
              I'm a Full Stack Software Engineer with experience in Website, Mobile, and Software development. Check out my projects and skills.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <motion.button 
                onClick={scrollToProjects}
                className="px-8 py-4 bg-primary hover:bg-primary/90 rounded-xl font-semibold transition-all duration-300 magnetic-hover animate-pulse-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-view-work"
              >
                View My Work
              </motion.button>
              <motion.button 
                onClick={downloadCV}
                className="px-8 py-4 glass-effect hover:bg-secondary/80 rounded-xl font-semibold border border-border transition-all duration-300 magnetic-hover"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-download-cv"
              >
                Download CV
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Tech Icons Orbit */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative w-80 h-80" data-testid="tech-orbit">
              <TechOrbit />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        data-testid="scroll-indicator"
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center animate-bounce">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
}
