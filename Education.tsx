import { GraduationCap, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const educationData = [
  {
    type: "degree",
    institution: "University of the Cordilleras",
    degree: "Bachelor of Science in Computer Science",
    period: "2025 - present",
    description: " Focus on software engineering, algorithms, and data structures.",
  },
  {
    type: "degree",
    institution: "Undisclosed",
    degree: "Master of Science in Artificial Intelligence",
    period: "2028 - present",
    description: "Specialized in machine learning, deep learning, and neural networks. Thesis on computer vision applications.",
  },
];

const certificates = [
  {
    title: "CS50: Introduction to Computer Science",
    issuer: "HarvardX",
    year: "2023",
  },
  {
    title: "Introduction to Artificial intellegence with Phython",
    issuer: "HarvardX",
    year: "2026",
  },
  {
    title: "Data Science: Building Machine Learning Models",
    issuer: "HarvardX",
    year: "2026",
  },
  {
    title: "Machine Learning and AI with phython",
    issuer: "HarvardX",
    year: "2026",
  },
];

const Education = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">
              Education & <span className="gradient-text">Certifications</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Continuous learning and professional development journey
            </p>
            <div className="w-20 h-1 bg-primary mx-auto" />
          </div>

          {/* Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 animate-fade-in-left">
              <GraduationCap className="text-primary" size={32} />
              <h3 className="text-3xl font-bold">Education</h3>
            </div>

            <div className="space-y-6">
              {educationData.map((edu, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover-lift animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl gradient-text mb-2">
                          {edu.degree}
                        </CardTitle>
                        <CardDescription className="text-lg text-foreground font-medium">
                          {edu.institution}
                        </CardDescription>
                      </div>
                      <span className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium">
                        {edu.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 animate-fade-in-left">
              <Award className="text-primary" size={32} />
              <h3 className="text-3xl font-bold">Certifications</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {certificates.map((cert, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover-lift animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <CardTitle className="text-xl gradient-text">{cert.title}</CardTitle>
                    <CardDescription className="text-foreground font-medium">
                      {cert.issuer}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium">
                      {cert.year}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
