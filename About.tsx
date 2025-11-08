import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 animate-fade-in-left">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a student with a deep curiosity for how intelligent systems work with an intense passion for Artificial Intelligence,
                Machine Learning, Robotics, Software Engineering, and DevOps & Automation.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                trying to gain experience building robust software solutions, developing a keen eye 
                for creating efficient, scalable applications. channeling that expertise toward 
                developing intelligent systems that can learn, adapt, and solve complex problems.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to bridge the gap between traditional software engineering and cutting-edge AI, 
                creating solutions that not only function flawlessly but also leverage the power of machine 
                learning to deliver unprecedented value.
              </p>
              
              {/* 
                ========== DOWNLOAD RESUME BUTTON ========== 
                TO ADD YOUR RESUME:
                1. Place your resume PDF file in the /public folder (e.g., /public/resume.pdf)
                2. Update the href below to match your filename
                3. The download attribute sets the downloaded file name
                
                Example: href="/my-resume.pdf" download="John-Doe-Resume.pdf"
              */}
              <Button
                variant="professional"
                size="lg"
                className="mt-4"
                asChild
              >
                <a href="/resume.pdf" download="Resume.pdf" className="flex items-center gap-2">
                  <Download size={20} />
                  Download Resume
                </a>
              </Button>
            </div>

            <div className="space-y-6 animate-scale-in">
              <div className="bg-background p-8 rounded-lg border border-border hover-lift">
                <h3 className="text-2xl font-bold mb-4 gradient-text">My Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Turn my visions into reality with precision and purpose and to integrate artificial intelligence into everyday software solutions, making advanced 
                  technology accessible and practical for businesses and users worldwide.
                </p>
              </div>

              <div className="bg-background p-8 rounded-lg border border-border hover-lift">
                <h3 className="text-2xl font-bold mb-4 gradient-text">What Drives Me</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The endless possibilities at the intersection of software engineering and AI. Every 
                  challenge is an opportunity to create something innovative that pushes boundaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
