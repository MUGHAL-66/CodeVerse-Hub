import { motion } from "motion/react";
import { Facebook, Twitter, Linkedin, Github, Mail } from "lucide-react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const links = {
    company: [
      { label: "About", page: "about" },
      { label: "Services", page: "services" },
      { label: "Portfolio", page: "portfolio" },
      { label: "Contact", page: "contact" },
    ],
    services: [
      { label: "Web Development", page: "services" },
      { label: "Mobile Apps", page: "services" },
      { label: "UI/UX Design", page: "services" },
      { label: "AI Solutions", page: "services" },
    ],
    resources: [
      { label: "Blog", page: "home" },
      { label: "Case Studies", page: "portfolio" },
      { label: "Careers", page: "contact" },
      { label: "Support", page: "contact" },
    ],
  };

  return (
    <footer className="bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold text-lg">CV</span>
              </div>
              <div>
                <div className="text-foreground tracking-tight">CodeVerse Hub</div>
                <div className="text-xs text-muted-foreground -mt-1">Build. Collaborate. Scale.</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              Transforming ideas into powerful digital solutions. Your trusted technology partner for web, mobile, and AI development.
            </p>
            <div className="flex gap-3">
              <button className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                <Linkedin className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                <Github className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm mb-4">Company</h3>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm mb-4">Services</h3>
            <ul className="space-y-3">
              {links.services.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm mb-4">Resources</h3>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 CodeVerse Hub. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
