import { Card } from "../features/card";

const skills = ["React", "TypeScript", "Tailwind CSS", "Node.js"];

export function About() {
  return (
    <section id="about" className="py-16 max-w-4xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6">About Me</h2>
      <p className="text-gray-600 mb-8">
        I'm a full-stack web developer passionate about crafting responsive, user-friendly applications with React, TypeScript, and Node.js. I specialize in building sleek interfaces and seamless web experiences, and I'm currently looking for full-time frontend or full-stack software development roles.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <Card key={skill} className="text-center py-4">
            {skill}
          </Card>
        ))}
      </div>
    </section>
  );
}