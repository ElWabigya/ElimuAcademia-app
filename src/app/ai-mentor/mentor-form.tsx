"use client";

import { useState } from "react";
import { useFormState } from "react-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getExplanation } from "./actions";
import { Loader2 } from "lucide-react";

type ExplanationState = {
  data?: { explanation: string };
  error?: any;
};

const initialState: ExplanationState = {};

export function MentorForm() {
  const [state, formAction] = useFormState(getExplanation, initialState);
  const [loading, setLoading] = useState(false);

  const handleFormAction = (formData: FormData) => {
    setLoading(true);
    formAction(formData);
  };
  
  // This is a bit of a hack to reset loading state when the form action completes
  if (loading && (state.data || state.error)) {
    setLoading(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={handleFormAction}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Ask the Mentor</CardTitle>
            <CardDescription>Describe what you want to learn about.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="topic">Topic</Label>
              <Textarea id="topic" name="topic" placeholder="e.g., Photosynthesis, The Pythagorean Theorem, Congolese Independence" required />
              {state.error?.topic && <p className="text-sm font-medium text-destructive">{state.error.topic[0]}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="studentContext">About You (Optional)</Label>
              <Textarea id="studentContext" name="studentContext" placeholder="e.g., I'm a high school student preparing for exams." />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="congoContext">Local Context (Optional)</Label>
              <Textarea id="congoContext" name="congoContext" placeholder="e.g., Use examples about farming in the Kivu region." />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Explanation
            </Button>
          </CardFooter>
        </Card>
      </form>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Explanation</CardTitle>
          <CardDescription>The AI Mentor's explanation will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loading ? (
             <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : state.data?.explanation ? (
            <div className="prose dark:prose-invert whitespace-pre-wrap text-sm">
                {state.data.explanation}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground text-center h-full flex items-center justify-center">
              Your explanation is waiting.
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
