"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getExplanation } from "./actions";
import { Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

type ExplanationState = {
  data?: { explanation: string };
  error?: any;
};

const initialState: ExplanationState = {};

export function MentorForm() {
  const [state, formAction, isPending] = useActionState(getExplanation, initialState);
  const [schoolLevel, setSchoolLevel] = useState("");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={formAction}>
        <input type="hidden" name="schoolLevel" value={schoolLevel} />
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
                <Label htmlFor="schoolLevel">School Level</Label>
                 <Select onValueChange={setSchoolLevel} required>
                    <SelectTrigger id="schoolLevel">
                        <SelectValue placeholder="Select your level..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Primary">Primary</SelectItem>
                        <SelectItem value="Secondary">Secondary</SelectItem>
                        <SelectItem value="University">University</SelectItem>
                         <SelectItem value="Professional">Professional</SelectItem>
                    </SelectContent>
                </Select>
                {state.error?.schoolLevel && <p className="text-sm font-medium text-destructive">{state.error.schoolLevel[0]}</p>}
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
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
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
