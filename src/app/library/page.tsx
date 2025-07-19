import { libraryResources } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";

export default function LibraryPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight font-headline">Resource Library</h2>
        <p className="text-muted-foreground">
          Access guides, summaries, and educational materials.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {libraryResources.map(resource => (
          <Card key={resource.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <BookOpen className="h-8 w-8 text-primary mb-4" />
                  <Badge variant="outline">{resource.category}</Badge>
              </div>
              <CardTitle className="font-headline text-xl">{resource.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{resource.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
