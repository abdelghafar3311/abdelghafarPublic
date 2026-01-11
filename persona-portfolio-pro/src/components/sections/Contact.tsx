import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'abdelghafar3311@gmail.com',
    href: 'mailto:abdelghafar3311@gmail.com',
    color: 'secondary',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+20 103 082 6549',
    href: 'tel:+201030826549',
    color: 'accent',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/abdelghafarnagy',
    href: 'https://linkedin.com/in/abdelghafarnagy',
    color: 'secondary',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Al-Badrasheen, Giza, Egypt',
    href: null,
    color: 'accent',
  },
];

const Contact = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv/Abdelghafar_Nagy_Ahmed.pdf';
    link.download = 'Abdelghafar_Nagy_Ahmed_CV.pdf';
    link.click();
  };

  return (
    <section id="contact" className="section-padding bg-background">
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
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm actively seeking new opportunities. Feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group block p-6 rounded-xl bg-card border border-border shadow-sm hover:shadow-lg hover:border-secondary/30 transition-all duration-300"
                  >
                    <ContactCardContent item={item} />
                  </a>
                ) : (
                  <div className="p-6 rounded-xl bg-card border border-border shadow-sm">
                    <ContactCardContent item={item} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary to-primary/90 text-primary-foreground"
          >
            <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Download my CV for a complete overview of my qualifications, or send me an email to start a conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={handleDownloadCV}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground gap-2 px-8"
              >
                <Download className="w-5 h-5" />
                Download CV
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/5 hover:bg-primary-foreground/10 gap-2 px-8"
              >
                <a href="mailto:abdelghafar3311@gmail.com">
                  <Send className="w-5 h-5" />
                  Send Email
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface ContactCardContentProps {
  item: typeof contactInfo[0];
}

const ContactCardContent = ({ item }: ContactCardContentProps) => (
  <div className="flex items-start gap-4">
    <div className={`p-3 rounded-xl transition-colors ${item.color === 'secondary'
        ? 'bg-secondary/10 group-hover:bg-secondary/20'
        : 'bg-accent/10 group-hover:bg-accent/20'
      }`}>
      <item.icon className={`w-6 h-6 ${item.color === 'secondary' ? 'text-secondary' : 'text-accent'
        }`} />
    </div>
    <div>
      <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
      <p className="font-medium text-foreground group-hover:text-secondary transition-colors">
        {item.value}
      </p>
    </div>
  </div>
);

export default Contact;