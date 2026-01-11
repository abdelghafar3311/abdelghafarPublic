import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, ShoppingCart, MousePointerClick, Target, HeadphonesIcon } from 'lucide-react';

const achievements = [
  {
    icon: ShoppingCart,
    value: 25,
    suffix: '%',
    prefix: '+',
    label: 'Order Completion Rate',
    description: 'Improved order fulfillment efficiency',
    color: 'accent',
    trend: 'up',
  },
  {
    icon: TrendingDown,
    value: 15,
    suffix: '%',
    prefix: '-',
    label: 'Loss Reduction',
    description: 'Minimized errors and order issues',
    color: 'accent',
    trend: 'down',
  },
  {
    icon: MousePointerClick,
    value: 30,
    suffix: '%',
    prefix: '+',
    label: 'Page Engagement',
    description: 'Boosted social media interaction',
    color: 'secondary',
    trend: 'up',
  },
  {
    icon: Target,
    value: 20,
    suffix: '%',
    prefix: '+',
    label: 'Conversion Rate',
    description: 'Increased customer purchases',
    color: 'secondary',
    trend: 'up',
  },
  {
    icon: HeadphonesIcon,
    value: 35,
    suffix: '%',
    prefix: '-',
    label: 'Customer Issues',
    description: 'Reduced support complaints',
    color: 'accent',
    trend: 'down',
  },
];

interface CounterProps {
  value: number;
  prefix: string;
  suffix: string;
  inView: boolean;
}

const AnimatedCounter = ({ value, prefix, suffix, inView }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number;
    const duration = 2000;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, inView]);

  return (
    <span className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
};

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            Achievements
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
            Measurable Impact
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Real results that showcase my contribution to business success
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`relative p-6 rounded-2xl overflow-hidden ${
                index === achievements.length - 1 && achievements.length % 3 !== 0 
                  ? 'lg:col-start-2' 
                  : ''
              }`}
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
              }}
            >
              {/* Decorative gradient */}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20 ${
                achievement.color === 'accent' ? 'bg-accent' : 'bg-secondary'
              }`} />

              <div className="relative z-10">
                {/* Icon & Trend */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${
                    achievement.color === 'accent' ? 'bg-accent/20' : 'bg-secondary/20'
                  }`}>
                    <achievement.icon className={`w-6 h-6 ${
                      achievement.color === 'accent' ? 'text-accent' : 'text-secondary'
                    }`} />
                  </div>
                  {achievement.trend === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-accent" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-accent" />
                  )}
                </div>

                {/* Value */}
                <div className={`text-4xl md:text-5xl font-heading font-bold mb-2 ${
                  achievement.color === 'accent' ? 'text-accent' : 'text-secondary'
                }`}>
                  <AnimatedCounter
                    value={achievement.value}
                    prefix={achievement.prefix}
                    suffix={achievement.suffix}
                    inView={isInView}
                  />
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold mb-1">{achievement.label}</h3>
                <p className="text-sm text-primary-foreground/60">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;