'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Home, Calendar, Users, BookOpen, Search, Heart, MessageSquare, Video, Users2, Bookmark, Eye } from "lucide-react";
import Image from "next/image";

const activities = [
  { title: "在线讲座：心脏健康", type: "在线讲座", date: "2023-11-15", time: "19:00", status: "可参加", icon: Video },
  { title: "糖尿病管理工作坊", type: "在线课堂", date: "2023-11-20", time: "14:00", status: "可参加", icon: Video },
  { title: "院内研讨会：最新外科技术", type: "线下活动", date: "2023-11-22", time: "09:00", status: "已结束", icon: Users2 },
];

const articles = [
  { title: "了解高血压", category: "心脏病学", image: "https://placehold.co/600x400.png", views: 1200, hint: "heart check" },
  { title: "健康饮食习惯", category: "营养学", image: "https://placehold.co/600x400.png", views: 2500, hint: "healthy food" },
];


export default function MobilePage() {
  return (
    <div className="flex justify-center items-center bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-[420px] h-[800px] bg-background rounded-[40px] shadow-2xl border-8 border-gray-800 flex flex-col overflow-hidden">
        <div className="bg-gray-800 p-2 flex justify-between items-center">
          <span className="text-white text-sm font-bold">9:41</span>
          <div className="w-1/3 h-6 bg-gray-800 rounded-full"></div>
          <div className="flex gap-1">
            <div className="w-4 h-2 bg-white rounded-sm"></div>
            <div className="w-4 h-2 bg-white rounded-sm"></div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto pb-20">
          {/* Header */}
          <div className="p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">下午好, 张三</h1>
            <Avatar>
              <AvatarImage src="https://placehold.co/40x40.png" alt="张三" data-ai-hint="patient portrait" />
              <AvatarFallback>Z</AvatarFallback>
            </Avatar>
          </div>

          {/* Search Bar */}
          <div className="px-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input type="text" placeholder="搜索文章或活动..." className="w-full bg-muted rounded-full pl-10 pr-4 py-2" />
            </div>
          </div>

          {/* Main Content */}
          <div className="px-4 space-y-6">
            {/* Upcoming Activity */}
            <Card className="bg-primary/10 border-primary/20">
              <CardHeader>
                <CardTitle>即将开始的活动</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-lg">
                    <Video className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">在线讲座：心脏健康</p>
                    <p className="text-sm text-muted-foreground">今天 19:00</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">立即加入</Button>
              </CardFooter>
            </Card>

            {/* My Doctor */}
            <Card>
                <CardHeader>
                    <CardTitle>我的医生</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src="https://placehold.co/40x40.png" alt="史密斯医生" data-ai-hint="doctor portrait" />
                            <AvatarFallback>S</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">史密斯医生</p>
                            <p className="text-sm text-muted-foreground">心脏病专家</p>
                        </div>
                    </div>
                    <Button variant="outline" size="icon">
                        <MessageSquare className="h-5 w-5" />
                    </Button>
                </CardContent>
            </Card>

            {/* Knowledge Base Highlights */}
            <div>
              <h2 className="text-lg font-semibold mb-2">精选文章</h2>
              <div className="space-y-4">
                {articles.map((article, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Image src={article.image} alt={article.title} width={400} height={200} className="w-full h-32 object-cover" data-ai-hint={article.hint}/>
                      <CardContent className="p-3">
                          <Badge variant="secondary">{article.category}</Badge>
                          <h3 className="font-semibold mt-1">{article.title}</h3>
                          <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
                            <div className="flex items-center gap-1"><Eye className="h-4 w-4"/> {article.views}</div>
                            <Button variant="ghost" size="icon"><Bookmark className="h-5 w-5"/></Button>
                          </div>
                      </CardContent>
                    </Card>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Tab Navigation */}
        <div className="absolute bottom-0 left-0 right-0 max-w-[420px] mx-auto bg-background/80 backdrop-blur-sm border-t border-gray-200 rounded-b-[38px]">
          <div className="flex justify-around items-center p-2">
            <Button variant="ghost" className="flex flex-col h-auto p-1 text-primary">
              <Home className="h-6 w-6 mb-1" />
              <span className="text-xs">首页</span>
            </Button>
            <Button variant="ghost" className="flex flex-col h-auto p-1 text-muted-foreground">
              <Calendar className="h-6 w-6 mb-1" />
              <span className="text-xs">活动</span>
            </Button>
            <Button variant="ghost" className="flex flex-col h-auto p-1 text-muted-foreground">
              <Users className="h-6 w-6 mb-1" />
              <span className="text-xs">患者</span>
            </Button>
            <Button variant="ghost" className="flex flex-col h-auto p-1 text-muted-foreground">
              <BookOpen className="h-6 w-6 mb-1" />
              <span className="text-xs">知识库</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

    