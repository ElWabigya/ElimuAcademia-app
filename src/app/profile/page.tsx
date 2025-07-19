import { userProfile } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Briefcase, GraduationCap, FileDown, Edit } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ProfilePage() {
  // NOTE: This will be replaced with authenticated user data
  const initials = userProfile.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">My Profile</h2>
          <p className="text-muted-foreground">
            Manage your personal and professional information.
          </p>
        </div>
        <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-1 flex flex-col gap-6">
            <Card>
                <CardHeader className="items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src={`https://placehold.co/100x100.png`} alt={userProfile.name} data-ai-hint="person"/>
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl font-headline">{userProfile.name}</CardTitle>
                    <CardDescription>{userProfile.email}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                     <Button variant="outline" className="w-full">
                        <FileDown className="mr-2 h-4 w-4" /> Download CV
                    </Button>
                    <Button className="w-full">
                       Upload New CV
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><Briefcase className="h-5 w-5 text-primary" /> Skills</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                        {userProfile.skills.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </div>
                    <Label htmlFor="skills">Add or Edit Skills (comma-separated)</Label>
                    <Input id="skills" defaultValue={userProfile.skills.join(', ')} />
                </CardContent>
            </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent>
                    <Textarea
                        defaultValue={userProfile.bio}
                        placeholder="Tell us about yourself..."
                        className="min-h-[120px]"
                    />
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><GraduationCap className="h-5 w-5 text-primary" /> Education</CardTitle>
                </CardHeader>
                <CardContent>
                    {/* This would be a dynamic list in a real implementation */}
                    {userProfile.education.map((edu, index) => (
                        <div key={index} className="grid gap-2 mb-4 p-4 border rounded-md">
                             <Label htmlFor={`institution-${index}`}>Institution</Label>
                             <Input id={`institution-${index}`} defaultValue={edu.institution} />
                             <Label htmlFor={`degree-${index}`}>Degree</Label>
                             <Input id={`degree-${index}`} defaultValue={edu.degree} />
                             <Label htmlFor={`period-${index}`}>Period</Label>
                             <Input id={`period-${index}`} defaultValue={edu.period} />
                        </div>
                    ))}
                     <Button variant="secondary" className="w-full mt-2">Add Education</Button>
                </CardContent>
            </Card>
            <div className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
            </div>
        </div>
      </div>
    </div>
  );
}
