import { motion } from 'framer-motion';
import { Heart, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-heading font-bold mb-2">
              <span className="text-secondary">A</span>bdelghafar Nagy
            </h3>
            <p className="text-sm text-primary-foreground/70">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-6">
            <motion.a
              href="mailto:abdelghafar3311@gmail.com"
              whileHover={{ scale: 1.1 }}
              className="p-3 rounded-full bg-primary-foreground/10 hover:bg-secondary/20 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="tel:+201030826549"
              whileHover={{ scale: 1.1 }}
              className="p-3 rounded-full bg-primary-foreground/10 hover:bg-secondary/20 transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/abdelghafarnagy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="p-3 rounded-full bg-primary-foreground/10 hover:bg-secondary/20 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
          </div>

          {/* Made with love */}
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
            Made with <Heart className="w-4 h-4 text-accent fill-accent" /> in Egypt
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;