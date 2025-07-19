import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, BrainCircuit, FileScan, Library, Mail } from "lucide-react";
import Link from "next/link";


const features = [
  {
    title: "AI Mentor",
    description: "Get personalized help on any educational topic.",
    icon: BrainCircuit,
    href: "/ai-mentor",
    color: "text-blue-500",
  },
  {
    title: "CV Analysis",
    description: "Receive AI-driven feedback to improve your CV.",
    icon: FileScan,
    href: "/cv-analysis",
    color: "text-green-500",
  },
  {
    title: "Cover Letter Generator",
    description: "Create compelling cover letters tailored to job descriptions.",
    icon: Mail,
    href: "/cover-letter-generator",
    color: "text-purple-500",
  },
  {
    title: "Job Listings",
    description: "Browse job opportunities to find your next career move.",
    icon: Briefcase,
    href: "/jobs",
    color: "text-orange-500",
  },
  {
    title: "Resource Library",
    description: "Access a rich library of educational guides and materials.",
    icon: Library,
    href: "/library",
    color: "text-red-500",
  },
];


export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
                <p className="text-muted-foreground">Welcome to ElimuKwetu Hub. Here are your tools.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                    <Link href={feature.href} key={feature.title} className="group">
                        <Card className="h-full transition-all group-hover:shadow-lg group-hover:-translate-y-1">
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>{feature.description}</CardDescription>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
