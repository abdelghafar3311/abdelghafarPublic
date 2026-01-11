import { motion } from 'framer-motion';
import { 
  Brain, 
  Database, 
  Monitor, 
  FileSpreadsheet, 
  Code2, 
  MessageSquare,
  CheckCircle2
} from 'lucide-react';

const skillCategories = [
  {
    icon: Brain,
    title: 'Analytical & Problem-Solving',
    color: 'secondary',
    skills: [
      'Evaluate options systematically',
      'Reach clear, logical solutions',
      'Critical thinking approach',
      'Structured decision making',
    ],
  },
  {
    icon: Database,
    title: 'Data Entry & Accuracy',
    color: 'accent',
    skills: [
      'High attention to detail',
      'Error detection & correction',
      'Organized information management',
      'Quality data processing',
    ],
  },
  {
    icon: Monitor,
    title: 'Computer Literacy',
    color: 'secondary',
    skills: [
      'Digital tools proficiency',
      'File management systems',
      'Online platforms & systems',
      'Tech-savvy approach',
    ],
  },
  {
    icon: FileSpreadsheet,
    title: 'Office Tools',
    color: 'accent',
    skills: [
      'Microsoft Word (formatting)',
      'Microsoft Excel (formulas)',
      'Data organization',
      'Report generation',
    ],
  },
  {
    icon: Code2,
    title: 'Web Development',
    color: 'secondary',
    skills: [
      'React.js framework',
      'Next.js applications',
      'Express.js backend',
      'API integration',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Communication',
    color: 'accent',
    skills: [
      'Clear written communication',
      'Professional instructions',
      'Customer support',
      'Team collaboration',
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-muted/30">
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
            My Skills
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A diverse skill set combining analytical thinking, technical proficiency, and effective communication
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-xl hover:border-secondary/30 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                category.color === 'secondary' 
                  ? 'bg-secondary/10 group-hover:bg-secondary/20' 
                  : 'bg-accent/10 group-hover:bg-accent/20'
              }`}>
                <category.icon className={`w-7 h-7 ${
                  category.color === 'secondary' ? 'text-secondary' : 'text-accent'
                }`} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      category.color === 'secondary' ? 'text-secondary' : 'text-accent'
                    }`} />
                    <span className="text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;