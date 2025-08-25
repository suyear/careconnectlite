'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, MoreHorizontal, Video, Users } from "lucide-react";

const activities = [
  { title: "Online Lecture: New Cardiology Treatments", type: "Online Lecture", date: "2023-10-26", scope: "All Doctors", creator: "Admin" },
  { title: "In-Hospital Workshop: Surgical Techniques", type: "Offline Activity", date: "2023-10-28", scope: "City Hospital", creator: "Sales Assistant" },
  { title: "Patient Education Seminar", type: "Online Classroom", date: "2023-11-05", scope: "Dr. Smith's Patients", creator: "Dr. Smith" },
];

function ActivityCard({ activity }: { activity: typeof activities[0] }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>{activity.title}</CardTitle>
        <CardDescription>Created by {activity.creator}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
            {activity.type.includes('Online') ? <Video className="h-4 w-4" /> : <Users className="h-4 w-4" />}
            <span>{activity.type}</span>
        </div>
        <span>{activity.date}</span>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <span className="text-sm">Scope: {activity.scope}</span>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ActivitiesPage() {
  return (
    <Tabs defaultValue="all">
      <div className="flex justify-between items-center">
        <TabsList>
          <TabsTrigger value="all">All Activities</TabsTrigger>
          <TabsTrigger value="create">
            <PlusCircle className="mr-2 h-4 w-4" /> Create New
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="all" className="mt-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, i) => <ActivityCard key={i} activity={activity} />)}
        </div>
      </TabsContent>
      <TabsContent value="create" className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Create a New Activity</CardTitle>
            <CardDescription>Fill in the details to schedule a new activity.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Activity Title</Label>
                <Input id="title" placeholder="e.g., Online Lecture" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Activity Type</Label>
                <Select>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online-lecture">Online Lecture</SelectItem>
                    <SelectItem value="online-classroom">Online Classroom</SelectItem>
                    <SelectItem value="offline-activity">Offline Activity (In-hospital)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="scope">Activity Scope</Label>
              <Select>
                <SelectTrigger id="scope">
                  <SelectValue placeholder="Select scope (hospitals, doctors, etc.)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-hospitals">All Hospitals</SelectItem>
                  <SelectItem value="city-hospital">City Hospital</SelectItem>
                  <SelectItem value="all-doctors">All Doctors</SelectItem>
                  <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Provide a brief description of the activity." />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Create Activity</Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
