export type ExpertiseGroup = {
  title: string;
  items: string[];
};

export const expertise: ExpertiseGroup[] = [
  {
    title: "Backend Development",
    items: ["PHP (Laravel)", "Python (Django)", "Django REST Framework"],
  },
  {
    title: "Frontend Development",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Responsive Web Design",
    ],
  },
  {
    title: "Web Technologies",
    items: ["HTML5", "CSS3", "Sass & Less", "Tailwind CSS"],
  },
  {
    title: "Database Management",
    items: ["PostgreSQL", "MySQL", "Microsoft SQL Server"],
  },
  {
    title: "API Development & Integration",
    items: [
      "RESTful APIs",
      "Scalable Service Design",
      "Third-Party API Integration",
      "Authentication & Authorisation",
    ],
  },
  {
    title: "Asynchronous Processing & Queues",
    items: [
      "Background Jobs",
      "Message Queues",
      "Event-Driven Architecture",
      "Redis Queues",
      "RabbitMQ",
    ],
  },
  {
    title: "DevOps & Infrastructure",
    items: ["CI/CD Pipelines", "Docker", "Deployment Workflows"],
  },
  {
    title: "Version Control",
    items: ["Git", "GitHub", "Bitbucket"],
  },
  {
    title: "Security & Reliability",
    items: [
      "Secure Coding Practices",
      "Application Security Standards",
      "Debugging & Troubleshooting",
      "Reliability-Focused Development",
      "Dependency Hygiene",
    ],
  },
  {
    title: "Developer Productivity & AI Tooling",
    items: [
      "Cursor AI",
      "Claude AI",
      "GitHub Copilot",
      "SonarQube",
      "AI-Assisted Development",
      "Code Quality Automation",
    ],
  },
  {
    title: "Problem Solving & System Thinking",
    items: [
      "Analytical Thinking",
      "Scalability Planning",
      "Complex System Design",
      "Performance Tuning",
      "Root-Cause Analysis",
      "System Architecture",
      "Code Review & Mentoring",
    ],
  },
];
