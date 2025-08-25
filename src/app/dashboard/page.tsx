'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Activity, UserPlus, Hospital, Stethoscope, Briefcase } from 'lucide-react';

const stats = [
  { title: "新患者", value: "120", icon: UserPlus, change: "+12.5% 较上月" },
  { title: "新医生", value: "15", icon: Stethoscope, change: "+5.2% 较上月" },
  { title: "本月访问", value: "240", icon: Briefcase, change: "-2.1% 较上月" },
  { title: "活跃医院", value: "8", icon: Hospital, change: "+1 较上月" },
];

const chartData = [
  { month: '一月', engagement: 186 },
  { month: '二月', engagement: 305 },
  { month: '三月', engagement: 237 },
  { month: '四月', engagement: 273 },
  { month: '五月', engagement: 209 },
  { month: '六月', engagement: 214 },
];

const chartConfig = {
  engagement: {
    label: "参与度",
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
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>医院参与度</CardTitle>
            <CardDescription>各医院月度参与度。</CardDescription>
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
            <CardTitle>最近活动</CardTitle>
            <CardDescription>医生和助理的最新活动。</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">在线讲座：心脏病学新疗法</p>
                  <p className="text-sm text-muted-foreground">艾米丽·卡特博士 - 2天前</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">院内研讨会</p>
                  <p className="text-sm text-muted-foreground">社区总医院 - 3天前</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">患者教育研讨会</p>
                  <p className="text-sm text-muted-foreground">本·亚当斯博士 - 5天前</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
