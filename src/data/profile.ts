export const profile = {
  name: "Marc Caiphe",
  title: "Senior Full-Stack Engineer",
  headline:
    "Senior Full-Stack Engineer with 9+ years of experience building scalable, high-performance applications and leading backend teams.",
  about:
    "A results-driven problem solver, effective communicator, and collaborative team player, skilled at tackling complex challenges.",
  location: "Durban, South Africa",
  email: "caipheilunga@gmail.com",
  phone: "+27 64 202 5714",
  phoneHref: "tel:+27642025714",
  linkedin: "https://www.linkedin.com/in/marc-caiphe-3458b4165/",
  github: "",
  cvPath: "/Marc-caiphe-resume.pdf",
  portrait: "/marc-portrait.png",
  yearsExperience: 9,
} as const;

export const stats: { label: string; value: string }[] = [
  { label: "Years Experience", value: "9+" },
  { label: "Companies", value: "3" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
