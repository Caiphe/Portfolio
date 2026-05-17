export type Role = {
  title: string;
  company?: string;
  period: string;
  location?: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: "Backend Team Lead",
    period: "January 2021 – Present",
    bullets: [
      "Designing, developing, and maintaining robust, scalable, and secure Django-based applications.",
      "Creating and managing models, views, serializers, and Django REST framework APIs.",
      "Making key architectural decisions, including database design and API structures.",
      "Defining best practices, coding standards, and development workflows for the team.",
      "Reviewing pull requests and ensuring high-quality code through rigorous testing.",
      "Implementing authentication, authorisation, and security best practices.",
      "Writing efficient database queries and optimising performance using PostgreSQL, MySQL, or SQLite.",
      "Evaluating and integrating third-party services, APIs, and tools.",
    ],
  },
  {
    title: "PHP Web Developer",
    period: "August 2018 – December 2020",
    bullets: [
      "Developing, maintaining, and optimising websites and web applications using PHP (WordPress).",
      "Designing scalable, maintainable, and secure Laravel-based applications.",
      "Writing clean, efficient, and well-documented Laravel code.",
      "Working with MySQL for database design, queries, and performance optimisation.",
      "Integrating third-party APIs and external services.",
      "Debugging and troubleshooting PHP-based applications.",
    ],
  },
  {
    title: "Web Developer & Designer (Intern → Junior)",
    period: "February 2017 – July 2018",
    bullets: [
      "Designing and developing front-end websites that align with client requirements.",
      "Developing user-friendly interfaces using HTML5, CSS (SASS/LESS), and JavaScript.",
      "Creating visual assets — logos, banners, icons, and marketing materials.",
      "Working with stakeholders to understand project requirements and deliver high-quality web solutions.",
    ],
  },
];
