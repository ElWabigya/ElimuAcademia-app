import { libraryResources } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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
          <Card key={resource.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <BookOpen className="h-8 w-8 text-primary mb-4" />
                  <Badge variant="outline">{resource.category}</Badge>
              </div>
              <CardTitle className="font-headline text-xl">{resource.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{resource.description}</CardDescription>
            </CardContent>
            {resource.link && (
                 <CardFooter>
                    <Button asChild className="w-full">
                        <Link href={resource.link} target="_blank" rel="noopener noreferrer">
                            Visit Resource <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
