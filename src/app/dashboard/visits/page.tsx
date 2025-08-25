'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Upload, FileDown, MoreVertical, Calendar as CalendarIcon, User } from "lucide-react";

const visits = [
  { doctor: "Dr. Emily Carter", hospital: "City General Hospital", date: "2023-10-25", status: "Completed", material: "brochure.pdf" },
  { doctor: "Dr. Ben Adams", hospital: "Sunset Medical Center", date: "2023-10-24", status: "Completed", material: "presentation.pdf" },
  { doctor: "Dr. Chloe Davis", hospital: "Mountain View Clinic", date: "2023-10-22", status: "Completed", material: "research_paper.pdf" },
];

export default function VisitsPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Log a New Visit</CardTitle>
            <CardDescription>Record your visit with a doctor.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="doctor">Doctor</Label>
              <Select>
                <SelectTrigger id="doctor">
                  <SelectValue placeholder="Select a doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dr-carter">Dr. Emily Carter</SelectItem>
                  <SelectItem value="dr-adams">Dr. Ben Adams</SelectItem>
                  <SelectItem value="dr-davis">Dr. Chloe Davis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date of Visit</Label>
              <Input id="date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Visit Notes</Label>
              <Textarea id="notes" placeholder="e.g., Discussed new device features..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="materials">Upload Materials</Label>
              <div className="flex items-center justify-center w-full">
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PDF, DOCX, etc. (MAX. 10MB)</p>
                    </div>
                    <Input id="dropzone-file" type="file" className="hidden" />
                </label>
              </div> 
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Log Visit</Button>
          </CardFooter>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Past Visits</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead><User className="inline-block h-4 w-4 mr-1" /> Doctor</TableHead>
                  <TableHead><CalendarIcon className="inline-block h-4 w-4 mr-1" /> Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visits.map((visit) => (
                  <TableRow key={visit.doctor}>
                    <TableCell>
                      <div className="font-medium">{visit.doctor}</div>
                      <div className="text-sm text-muted-foreground">{visit.hospital}</div>
                    </TableCell>
                    <TableCell>{visit.date}</TableCell>
                    <TableCell><Badge variant="accent">{visit.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <FileDown className="h-4 w-4" />
                        <span className="sr-only">Download Material</span>
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                        <span className="sr-only">More</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
