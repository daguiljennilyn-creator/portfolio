import { Card } from "../features/card";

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
  },
];

export function Resume() {
  return (
    <section id="resume" className="py-16 max-w-4xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6">Resume</h2>

      <h3 className="text-xl font-semibold mb-3">Experience</h3>
      <div className="space-y-4 mb-10">
        {experience.map((job) => (
          <Card key={job.role}>
            <div className="flex justify-between items-start mb-1">
              <h4 className="font-semibold">{job.role} · {job.company}</h4>
              <span className="text-sm text-gray-500">{job.period}</span>
            </div>
            <p className="text-gray-600 text-sm">{job.description}</p>
          </Card>
        ))}
      </div>

      <h3 className="text-xl font-semibold mb-3">Education</h3>
      <div className="space-y-4">
        {education.map((edu) => (
          <Card key={edu.school}>
            <div className="flex justify-between items-start">
              <h4 className="font-semibold">{edu.degree} · {edu.school}</h4>
              <span className="text-sm text-gray-500">{edu.period}</span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}