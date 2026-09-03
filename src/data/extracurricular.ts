export type Extracurricular = {
  id: string;
  title: string;
  category: string;
  organization: string;
  year: string;
  description: string;
  image: string;
  link: string;
  placeholder: boolean;
};

export const extracurricular: Extracurricular[] = [
  {
    id: "piccell-member",
    title: "Member",
    category: "Photography & Media",
    organization: "PIC Cell (Photography/Media Cell)",
    year: "2024",
    description: "Contributed as a member of the college's Photography/Media Cell during 2nd year.",
    image: "/extracurricular/activity-placeholder.svg",
    link: "",
    placeholder: false,
  },
  {
    id: "piccell-vicehead",
    title: "Vice Head (Social Media)",
    category: "Photography & Media",
    organization: "PIC Cell (Photography/Media Cell)",
    year: "2025",
    description: "Led social media strategy and content for the Photography/Media Cell during 3rd year.",
    image: "/extracurricular/activity-placeholder.svg",
    link: "",
    placeholder: false,
  },
  {
    id: "piccell-lead",
    title: "Lead",
    category: "Photography & Media",
    organization: "PIC Cell (Photography/Media Cell)",
    year: "2026",
    description: "Leading the Photography/Media Cell during 4th year, overseeing coverage and content for college events.",
    image: "/extracurricular/activity-placeholder.svg",
    link: "",
    placeholder: false,
  },
  {
    id: "kriti-coordinator",
    title: "Coordinator",
    category: "Club / Society",
    organization: "Kriti",
    year: "2024",
    description: "Served as a coordinator for Kriti during 2nd year.",
    image: "/extracurricular/activity-placeholder.svg",
    link: "",
    placeholder: false,
  },
  {
    id: "kriti-jointvicehead",
    title: "Joint Vice Head",
    category: "Club / Society",
    organization: "Kriti",
    year: "2025",
    description: "Served as Joint Vice Head for Kriti during 3rd year.",
    image: "/extracurricular/activity-placeholder.svg",
    link: "",
    placeholder: false,
  },
  {
    id: "ranchi-hackathon-2026",
    title: "Media Coverage",
    category: "Event Coverage",
    organization: "Ranchi Hackathon 2026, Sarla Birla University, Ranchi",
    year: "2026",
    description: "Covered Ranchi Hackathon 2026 (17-18 January) at Sarla Birla University, Ranchi, for media and content creation.",
    image: "/extracurricular/activity-placeholder.svg",
    link: "",
    placeholder: false,
  },
];
