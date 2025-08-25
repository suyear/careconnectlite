'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Activity, UserPlus, Hospital, Stethoscope, Briefcase } from 'lucide-react';

const stats = [
  { title: "New Patients", value: "120", icon: UserPlus, change: "+12.5%" },
  { title: "New Doctors", value: "15", icon: Stethoscope, change: "+5.2%" },
  { title: "Visits This Month", value: "240", icon: Briefcase, change: "-2.1%" },
  { title: "Active Hospitals", value: "8", icon: Hospital, change: "+1" },
];

const chartData = [
  { month: 'Jan', engagement: 186 },
  { month: 'Feb', engagement: 305 },
  { month: 'Mar', engagement: 237 },
  { month: 'Apr', engagement: 273 },
  { month: 'May', engagement: 209 },
  { month: 'Jun', engagement: 214 },
];

const chartConfig = {
  engagement: {
    label: "Engagement",
    color: "hsl(var(--primary))",
  },
};

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Hospital Engagement</CardTitle>
            <CardDescription>Monthly engagement levels across hospitals.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="engagement" fill="var(--color-engagement)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest activities from doctors and assistants.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Online Lecture: New Cardiology Treatments</p>
                  <p className="text-sm text-muted-foreground">Dr. Emily Carter - 2 days ago</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">In-Hospital Workshop</p>
                  <p className="text-sm text-muted-foreground">Community General Hospital - 3 days ago</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Patient Education Seminar</p>
                  <p className="text-sm text-muted-foreground">Dr. Ben Adams - 5 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
