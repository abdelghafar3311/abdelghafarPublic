import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award, Languages } from 'lucide-react';

const Education = () => {
  const strengths = [
    'Critical Thinking',
    'Logical Analysis',
    'Analytical Reasoning',
    'Argument Structures',
    'Problem Solving',
    'Structured Approach',
  ];

  return (
    <section id="education" className="section-padding bg-muted/30">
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
            Education
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Academic Background
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building a strong foundation in analytical thinking and reasoning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-card border border-border shadow-lg"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-4 rounded-xl bg-secondary/10">
                <GraduationCap className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                  Bachelor of Arts
                </h3>
                <p className="text-secondary font-medium">Philosophy Department</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Faculty of Arts, Helwan University</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Military: Final Exemption</span>
              </div>
            </div>

            {/* Academic Strengths */}
            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                Key Academic Strengths
              </h4>
              <div className="flex flex-wrap gap-2">
                {strengths.map((strength, index) => (
                  <motion.span
                    key={strength}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium"
                  >
                    {strength}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-card border border-border shadow-lg"
          >
            <div className="flex items-start gap-4 mb-8">
              <div className="p-4 rounded-xl bg-accent/10">
                <Languages className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                  Languages
                </h3>
                <p className="text-muted-foreground">Communication Skills</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Arabic */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">Arabic</span>
                  <span className="text-sm text-accent font-medium">Native</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </div>

              {/* English */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">English</span>
                  <span className="text-sm text-secondary font-medium">A2 – B1</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '50%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full rounded-full bg-secondary"
                  />
                </div>
              </div>
            </div>

            {/* Philosophy Quote */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-8 p-4 rounded-xl bg-muted/50 border-l-4 border-secondary"
            >
              <p className="text-sm text-muted-foreground italic">
                "Philosophy taught me that every problem has a solution waiting to be discovered through careful analysis and logical reasoning."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;