import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "Velar",
    description: "Developed a smart personal finance tracker",
    tech: ["Vite", "Typescript", "React", "Tailwind CSS"],
    image: "https://scontent.fcrk2-2.fna.fbcdn.net/v/t39.30808-6/578273159_1487061152392170_5020616363555052456_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=gvTUCT4I3_UQ7kNvwFQPWIo&_nc_oc=Adllc3cUk4wd2faMzN5PpY8mdQDgh-wTtiFlcrPH0APWRMKdv4Z9GVZVkB8nR89MSgk&_nc_zt=23&_nc_ht=scontent.fcrk2-2.fna&_nc_gid=cPwBknkr5RZFnCdJ7vpJbw&oh=00_Afhkj_olk6OysA4p5LFz_MCbpnOP26nxHt98xpqZ4UQspQ&oe=69145E00",
    github: "#",
    demo: "#",
  },
  {
    title: "Personal to do list",
    description: "To do list this is just notion a placeholder project.",
    tech: ["Python", "Scikit-learn", "React", "PostgreSQL"],
    image: "https://scontent.fcrk2-3.fna.fbcdn.net/v/t39.30808-6/579754266_1487061255725493_4205739629394545629_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=qvgwOA5nX34Q7kNvwE7GXSZ&_nc_oc=AdmtR1h57WuQapYWUqhkfLh9_uNVjKqwPV3rdrTnc4bKwra3NdBi7847oCBWBjpX68I&_nc_zt=23&_nc_ht=scontent.fcrk2-3.fna&_nc_gid=Oy9_7-9bjlr0fa2vUZd28w&oh=00_AfhuT8VsTnVXuRKBIsMjGYk_E7inuJvYfMvd_dtO8ujKcA&oe=69148CC4",
    github: "#",
    demo: "#",
  },
  {
    title: "PLACEHOLDER",
    description: "PLACEHOLDER.",
    tech: ["Python", "PyTorch", "OpenCV", "FastAPI"],
    image: "https://scontent.fcrk4-1.fna.fbcdn.net/v/t39.30808-6/470138854_1250830439348577_8953403010034720984_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=86c6b0&_nc_ohc=ZQ7gpxVXqTkQ7kNvwE8Ih67&_nc_oc=AdnlAAFYtxHf6BBErrhdAK3dhUZhR0Nb49rV6sbWcX3KVtHKbdIB3WOVxlxvKhbC7MU&_nc_zt=23&_nc_ht=scontent.fcrk4-1.fna&_nc_gid=4QHnucyNOG8av1H-eX1qww&oh=00_AfhcokygfuUs6HwB7H3Ayrp3TeM_ABXhgfsu_6VQFP96Rg&oe=69147911",
    github: "#",
    demo: "#",
  },
  {
    title: "PLACEHOLDER",
    description: "PLACEHOLDER",
    tech: ["Python", "TensorFlow", "MongoDB", "React"],
    image: "https://scontent.fcrk2-4.fna.fbcdn.net/v/t39.30808-6/471241539_1260455785052709_3862874693993507542_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=86c6b0&_nc_ohc=K_PoTmadzvAQ7kNvwGCRZ-m&_nc_oc=AdnlX5V3uX-96yHNzRrDEcU9UO6xfbsqpJqgp4nqAonp3UwzC-IJHb4dfrJwOQ79eRQ&_nc_zt=23&_nc_ht=scontent.fcrk2-4.fna&_nc_gid=LayCnvOoI1pkx3FYBSZeDA&oh=00_AfjozuVBY7nBxSV99Dh7HL7r9OU9X8F9f2ZvNZzhWy3PMw&oe=6914662B",
    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore my latest work in machine learning, AI, and software development
            </p>
            <div className="w-20 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-card border-border hover-lift overflow-hidden group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardHeader>
                  <CardTitle className="text-2xl gradient-text">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-primary/10 border border-primary/20 rounded-full text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="gap-4">
                  <Button variant="outline" className="flex-1 border-primary text-primary hover:bg-primary/10">
                    <Github className="mr-2" size={16} />
                    GitHub
                  </Button>
                  <Button className="flex-1 bg-primary hover:bg-primary/90">
                    <ExternalLink className="mr-2" size={16} />
                    Live Demo
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
