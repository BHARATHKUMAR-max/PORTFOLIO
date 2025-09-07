import { motion } from 'framer-motion';

const socialLinks = [
  { icon: 'fab fa-github', url: 'https://github.com', label: 'GitHub', hoverColor: 'hover:text-primary' },
  { icon: 'fab fa-linkedin', url: 'https://linkedin.com', label: 'LinkedIn', hoverColor: 'hover:text-accent' },
  { icon: 'fab fa-instagram', url: 'https://instagram.com', label: 'Instagram', hoverColor: 'hover:text-pink-400' },
  { icon: 'fab fa-twitter', url: 'https://twitter.com', label: 'Twitter', hoverColor: 'hover:text-blue-400' },
];

export function Footer() {
  return (
    <footer className="py-12 border-t border-border/50 relative" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6">
          <motion.div 
            className="flex items-center justify-center space-x-3"
            whileHover={{ scale: 1.05 }}
            data-testid="footer-logo"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <i className="fas fa-rocket text-white text-lg"></i>
            </div>
            <span className="text-xl font-bold glow-text">John Doe</span>
          </motion.div>
          
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="footer-description">
            Full Stack Developer passionate about creating innovative solutions that make a difference.
          </p>

          <div className="flex justify-center space-x-6" data-testid="footer-social-links">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-muted-foreground ${link.hoverColor} transition-colors magnetic-hover`}
                whileHover={{ scale: 1.2 }}
                data-testid={`footer-social-${link.label.toLowerCase()}`}
              >
                <i className={`${link.icon} text-xl`}></i>
              </motion.a>
            ))}
          </div>

          <div className="pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground" data-testid="footer-copyright">
              © 2024 John Doe. All rights reserved. Built with ❤️ using React & Three.js
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
