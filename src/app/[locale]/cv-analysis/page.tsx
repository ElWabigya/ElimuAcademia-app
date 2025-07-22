import { CvForm } from "./cv-form";
import { useTranslations } from 'next-intl';

export default function CvAnalysisPage() {
  const t = useTranslations('CvAnalysis');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">{t('title')}</h2>
        <p className="text-muted-foreground">
          {t('description')}
        </p>
      </div>
      <CvForm />
    </div>
  );
}
