import { CvForm } from "./cv-form";

export default function CvAnalysisPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">CV Analysis</h2>
        <p className="text-muted-foreground">
          Upload your CV to get actionable feedback from our AI career advisor.
        </p>
      </div>
      <CvForm />
    </div>
  );
}
