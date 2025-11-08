import { Code2, Brain, Database, Layers } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 15 },
      { name: "JavaScript/TypeScript", level: 15 },
      { name: "Java", level: 10 },
      { name: "C++", level: 5 },
    ],
  },
  {
    icon: Brain,
    title: "Machine Learning & AI",
    skills: [
      { name: "TensorFlow/Keras", level: 5 },
      { name: "PyTorch", level: 5 },
      { name: "Scikit-learn", level: 5 },
      { name: "NLP", level: 5 },
    ],
  },
  {
    icon: Layers,
    title: "Web Development",
    skills: [
      { name: "React/Next.js", level: 10 },
      { name: "Node.js", level: 10 },
      { name: "REST APIs", level: 0 },
      { name: "GraphQL", level: 0 },
    ],
  },
  {
    icon: Database,
    title: "Data & Tools",
    skills: [
      { name: "SQL/NoSQL", level: 0 },
      { name: "Docker/Kubernetes", level: 0 },
      { name: "Git/GitHub", level: 0 },
      { name: "AWS/Cloud", level: 0 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">
              Skills & <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building intelligent software solutions
            </p>
            <div className="w-20 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="bg-background p-8 rounded-lg border border-border hover-lift animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                  </div>

                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-foreground font-medium">{skill.name}</span>
                          <span className="text-primary font-semibold">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
