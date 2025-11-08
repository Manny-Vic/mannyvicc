import { Linkedin, Github, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  // Function to smoothly scroll to any section by its ID
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full">
        {/* Main grid container - 2 columns on desktop, stacked on mobile */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* ========== LEFT SIDE: PROFILE IMAGE ========== */}
          <div className="flex justify-center md:justify-start animate-scale-in order-2 md:order-1">
            <div className="relative w-80 h-96 lg:w-96 lg:h-[450px]">
              {/* Professional border with shadow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl blur-xl" />
              
              {/* 
                PROFILE IMAGE - TO CHANGE YOUR PHOTO:
                Replace the src URL with your own image URL or local file path
                Example: src="/your-photo.jpg" or src="https://your-image-url.com/photo.jpg"
              */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-elegant">
                <img
                  src="https://scontent.fcrk4-1.fna.fbcdn.net/v/t39.30808-6/576658612_1487162479048704_5101786188742600146_n.jpg?stp=cp6_dst-jpg_s600x600_tt6&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=mIRCf1pQKjYQ7kNvwE5VkRe&_nc_oc=AdlQfAJNxgt3Mj6JrfoOqAWvFckPNYfGzpr5dkxLouC3JNMf-L9Q92FnpUy-vvhkpXE&_nc_zt=23&_nc_ht=scontent.fcrk4-1.fna&_nc_gid=FjtVlF-MkuYsO_EsT7m_oA&oh=00_Afib05MN2BUrAl9duwOAbkF-pnfkvPk0YEc9YtreXCuhbg&oe=6914AF8D"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* ========== RIGHT SIDE: TEXT CONTENT ========== */}
          <div className="space-y-6 animate-fade-in order-1 md:order-2">
            {/* 
              MAIN HEADLINE - TO EDIT:
              Replace "Manny Vic Salazar" with your actual name
              The text after "I'm a" will automatically cycle through: AI Engineer, Developer, Copywriter, Youtuber, Video Editor
              To change these titles, edit the @keyframes words animation in src/index.css
            */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                Hi, I'm <span className="gradient-text whitespace-nowrap">Manny Vic Salazar</span>
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                I'm a <span className="gradient-text relative inline-block typing-text pr-2"></span>
              </h2>
            </div>
            
            {/* 
              DESCRIPTION - TO EDIT:
              Replace this paragraph with your own professional introduction
            */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              A dedicated student developer focused on mastering software engineering and AI — turning ideas into impactful, data-driven solutions.
            </p>

            {/* 
              ========== SOCIAL MEDIA LINKS ========== 
              TO LINK YOUR SOCIAL MEDIA:
              1. Replace "https://linkedin.com" with your actual LinkedIn profile URL
              2. Replace "https://github.com" with your GitHub profile URL
              3. Replace "https://twitter.com" with your Twitter/X profile URL
              4. Replace "https://instagram.com" with your Instagram profile URL
              
              Example: href="https://linkedin.com/in/yourprofile"
            */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/manny-vic-salazar-24b8b7323"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Manny-Vic"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://x.com/EsDeath_Mv"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Twitter Profile"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.instagram.com/manny.vic1"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Instagram Profile"
              >
                <Instagram size={20} />
              </a>
            </div>

            {/* 
              CALL-TO-ACTION BUTTON
              This button scrolls to the contact section
              You can change the text or link it to an external form
            */}
            <div className="pt-4">
              <Button
                onClick={() => scrollToSection("contact")}
                variant="professional"
                size="lg"
                className="px-12"
              >
                Hire me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
