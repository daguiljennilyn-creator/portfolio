import { CollapsibleCard } from "../features/card";
import { Button } from "../features/button";

const experience = [
  {
    role: "Frontend Developer",
    company: "Company Name",
    period: "2023 — Present",
    description: "Brief description of what you did in this role.",
  },
];

const education = [
  {
    school: "School Name",
    degree: "Degree / Course",
    period: "20XX — 20XX",
    description: "Relevant coursework, achievements, or honors here.",
  },
];

export function Resume() {
  return (
    <section id="resume" className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold">Resume</h2>
        <Button className="w-full sm:w-auto" onClick={() => window.open("/resume.pdf", "_blank")}>
          Download PDF
        </Button>
      </div>

      <h3 className="text-xl font-semibold mb-3">Experience</h3>
      <div className="space-y-4 mb-10">
        {experience.map((job) => (
          <CollapsibleCard
            key={job.role}
            title={`${job.role} · ${job.company}`}
            subtitle={job.period}
          >
            {job.description}
          </CollapsibleCard>
        ))}
      </div>

      <h3 className="text-xl font-semibold mb-3">Education</h3>
      <div className="space-y-4">
        {education.map((edu) => (
          <CollapsibleCard
            key={edu.school}
            title={`${edu.degree} · ${edu.school}`}
            subtitle={edu.period}
          >
            {edu.description}
          </CollapsibleCard>
        ))}
      </div>
    </section>
  );
}