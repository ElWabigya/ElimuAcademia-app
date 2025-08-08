"use client";

import { useActionState, useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getCvFeedback } from "@/app/cv-analysis/actions";
import { Loader2, Upload } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslations } from 'next-intl';

type FeedbackState = {
  data?: { feedback: string };
  error?: any;
};

const initialState: FeedbackState = {};

export function CvForm() {
  const t = useTranslations('CvAnalysis.form');
  const [state, formAction, isPending] = useActionState(getCvFeedback, initialState);
  const [fileName, setFileName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [sector, setSector] = useState("");


  useEffect(() => {
    if (state.error?._form || state.data) {
        formRef.current?.reset();
        setFileName("");
    }
  }, [state]);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    } else {
      setFileName("");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form ref={formRef} action={formAction}>
        <input type="hidden" name="sector" value={sector} />
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{t('cardTitle')}</CardTitle>
            <CardDescription>{t('cardDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="cv">{t('cvDocument.label')}</Label>
              <Input id="cv" name="cv" type="file" accept="application/pdf" onChange={handleFileChange} required />
              {fileName && <p className="text-sm text-muted-foreground">{t('selectedFile')}: {fileName}</p>}
            </div>
             <div className="grid gap-2">
                <Label htmlFor="sector">{t('sector.label')}</Label>
                 <Select onValueChange={setSector} required>
                    <SelectTrigger id="sector">
                        <SelectValue placeholder={t('sector.placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Technology">{t('sector.technology')}</SelectItem>
                        <SelectItem value="Mining">{t('sector.mining')}</SelectItem>
                        <SelectItem value="NGO/Humanitarian">{t('sector.ngo')}</SelectItem>
                        <SelectItem value="Finance/Banking">{t('sector.finance')}</SelectItem>
                        <SelectItem value="Healthcare">{t('sector.healthcare')}</SelectItem>
                        <SelectItem value="Telecommunications">{t('sector.telecom')}</SelectItem>
                        <SelectItem value="Other">{t('sector.other')}</SelectItem>
                    </SelectContent>
                </Select>
                 {state.error?.sector && <p className="text-sm font-medium text-destructive">{state.error.sector[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending || !sector || !fileName} className="w-full">
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
              {t('submitButton')}
            </Button>
          </CardFooter>
        </Card>
      </form>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">{t('feedbackCardTitle')}</CardTitle>
          <CardDescription>{t('feedbackCardDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {isPending ? (
             <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : state.data?.feedback ? (
            <div className="prose dark:prose-invert whitespace-pre-wrap text-sm">{state.data.feedback}</div>
          ) : (
            <div className="text-sm text-muted-foreground text-center h-full flex items-center justify-center">
              {t('waitingForFeedback')}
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
