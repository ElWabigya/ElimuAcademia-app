"use client";

import { useState, useRef } from "react";
import { useFormState } from "react-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getCvFeedback } from "./actions";
import { Loader2, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type FeedbackState = {
  data?: { feedback: string };
  error?: any;
};

const initialState: FeedbackState = {};

export function CvForm() {
  const [state, formAction] = useFormState(getCvFeedback, initialState);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast({
            variant: "destructive",
            title: "Invalid File Type",
            description: "Please upload a PDF file.",
        });
        setFileName("");
        e.target.value = "";
        return;
      }
      setFileName(file.name);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fileInput = event.currentTarget.elements.namedItem("cv") as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (!file) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a CV to upload.",
      });
      return;
    }

    setLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const formData = new FormData();
      formData.append("cvDataUri", reader.result as string);
      formAction(formData);
    };
    reader.onerror = () => {
      toast({
        variant: "destructive",
        title: "File Read Error",
        description: "Could not read the selected file.",
      });
      setLoading(false);
    };
  };

  if (loading && (state.data || state.error)) {
    setLoading(false);
    if(state.error) {
        formRef.current?.reset();
        setFileName("");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form ref={formRef} onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Upload Your CV</CardTitle>
            <CardDescription>Submit your CV in PDF format for analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Label htmlFor="cv">CV Document (PDF only)</Label>
              <Input id="cv" name="cv" type="file" accept="application/pdf" onChange={handleFileChange} required />
              {fileName && <p className="text-sm text-muted-foreground">Selected file: {fileName}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
              Analyze CV
            </Button>
          </CardFooter>
        </Card>
      </form>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Feedback</CardTitle>
          <CardDescription>Actionable feedback on your CV will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loading ? (
             <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : state.data?.feedback ? (
            <div className="prose dark:prose-invert whitespace-pre-wrap text-sm">{state.data.feedback}</div>
          ) : (
            <div className="text-sm text-muted-foreground text-center h-full flex items-center justify-center">
              Your feedback is waiting.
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
