import { MentorForm } from "./mentor-form";

export default function AiMentorPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">AI Mentor</h2>
        <p className="text-muted-foreground">
          Need help with a topic? Our AI tutor can explain it using examples relevant to you.
        </p>
      </div>
      <MentorForm />
    </div>
  );
}
