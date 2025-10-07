import { motion } from "motion/react";
import {
  Code,
  Smartphone,
  Palette,
  Brain,
  Cloud,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with cutting-edge technologies",
      color: "from-blue-500 to-indigo-600",
      features: [
        "Responsive design for all devices",
        "Progressive Web Apps (PWA)",
        "E-commerce solutions",
        "Content Management Systems",
        "API development & integration",
        "Performance optimization",
      ],
      technologies: ["React", "Next.js", "Vue.js", "Node.js", "Python", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1730993872148-83acdfb597e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzU5NzIzNzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications",
      color: "from-cyan-500 to-teal-600",
      features: [
        "iOS & Android development",
        "Cross-platform solutions",
        "App Store optimization",
        "Push notifications",
        "Offline functionality",
        "Backend integration",
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzU5NzU1Mjk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that users love",
      color: "from-purple-500 to-pink-600",
      features: [
        "User research & testing",
        "Wireframing & prototyping",
        "Design systems",
        "Brand identity",
        "Accessibility compliance",
        "Design handoff",
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"],
      image: "https://images.unsplash.com/photo-1758873272808-5580ed7deb44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW1vdGUlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTk3MzA4Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Intelligent solutions powered by artificial intelligence",
      color: "from-amber-500 to-orange-600",
      features: [
        "Natural Language Processing",
        "Computer Vision",
        "Predictive Analytics",
        "Recommendation Systems",
        "Chatbots & Virtual Assistants",
        "Data Analysis",
      ],
      technologies: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "Scikit-learn"],
      image: "https://images.unsplash.com/photo-1748665194498-21a7e3d8ff19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBsYXB0b3B8ZW58MXx8fHwxNzU5Njk5NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment",
      color: "from-sky-500 to-blue-600",
      features: [
        "Cloud migration",
        "Infrastructure as Code",
        "Container orchestration",
        "Microservices architecture",
        "Auto-scaling solutions",
        "Disaster recovery",
      ],
      technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"],
      image: "https://images.unsplash.com/photo-1593720216276-0caa6452e004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMGNvZGluZ3xlbnwxfHx8fDE3NTk3Nzk1MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security for your applications",
      color: "from-red-500 to-rose-600",
      features: [
        "Security audits",
        "Penetration testing",
        "GDPR compliance",
        "Data encryption",
        "Authentication systems",
        "Vulnerability management",
      ],
      technologies: ["OAuth", "JWT", "SSL/TLS", "OWASP", "Vault"],
      image: "https://images.unsplash.com/photo-1624555130296-e551faf8969b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhbSUyMG1lZXRpbmd8ZW58MXx8fHwxNzU5ODA5NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We learn about your business, goals, and target audience",
    },
    {
      step: "02",
      title: "Planning",
      description: "Define project scope, timeline, and deliverables",
    },
    {
      step: "03",
      title: "Design",
      description: "Create wireframes, prototypes, and final designs",
    },
    {
      step: "04",
      title: "Development",
      description: "Build your product with clean, scalable code",
    },
    {
      step: "05",
      title: "Testing",
      description: "Rigorous QA to ensure everything works perfectly",
    },
    {
      step: "06",
      title: "Launch",
      description: "Deploy to production and ongoing support",
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Our Services
          </Badge>
          <h1 className="text-4xl md:text-5xl mb-4">Comprehensive Software Solutions</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From idea to launch and beyond, we provide end-to-end software development services
            tailored to your business needs.
          </p>
        </motion.div>

        {/* Services */}
        <div className="space-y-20 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.color} mb-6`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl mb-4">{service.title}</h2>
                <p className="text-lg text-muted-foreground mb-6">{service.description}</p>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-3">Technologies we use:</div>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button onClick={() => onNavigate("hire")} className="group">
                  Request Quote
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <Card className="overflow-hidden border-2 border-border shadow-xl group">
                  <div className="relative h-96 overflow-hidden">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground">
              A proven methodology that delivers results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card className="p-6 border-2 border-border hover:border-primary hover:shadow-lg transition-all h-full">
                  <div className="text-4xl text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-xl mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-12 border-2 border-border bg-gradient-to-br from-primary via-primary to-secondary text-white">
            <h2 className="text-3xl md:text-4xl mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Let's discuss your project and create something amazing together
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                onClick={() => onNavigate("hire")}
                className="group"
              >
                Start Your Project
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate("contact")}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Contact Sales
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
