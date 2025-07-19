import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Briefcase, FileScan, Library, Mail, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "AI Mentor",
    description: "Get personalized educational support. Our AI tutor adapts to your learning needs with examples from the Congolese context.",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    href: "/ai-mentor",
    cta: "Start Learning",
  },
  {
    title: "CV Analysis",
    description: "Upload your CV to receive actionable feedback tailored to the local job market, helping you stand out to employers.",
    icon: <FileScan className="h-8 w-8 text-primary" />,
    href: "/cv-analysis",
    cta: "Analyze CV",
  },
  {
    title: "Cover Letter Generator",
    description: "Create customized cover letters for job applications. Our AI tailors them to the job description and Congolese context.",
    icon: <Mail className="h-8 w-8 text-primary" />,
    href: "/cover-letter-generator",
    cta: "Generate Letter",
  },
  {
    title: "Job Listings",
    description: "Browse and search for job opportunities. Filter by skills and location to find your next career move.",
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    href: "/jobs",
    cta: "Find Jobs",
  },
  {
    title: "Offline Library",
    description: "Access a wealth of educational resources, summaries, and guides, available even without an internet connection.",
    icon: <Library className="h-8 w-8 text-primary" />,
    href: "/library",
    cta: "Browse Library",
  },
  {
    title: "User Profile",
    description: "Manage your profile, skills, education, and store your CV for easy access and application.",
    icon: <User className="h-8 w-8 text-primary" />,
    href: "/profile",
    cta: "View Profile",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">Welcome to Your Dashboard</h2>
        <p className="text-muted-foreground">Your hub for learning and career growth in Congo.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              {feature.icon}
              <div className="grid gap-1">
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow">
              <CardDescription className="flex-grow">{feature.description}</CardDescription>
              <Button asChild className="mt-4 w-full">
                <Link href={feature.href}>{feature.cta}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
