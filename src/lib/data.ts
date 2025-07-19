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
];

export const libraryResources: LibraryResource[] = [
  {
    id: "lib1",
    title: "Basics of Entrepreneurship",
    description: "A comprehensive guide on starting and running a small business in the Congolese economic landscape.",
    category: "Business",
  },
  {
    id: "lib2",
    title: "Advanced French Grammar",
    description: "Perfect your French with this guide covering complex grammar rules and professional writing.",
    category: "Language",
  },
  {
id: "lib3",
    title: "Introduction to Python Programming",
    description: "A beginner-friendly resource to start your journey in programming with Python.",
    category: "Technology",
  },
  {
    id: "lib4",
    title: "CV Writing and Interview Skills",
    description: "Tips and tricks to create a winning CV and excel in job interviews.",
    category: "Career",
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
