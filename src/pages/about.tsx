import { CollapsibleCard } from "../features/card";

const skills = [
  { name: "React", detail: "Building interactive UIs with hooks, context, and component composition." },
  { name: "TypeScript", detail: "Writing type-safe code to catch bugs early and improve maintainability." },
  { name: "Tailwind CSS", detail: "Rapidly styling responsive interfaces with utility-first classes." },
  { name: "Node.js", detail: "Building backend APIs and server-side logic." },
];

export function About() {
  return (
    <section id="about" className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">About Me</h2>
      <p className="text-gray-600 mb-8">
        I'm a full-stack web developer passionate about crafting responsive, user-friendly applications with React, TypeScript, and Node.js. I specialize in building sleek interfaces and seamless web experiences, and I'm currently looking for full-time frontend or full-stack software development roles.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <CollapsibleCard key={skill.name} title={skill.name}>
            {skill.detail}
          </CollapsibleCard>
        ))}
      </div>
    </section>
  );
}