import { MentorForm } from "./mentor-form";
import { useTranslations } from 'next-intl';

export default function AiMentorPage() {
  const t = useTranslations('AiMentor');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">{t('title')}</h2>
        <p className="text-muted-foreground">
          {t('description')}
        </p>
      </div>
      <MentorForm />
    </div>
  );
}
