'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlusCircle, QrCode, MessageSquare, MoreVertical, Search, Upload } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const patients = [
  { name: "John Doe", age: 45, condition: "Hypertension", lastVisit: "2023-10-15", avatar: "https://placehold.co/40x40.png" },
  { name: "Jane Smith", age: 62, condition: "Diabetes Type 2", lastVisit: "2023-10-20", avatar: "https://placehold.co/40x40.png" },
  { name: "Peter Jones", age: 58, condition: "Arrhythmia", lastVisit: "2023-09-30", avatar: "https://placehold.co/40x40.png" },
  { name: "Mary Williams", age: 71, condition: "Post-surgery recovery", lastVisit: "2023-10-22", avatar: "https://placehold.co/40x40.png" },
];

export default function PatientsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Patient Management</CardTitle>
          <CardDescription>View, add, and manage your patients.</CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Patient</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
              <DialogDescription>
                Choose a method to add a new patient to your list.
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="manual" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="manual">Manual Input</TabsTrigger>
                <TabsTrigger value="import">Batch Import</TabsTrigger>
                <TabsTrigger value="qr">Scan QR Code</TabsTrigger>
              </TabsList>
              <TabsContent value="manual" className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+1 234 567 890" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="45" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="condition">Medical Condition</Label>
                    <Input id="condition" placeholder="Hypertension" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="mt-4">Save patient</Button>
                </DialogFooter>
              </TabsContent>
              <TabsContent value="import" className="mt-4">
                 <div className="flex items-center justify-center w-full">
                    <label htmlFor="import-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-10 h-10 mb-4 text-muted-foreground" />
                            <p className="mb-2 text-lg text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-sm text-muted-foreground">CSV or Excel file</p>
                        </div>
                        <Input id="import-file" type="file" className="hidden" />
                    </label>
                  </div>
              </TabsContent>
              <TabsContent value="qr" className="mt-4 flex flex-col items-center justify-center space-y-4 p-8">
                <QrCode className="h-32 w-32 text-muted-foreground"/>
                <p className="text-center text-muted-foreground">Scan the patient's QR code to add them instantly.</p>
                <Button variant="outline">Open Camera</Button>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="relative mb-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search patients..." className="pl-8" />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Condition</TableHead>
              <TableHead>Last Visit</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.name}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={patient.avatar} alt={patient.name} data-ai-hint="patient portrait" />
                      <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{patient.name}</div>
                      <div className="text-sm text-muted-foreground">Age: {patient.age}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{patient.condition}</TableCell>
                <TableCell>{patient.lastVisit}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <MessageSquare className="h-4 w-4" />
                    <span className="sr-only">Message</span>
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
  );
}
