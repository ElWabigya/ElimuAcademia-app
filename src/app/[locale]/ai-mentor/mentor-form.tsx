"use client";

import { useActionState, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getExplanation } from "@/app/ai-mentor/actions";
import { Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslations } from 'next-intl';

type ExplanationState = {
  data?: { explanation: string };
  error?: any;
};

const initialState: ExplanationState = {};

export function MentorForm() {
  const t = useTranslations('AiMentor.form');
  const [state, formAction, isPending] = useActionState(getExplanation, initialState);
  const [schoolLevel, setSchoolLevel] = useState("");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={formAction}>
        <input type="hidden" name="schoolLevel" value={schoolLevel} />
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{t('cardTitle')}</CardTitle>
            <CardDescription>{t('cardDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="topic">{t('topic.label')}</Label>
              <Textarea id="topic" name="topic" placeholder={t('topic.placeholder')} required />
              {state.error?.topic && <p className="text-sm font-medium text-destructive">{state.error.topic[0]}</p>}
            </div>
            <div className="grid gap-2">
                <Label htmlFor="schoolLevel">{t('schoolLevel.label')}</Label>
                 <Select onValueChange={setSchoolLevel} required>
                    <SelectTrigger id="schoolLevel">
                        <SelectValue placeholder={t('schoolLevel.placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Primary">{t('schoolLevel.primary')}</SelectItem>
                        <SelectItem value="Secondary">{t('schoolLevel.secondary')}</SelectItem>
                        <SelectItem value="University">{t('schoolLevel.university')}</SelectItem>
                         <SelectItem value="Professional">{t('schoolLevel.professional')}</SelectItem>
                    </SelectContent>
                </Select>
                {state.error?.schoolLevel && <p className="text-sm font-medium text-destructive">{state.error.schoolLevel[0]}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="studentContext">{t('studentContext.label')}</Label>
              <Textarea id="studentContext" name="studentContext" placeholder={t('studentContext.placeholder')} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="congoContext">{t('congoContext.label')}</Label>
              <Textarea id="congoContext" name="congoContext" placeholder={t('congoContext.placeholder')} />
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
          <CardTitle className="font-headline text-2xl">{t('explanationCardTitle')}</CardTitle>
          <CardDescription>{t('explanationCardDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {isPending ? (
             <div className="space-y-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
             </div>
          ) : state.data?.explanation ? (
            <div className="prose dark:prose-invert whitespace-pre-wrap text-sm">
                {state.data.explanation}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground text-center h-full flex items-center justify-center">
              {t('waitingForExplanation')}
            </div>
          )}
          {state.error?._form && (
            <p className="text-sm font-medium text-destructive">{state.error._form[0]}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
