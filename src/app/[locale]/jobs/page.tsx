import { JobList } from "./job-list";
import { jobs } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslations } from 'next-intl';

export default function JobsPage() {
  const t = useTranslations('Jobs');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">{t('title')}</h2>
        <p className="text-muted-foreground">
          {t('description')}
        </p>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="text-xl font-headline">{t('externalResources.title')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button asChild variant="outline">
            <Link href="https://tutosinfo.fr/poste/" target="_blank" rel="noopener noreferrer">
              {t('externalResources.emploiRdc')}
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="https://www.onem.cd" target="_blank" rel="noopener noreferrer">
              {t('externalResources.onem')}
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <JobList initialJobs={jobs} />
    </div>
  );
}
