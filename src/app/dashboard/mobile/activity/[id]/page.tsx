'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Video, Users2, MapPin, Clock } from "lucide-react";
import Image from "next/image";

const activities = [
  { id: "1", title: "在线讲座：心脏健康", type: "在线讲座", date: "2023-11-15", time: "19:00", description: "由顶尖心脏病专家主讲，探讨最新的心脏健康维护方法和技术。", image: "https://placehold.co/800x400.png", hint: "doctor presentation" },
  { id: "2", title: "糖尿病管理工作坊", type: "在线课堂", date: "2023-11-20", time: "14:00", description: "一个互动式工作坊，学习如何有效地管理您的糖尿病，改善生活质量。", image: "https://placehold.co/800x400.png", hint: "health workshop" },
  { id: "3", title: "院内研讨会：最新外科技术", type: "线下活动", date: "2023-11-22", time: "09:00", description: "面向外科医生的专业研讨会，介绍最新的微创手术技术。", image: "https://placehold.co/800x400.png", hint: "surgery room", address: "市第一人民医院学术报告厅" },
];


export default function ActivityDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  const activity = activities.find(a => a.id === id);

  if (!activity) {
    return (
        <div className="flex justify-center items-center h-full">
            <p>未找到活动</p>
        </div>
    )
  }
  
  const isOnline = activity.type.includes('在线');

  return (
    <div className="flex justify-center items-start bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-[420px] h-[800px] bg-background rounded-[40px] shadow-2xl border-8 border-gray-800 flex flex-col overflow-hidden relative">
        <div className="absolute top-4 left-4 z-10">
          <Button variant="ghost" size="icon" className="bg-white/50 backdrop-blur-sm rounded-full" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
            <Image src={activity.image} alt={activity.title} width={420} height={240} className="w-full h-60 object-cover" data-ai-hint={activity.hint} />
            <div className="p-4 space-y-4">
                <h1 className="text-2xl font-bold">{activity.title}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        {isOnline ? <Video className="h-4 w-4" /> : <Users2 className="h-4 w-4" />}
                        <span>{activity.type}</span>
                    </div>
                     <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        <span>{activity.date} {activity.time}</span>
                    </div>
                </div>
                <p className="text-foreground/80">{activity.description}</p>
                
                {isOnline ? (
                    <Card>
                        <CardHeader>
                            <CardTitle>在线报名</CardTitle>
                            <CardDescription>请填写您的信息以完成报名。</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">姓名</Label>
                                <Input id="name" placeholder="请输入您的姓名" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">手机号</Label>
                                <Input id="phone" type="tel" placeholder="请输入您的手机号" />
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                     <Card className="bg-muted/50">
                        <CardContent className="p-4">
                             <div className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 mt-1 text-primary"/>
                                <div>
                                    <p className="font-semibold">活动地址</p>
                                    <p className="text-muted-foreground">{activity.address}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>

         <div className="p-4 bg-background border-t">
            <Button className="w-full" size="lg">
                {isOnline ? "提交报名" : "确认报名"}
            </Button>
        </div>
      </div>
    </div>
  );
}

    