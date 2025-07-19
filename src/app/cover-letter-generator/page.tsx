import { LetterForm } from "./letter-form";

export default function CoverLetterGeneratorPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">Cover Letter Generator</h2>
        <p className="text-muted-foreground">
          Create a compelling cover letter tailored to a specific job.
        </p>
      </div>
      <LetterForm />
    </div>
  );
}
