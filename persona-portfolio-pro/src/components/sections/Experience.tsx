import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

const Experience = () => {
  const responsibilities = [
    'Analyzed order data using Excel to track sales and manage inventory',
    'Managed Facebook Pages for marketing, content creation, and customer engagement',
    'Handled customer chat support, resolving inquiries and building relationships',
    'Resolved customer issues related to products, orders, and delivery',
    'Maintained accurate records and ensured data quality',
    'Collaborated with team to improve order completion rates',
  ];

  return (
    <section id="experience" className="section-padding bg-background">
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
            Experience
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical experience in data management and customer support
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative p-8 md:p-10 rounded-2xl bg-card border border-border shadow-lg overflow-hidden">
            {/* Decorative Element */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 rounded-xl bg-secondary/10">
                      <Briefcase className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                        Data Entry | Customer Support
                      </h3>
                      <p className="text-secondary font-medium">Facebook Page Manager</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:text-right">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">2022 – 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Remote</span>
                  </div>
                </div>
              </div>

              {/* Industry Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8">
                🛍️ E-commerce – Women's Clothing Orders
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Key Responsibilities</h4>
                <ul className="grid md:grid-cols-2 gap-4">
                  {responsibilities.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;