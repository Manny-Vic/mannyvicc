import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              <Github className="text-foreground hover:text-primary transition-colors" size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              <Linkedin className="text-foreground hover:text-primary transition-colors" size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              <Twitter className="text-foreground hover:text-primary transition-colors" size={24} />
            </a>
            <a
              href="mailto:contact@example.com"
              className="p-3 bg-card border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              <Mail className="text-foreground hover:text-primary transition-colors" size={24} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              © {new Date().getFullYear()} Software Engineer Portfolio. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Designed & Built with <span className="text-primary">♥</span> using React & TypeScript
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
