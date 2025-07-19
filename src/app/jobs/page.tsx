import { JobList } from "./job-list";
import { jobs } from "@/lib/data";

export default function JobsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">Job Listings</h2>
        <p className="text-muted-foreground">
          Find your next career opportunity.
        </p>
      </div>
      <JobList initialJobs={jobs} />
    </div>
  );
}
