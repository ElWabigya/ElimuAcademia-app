"use client";

import { useState } from "react";
import { useFormState } from "react-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createCoverLetter } from "./actions";
import { Loader2 } from "lucide-react";
import { userProfile } from "@/lib/data";

type LetterState = {
  data?: { coverLetter: string };
  error?: any;
};

const initialState: LetterState = {};

export function LetterForm() {
  const [state, formAction] = useFormState(createCoverLetter, initialState);
  const [loading, setLoading] = useState(false);

  const handleFormAction = (formData: FormData) => {
    setLoading(true);
    formAction(formData);
  };
  
  if (loading && (state.data || state.error)) {
    setLoading(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={handleFormAction}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Job & Skill Details</CardTitle>
            <CardDescription>Provide the necessary information to generate your cover letter.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="userName">Your Name</Label>
                    <Input id="userName" name="userName" defaultValue={userProfile.name} required />
                    {state.error?.userName && <p className="text-sm font-medium text-destructive">{state.error.userName[0]}</p>}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input id="companyName" name="companyName" placeholder="e.g., CongoTech Solutions" required />
                    {state.error?.companyName && <p className="text-sm font-medium text-destructive">{state.error.companyName[0]}</p>}
                </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="userSkills">Your Skills (comma-separated)</Label>
              <Input id="userSkills" name="userSkills" defaultValue={userProfile.skills.join(', ')} required />
              {state.error?.userSkills && <p className="text-sm font-medium text-destructive">{state.error.userSkills[0]}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="jobDescription">Job Description</Label>
              <Textarea id="jobDescription" name="jobDescription" placeholder="Paste the full job description here..." className="min-h-[150px]" required />
              {state.error?.jobDescription && <p className="text-sm font-medium text-destructive">{state.error.jobDescription[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Cover Letter
            </Button>
          </CardFooter>
        </Card>
      </form>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Generated Cover Letter</CardTitle>
          <CardDescription>Your tailored cover letter will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loading ? (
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
              Your cover letter is waiting.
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
