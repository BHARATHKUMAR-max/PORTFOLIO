import { motion } from 'framer-motion';

const techStack = [
  { name: 'React', icon: 'fab fa-react', color: '#61DAFB' },
  { name: 'TypeScript', icon: 'fas fa-code', color: '#3178C6' },
  { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
  { name: 'AWS', icon: 'fab fa-aws', color: '#FF9900' },
  { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791' },
  { name: 'JavaScript', icon: 'fab fa-js-square', color: '#F7DF1E' },
];

export function TechOrbit() {
  return (
    <div className="relative w-80 h-80 mx-auto">
      {/* Central Hub */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center shadow-2xl"
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <motion.div
          className="text-white font-bold text-lg"
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          CODE
        </motion.div>
      </motion.div>

      {/* Tech Stack Icons */}
      {techStack.map((tech, index) => {
        const angle = (index / techStack.length) * Math.PI * 2;
        const radius = 120;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={tech.name}
            className="absolute w-16 h-16 rounded-xl flex items-center justify-center shadow-lg cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
            style={{
              backgroundColor: tech.color,
              left: '50%',
              top: '50%',
            }}
            animate={{
              x: [
                Math.cos(angle) * radius,
                Math.cos(angle + Math.PI * 2) * radius,
              ],
              y: [
                Math.sin(angle) * radius,
                Math.sin(angle + Math.PI * 2) * radius,
              ],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
              delay: (index * 15) / techStack.length,
            }}
            whileHover={{
              scale: 1.2,
              rotate: 15,
              zIndex: 10,
              transition: { duration: 0.2 },
            }}
            initial={{
              x: Math.cos(angle) * radius,
              y: Math.sin(angle) * radius,
            }}
          >
            <i className={`${tech.icon} text-white text-2xl`} title={tech.name} />
            
            {/* Tooltip */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 pointer-events-none"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {tech.name}
            </motion.div>
            
            {/* Glowing trail effect */}
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{
                backgroundColor: tech.color,
                filter: 'blur(8px)',
                opacity: 0.3,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.3,
              }}
            />
          </motion.div>
        );
      })}

      {/* Orbit rings */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-64 h-64 border border-primary/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
        <div className="absolute top-2 left-2 w-60 h-60 border border-accent/20 rounded-full animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
      </div>
    </div>
  );
}
