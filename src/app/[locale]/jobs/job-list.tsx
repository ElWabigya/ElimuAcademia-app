"use client";

import { useState, useMemo } from "react";
import type { Job } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useTranslations } from 'next-intl';

export function JobList({ initialJobs }: { initialJobs: Job[] }) {
  const t = useTranslations('Jobs.list');
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const locations = useMemo(() => {
    const allLocations = initialJobs.map(job => job.location);
    return [...new Set(allLocations)];
  }, [initialJobs]);

  const filteredJobs = useMemo(() => {
    return initialJobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesLocation = locationFilter ? job.location === locationFilter : true;
      return matchesSearch && matchesLocation;
    });
  }, [searchTerm, locationFilter, initialJobs]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder={t('searchPlaceholder')}
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
            <Button variant={locationFilter === "" ? "default" : "outline"} onClick={() => setLocationFilter("")}>{t('allLocations')}</Button>
            {locations.map(loc => (
                <Button key={loc} variant={locationFilter === loc ? "default" : "outline"} onClick={() => setLocationFilter(loc)}>
                    {loc}
                </Button>
            ))}
        </div>
      </div>
      
      {filteredJobs.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map(job => (
            <Card key={job.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                <CardDescription>{job.company}</CardDescription>
                <div className="flex items-center text-sm text-muted-foreground pt-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  {job.location}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4">
                <div className="flex flex-wrap gap-2">
                  {job.skills.map(skill => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
                 <Button asChild className="w-full">
                    <Link href="#">{t('viewDetails')}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground">
          <p>{t('noJobsFound')}</p>
        </div>
      )}
    </div>
  );
}
