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
              <span className="text-sm text-muted-foreground">AI-Assisted Developer Portfolio</span>
            </motion.div>

            <motion.h1 
              className="text-5xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              data-testid="hero-title"
            >
              I am a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-pink-400 glow-text">VIBE coder</span><br />
              which is (AI-assisted developer)
            </motion.h1>

            <motion.p 
              className="text-xl text-muted-foreground max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              data-testid="hero-description"
            >
              I am a Web Developer experienced in websites. Currently a 2nd year student at Mallatreddy University with expertise in modern web technologies.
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

          {/* Right Content - Tech Icons Display */}
          <motion.div 
            className="flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Large central glow effect */}
            <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-accent/10 to-transparent blur-3xl" />
            
            {/* Tech stack in a more spacey layout */}
            <div className="relative grid grid-cols-2 gap-8 p-8" data-testid="tech-display">
              {/* Central elements */}
              <div className="col-span-2 flex justify-center mb-4">
                <motion.div
                  className="relative w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center shadow-2xl animate-glow-pulse"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <i className="fas fa-atom text-white text-2xl" />
                </motion.div>
              </div>
              
              {/* Side tech icons - matching your reference image layout */}
              <div className="flex flex-col items-center space-y-6">
                <motion.div
                  className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ y: { duration: 3, repeat: Infinity, delay: 0 } }}
                >
                  <i className="fab fa-js-square text-white text-2xl" />
                </motion.div>
                <motion.div
                  className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ y: { duration: 2.5, repeat: Infinity, delay: 0.5 } }}
                >
                  <i className="fab fa-react text-white text-lg" />
                </motion.div>
                <motion.div
                  className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ y: { duration: 3.5, repeat: Infinity, delay: 1 } }}
                >
                  <i className="fab fa-node-js text-white text-xl" />
                </motion.div>
              </div>
              
              <div className="flex flex-col items-center space-y-6">
                <motion.div
                  className="w-14 h-14 bg-blue-700 rounded-xl flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: -8 }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ y: { duration: 2.8, repeat: Infinity, delay: 0.3 } }}
                >
                  <span className="text-white font-bold text-sm">TS</span>
                </motion.div>
                <motion.div
                  className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 6 }}
                  animate={{ y: [0, -12, 0] }}
                  transition={{ y: { duration: 3.2, repeat: Infinity, delay: 0.8 } }}
                >
                  <i className="fab fa-aws text-white text-lg" />
                </motion.div>
                <motion.div
                  className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: -3 }}
                  animate={{ y: [0, -7, 0] }}
                  transition={{ y: { duration: 4, repeat: Infinity, delay: 1.2 } }}
                >
                  <i className="fas fa-database text-white text-2xl" />
                </motion.div>
              </div>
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
