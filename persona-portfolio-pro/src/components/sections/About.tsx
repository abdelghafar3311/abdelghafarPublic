import { motion } from 'framer-motion';
import { Brain, Target, Lightbulb, BookOpen } from 'lucide-react';

const highlights = [
  {
    icon: Brain,
    title: 'Analytical Thinking',
    description: 'Strong logical reasoning from Philosophy studies',
  },
  {
    icon: Target,
    title: 'Problem Solver',
    description: 'Evaluate options to reach clear solutions',
  },
  {
    icon: Lightbulb,
    title: 'Critical Thinker',
    description: 'Analyze complex situations effectively',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learner',
    description: 'Always expanding my knowledge & skills',
  },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Bridging Philosophy & Technology
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm <span className="text-foreground font-semibold">Abdelghafar Nagy Ahmed</span>, 
              a Philosophy graduate from Helwan University with a unique perspective that combines 
              deep analytical reasoning with practical technical skills.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My academic background in Philosophy has equipped me with exceptional{' '}
              <span className="text-secondary font-medium">critical thinking</span> and{' '}
              <span className="text-secondary font-medium">logical analysis</span> capabilities. 
              I approach every challenge with a structured mindset, breaking down complex problems 
              into manageable solutions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently, I'm seeking entry-level opportunities where I can leverage my analytical 
              prowess, attention to detail, and communication skills to contribute meaningfully 
              while continuing to grow professionally.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary">100%</div>
                <div className="text-sm text-muted-foreground">Commitment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary">∞</div>
                <div className="text-sm text-muted-foreground">Growth Mindset</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Highlights Grid */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="p-6 rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:border-secondary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;