import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, BrainCircuit, FileScan, Library, Mail } from "lucide-react";
import Link from "next/link";
import { useTranslations } from 'next-intl';

export default function DashboardPage() {
    const t = useTranslations('Dashboard');

    const features = [
      {
        title: t('features.aiMentor.title'),
        description: t('features.aiMentor.description'),
        icon: BrainCircuit,
        href: "/ai-mentor",
        color: "text-blue-500",
      },
      {
        title: t('features.cvAnalysis.title'),
        description: t('features.cvAnalysis.description'),
        icon: FileScan,
        href: "/cv-analysis",
        color: "text-green-500",
      },
      {
        title: t('features.coverLetter.title'),
        description: t('features.coverLetter.description'),
        icon: Mail,
        href: "/cover-letter-generator",
        color: "text-purple-500",
      },
      {
        title: t('features.jobListings.title'),
        description: t('features.jobListings.description'),
        icon: Briefcase,
        href: "/jobs",
        color: "text-orange-500",
      },
      {
        title: t('features.library.title'),
        description: t('features.library.description'),
        icon: Library,
        href: "/library",
        color: "text-red-500",
      },
    ];

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight font-headline">{t('title')}</h2>
                <p className="text-muted-foreground">{t('description')}</p>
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
