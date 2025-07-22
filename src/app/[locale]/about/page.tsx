import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, BrainCircuit, FileScan, Library, Mail } from 'lucide-react';
import { Link } from '@/navigation';

export default function AboutPage() {
  const t = useTranslations('About');
  const tDashboard = useTranslations('Dashboard');

  const features = [
    {
      title: tDashboard('features.aiMentor.title'),
      description: tDashboard('features.aiMentor.description'),
      icon: BrainCircuit,
      href: "/ai-mentor",
    },
    {
      title: tDashboard('features.cvAnalysis.title'),
      description: tDashboard('features.cvAnalysis.description'),
      icon: FileScan,
      href: "/cv-analysis",
    },
    {
      title: tDashboard('features.coverLetter.title'),
      description: tDashboard('features.coverLetter.description'),
      icon: Mail,
      href: "/cover-letter-generator",
    },
    {
      title: tDashboard('features.jobListings.title'),
      description: tDashboard('features.jobListings.description'),
      icon: Briefcase,
      href: "/jobs",
    },
    {
      title: tDashboard('features.library.title'),
      description: tDashboard('features.library.description'),
      icon: Library,
      href: "/library",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">{t('title')}</h2>
        <p className="text-muted-foreground mt-2">{t('description')}</p>
      </div>

      <Card>
        <CardContent className="p-6 text-sm">
            <p className="mb-4">{t('p1')}</p>
            <p>{t('p2')}</p>
        </CardContent>
      </Card>

      <div>
        <h3 className="text-2xl font-bold tracking-tight font-headline">{t('featuresTitle')}</h3>
         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-4">
            {features.map((feature) => (
                <Link href={feature.href} key={feature.title} className="group">
                    <Card className="h-full transition-all group-hover:shadow-lg group-hover:-translate-y-1">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <feature.icon className="h-8 w-8 text-primary" />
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
    </div>
  );
}
