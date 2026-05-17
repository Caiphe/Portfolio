export type EducationItem = {
  qualification: string;
  institution: string;
  period: string;
  location?: string;
};

export const education: EducationItem[] = [
  {
    qualification: "Diploma in Information Technology",
    institution: "Durban University of Technology",
    period: "Jan 2014 – Dec 2016",
    location: "Durban, South Africa",
  },
  {
    qualification: "High School Diploma",
    institution: "ISP High School",
    period: "December 2008",
    location: "DRC Congo",
  },
];
