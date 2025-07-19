export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
};

export type LibraryResource = {
  id: string;
  title: string;
  description: string;
  category: string;
  link?: string;
};

export type UserProfile = {
  name: string;
  email: string;
  bio: string;
  skills: string[];
  education: {
    institution: string;
    degree: string;
    period: string;
  }[];
};

export const jobs: Job[] = [
  {
    id: "1",
    title: "Junior Web Developer",
    company: "CongoTech Solutions",
    location: "Kinshasa",
    description: "Seeking a motivated junior web developer to join our team. You will be working on various projects for our clients in the banking and telecom sectors.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: "2",
    title: "Marketing Manager",
    company: "Maisha Bora Inc.",
    location: "Lubumbashi",
    description: "We are looking for an experienced marketing manager to develop and implement marketing strategies for our new line of consumer goods.",
    skills: ["Marketing", "Social Media", "SEO", "Content Creation"],
  },
  {
    id: "3",
    title: "Mobile App Developer (Android)",
    company: "Digital Congo",
    location: "Goma",
    description: "Join our innovative team to build and maintain our flagship mobile application for news and media.",
    skills: ["Kotlin", "Android Studio", "Java", "Firebase"],
  },
  {
    id: "4",
    title: "Accountant",
    company: "Umoja Finance",
    location: "Kinshasa",
    description: "A reputable financial institution is seeking a detail-oriented accountant to manage financial records and reports.",
    skills: ["Accounting", "Excel", "Financial Reporting", "Taxation"],
  },
  {
    id: "5",
    title: "Logistics Coordinator",
    company: "Kivu Logistique",
    location: "Bukavu",
    description: "Manage and coordinate the supply chain, including transportation and warehousing, for a growing logistics company.",
    skills: ["Logistics", "Supply Chain", "MS Office", "Communication"],
  },
  {
    id: "6",
    title: "Human Resources Officer",
    company: "Coopérative Minière de Kolwezi",
    location: "Kolwezi",
    description: "Seeking an HR officer to manage recruitment, employee relations, and compliance for our mining operations.",
    skills: ["HR", "Recruitment", "Labor Law", "Administration"],
  },
    {
    id: "7",
    title: "Project Manager (NGO)",
    company: "Uvira Development Initiative",
    location: "Uvira",
    description: "Lead community development projects focusing on education and health initiatives in the South Kivu province.",
    skills: ["Project Management", "NGO", "Grant Writing", "Monitoring & Evaluation"],
  },
  {
    id: "8",
    title: "IT Support Technician",
    company: "Université de Kisangani",
    location: "Kisangani",
    description: "Provide technical support for staff and students, maintaining computer systems and networks across the campus.",
    skills: ["IT Support", "Networking", "Hardware", "Troubleshooting"],
  },
  {
    id: "9",
    title: "Field Officer",
    company: "Action Contre la Faim",
    location: "Beni",
    description: "Implement and monitor humanitarian aid programs in the Beni territory, working closely with local communities.",
    skills: ["Humanitarian Aid", "Field Work", "Community Mobilization", "Reporting"],
  },
];

export const libraryResources: LibraryResource[] = [
  {
    id: "lib1",
    title: "Basics of Entrepreneurship",
    description: "A comprehensive guide on starting and running a small business in the Congolese economic landscape.",
    category: "Business",
    link: "https://doaj.org/subject/a905a5453e2f41b2a9844872c9103e5c",
  },
  {
    id: "lib2",
    title: "Advanced French Grammar",
    description: "Perfect your French with this guide covering complex grammar rules and professional writing.",
    category: "Language",
    link: "https://savoirs.rfi.fr/fr/apprendre-enseigner",
  },
  {
    id: "lib3",
    title: "Introduction to Python Programming",
    description: "A beginner-friendly resource to start your journey in programming with Python.",
    category: "Technology",
    link: "https://github.com/EbookFoundation/free-programming-books",
  },
  {
    id: "lib4",
    title: "CV Writing and Interview Skills",
    description: "Tips and tricks to create a winning CV and excel in job interviews.",
    category: "Career",
    link: "https://www.coursera.org/courses?query=free",
  },
  {
    id: "sci1",
    title: "Flora of the Congo Basin",
    description: "An introduction to the diverse plant life in the Congo rainforest, including common and rare species.",
    category: "Biology",
    link: "https://www.ncbi.nlm.nih.gov/pmc/",
  },
  {
    id: "sci2",
    title: "Congolese Geology and Mining",
    description: "Explore the geological makeup of the DRC and the science behind its vast mineral resources.",
    category: "Geology",
    link: "https://doaj.org/subject/e09e14a51f8a4313936c6411516b3f79",
  },
  {
    id: "sci3",
    title: "Public Health in Central Africa",
    description: "A study on common health challenges and preventive medicine practices relevant to the region.",
    category: "Health",
    link: "https://www.who.int/hype/en/",
  },
  {
    id: "sci4",
    title: "Fundamentals of Tropical Agriculture",
    description: "A guide to sustainable farming practices for key Congolese crops like cassava, maize, and plantains.",
    category: "Agriculture",
    link: "https://www.fao.org/publications/en/",
  },
  {
    id: "sci5",
    title: "The Congo River Ecosystem",
    description: "Learn about the hydrology, aquatic life, and environmental importance of the Congo River.",
    category: "Ecology",
    link: "https://doaj.org/subject/b454942858a74e26935b6028a3f81156",
  },
  {
    id: "sci6",
    title: "Introduction to Renewable Energy",
    description: "Discover the potential for solar, hydro, and biomass energy in the DRC.",
    category: "Physics",
    link: "https://arxiv.org/corr/physics/9711",
  },
];

export const userProfile: UserProfile = {
  name: "Amina Okoro",
  email: "amina.okoro@example.com",
  bio: "Passionate and driven recent graduate with a degree in Computer Science, eager to apply my skills in a dynamic and challenging environment. I am a fast learner with a strong foundation in web development and a keen interest in mobile technologies.",
  skills: ["React", "Node.js", "JavaScript", "Python", "Project Management", "French (fluent)", "English (professional)"],
  education: [
    {
      institution: "University of Kinshasa",
      degree: "Bachelor of Science in Computer Science",
      period: "2019 - 2023",
    },
    {
      institution: "Lycée Salongo",
      degree: "Scientific Diploma",
      period: "2013 - 2019",
    },
  ],
};
