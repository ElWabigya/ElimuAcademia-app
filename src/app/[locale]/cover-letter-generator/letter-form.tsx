"use client";

import { useActionState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createCoverLetter } from "@/app/cover-letter-generator/actions";
import { Loader2 } from "lucide-react";
import { userProfile } from "@/lib/data";
import { useTranslations } from 'next-intl';

type LetterState = {
  data?: { coverLetter: string };
  error?: any;
};

const initialState: LetterState = {};

export function LetterForm() {
  const t = useTranslations('CoverLetterGenerator.form');
  const [state, formAction, isPending] = useActionState(createCoverLetter, initialState);
  
  // Note: userProfile is static data. In a real app, this would come from an authenticated user session.
  const translatedSkills = userProfile.skills.join(', ');

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={formAction}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{t('cardTitle')}</CardTitle>
            <CardDescription>{t('cardDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="userName">{t('userName.label')}</Label>
                    <Input id="userName" name="userName" defaultValue={userProfile.name} required />
                    {state.error?.userName && <p className="text-sm font-medium text-destructive">{state.error.userName[0]}</p>}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="companyName">{t('companyName.label')}</Label>
                    <Input id="companyName" name="companyName" placeholder={t('companyName.placeholder')} required />
                    {state.error?.companyName && <p className="text-sm font-medium text-destructive">{state.error.companyName[0]}</p>}
                </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="userSkills">{t('userSkills.label')}</Label>
              <Input id="userSkills" name="userSkills" defaultValue={translatedSkills} required />
              {state.error?.userSkills && <p className="text-sm font-medium text-destructive">{state.error.userSkills[0]}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="jobDescription">{t('jobDescription.label')}</Label>
              <Textarea id="jobDescription" name="jobDescription" placeholder={t('jobDescription.placeholder')} className="min-h-[150px]" required />
              {state.error?.jobDescription && <p className="text-sm font-medium text-destructive">{state.error.jobDescription[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('submitButton')}
            </Button>
          </CardFooter>
        </Card>
      </form>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">{t('generatedLetterCardTitle')}</CardTitle>
          <CardDescription>{t('generatedLetterCardDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {isPending ? (
             <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : state.data?.coverLetter ? (
            <Textarea
              readOnly
              className="prose dark:prose-invert whitespace-pre-wrap text-sm h-full"
              value={state.data.coverLetter}
            />
          ) : (
            <div className="text-sm text-muted-foreground text-center h-full flex items-center justify-center p-4 rounded-lg border-dashed border-2">
              {t('waitingForLetter')}
            </div>
          )}
          {state.error?._form && (
            <p className="mt-2 text-sm font-medium text-destructive">{state.error._form[0]}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
