
'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Home, Calendar, Users, BookOpen, Search, MessageSquare, Video, Users2, Bookmark, Eye, QrCode, PlusCircle, Filter, User, UserPlus, Award } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

// Mock Data
const activities = [
  { id: "1", title: "在线讲座：心脏健康", type: "在线讲座", date: "2023-11-15", time: "19:00", status: "可参加", icon: Video },
  { id: "2", title: "糖尿病管理工作坊", type: "在线课堂", date: "2023-11-20", time: "14:00", status: "可参加", icon: Video },
  { id: "3", title: "院内研讨会：最新外科技术", type: "线下活动", date: "2023-11-22", time: "09:00", status: "已结束", icon: Users2, address: "市第一人民医院学术报告厅" },
];

const articles = [
  { slug: "understanding-hypertension", title: "了解高血压", category: "心脏病学", image: "https://placehold.co/600x400.png", views: 1200, hint: "heart check" },
  { slug: "managing-diabetes-effectively", title: "健康饮食习惯", category: "营养学", image: "https://placehold.co/600x400.png", views: 2500, hint: "healthy food" },
  { slug: "post-surgery-recovery-guide", title: "术后恢复", category: "普外科", image: "https://placehold.co/600x400.png", views: 850, hint: "hospital recovery" },
];

const patients = [
  { name: "张三", age: 45, condition: "高血压", lastVisit: "2023-10-15", avatar: "https://placehold.co/40x40.png" },
  { name: "李四", age: 62, condition: "2型糖尿病", lastVisit: "2023-10-20", avatar: "https://placehold.co/40x40.png" },
  { name: "王五", age: 58, condition: "心律失常", lastVisit: "2023-09-30", avatar: "https://placehold.co/40x40.png" },
];

const knowledgeCategories = ["全部", "心脏病学", "营养学", "普外科", "预防保健"];

type UserRole = 'patient' | 'doctor';

// Components for each tab
const HomePage = ({ userRole }: { userRole: UserRole }) => (
    <div className="px-4 space-y-6">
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

        {userRole === 'patient' ? (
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
        ) : (
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>我的患者</CardTitle>
                    <Button variant="outline" size="sm">查看全部</Button>
                </CardHeader>
                <CardContent className="space-y-3">
                   {patients.slice(0,2).map(p => (
                     <div key={p.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={p.avatar} alt={p.name} data-ai-hint="patient portrait" />
                                <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{p.name}</p>
                                <p className="text-sm text-muted-foreground">{p.condition}</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon">
                            <MessageSquare className="h-5 w-5" />
                        </Button>
                    </div>
                   ))}
                </CardContent>
            </Card>
        )}

        <div>
            <h2 className="text-lg font-semibold mb-2">精选文章</h2>
            <div className="space-y-4">
            {articles.slice(0, 2).map((article, i) => (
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
);

const ActivityPage = () => (
    <div className="px-4 space-y-4">
        <h2 className="text-xl font-semibold">所有活动</h2>
        {activities.map((activity) => (
            <Link key={activity.id} href={`/dashboard/mobile/activity/${activity.id}`} className="block">
                <Card>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 bg-muted rounded-lg">
                            <activity.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold">{activity.title}</p>
                            <p className="text-sm text-muted-foreground">{activity.type} &middot; {activity.date} {activity.time}</p>
                        </div>
                        <Badge variant={activity.status === "可参加" ? "default" : "outline"}>{activity.status}</Badge>
                    </CardContent>
                </Card>
            </Link>
        ))}
    </div>
);

const PatientsPage = () => (
    <div className="px-4 space-y-4">
        <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">我的患者</h2>
            <Dialog>
                <DialogTrigger asChild>
                    <Button size="sm"><PlusCircle className="mr-2 h-4 w-4" /> 添加</Button>
                </DialogTrigger>
                <DialogContent className="max-w-[400px] rounded-t-lg bottom-0 translate-y-0 mx-auto sm:bottom-auto sm:translate-y-[-50%]">
                    <DialogHeader>
                        <DialogTitle>添加新患者</DialogTitle>
                        <DialogDescription>选择一种方法将新患者添加到您的列表中。</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                             <Label htmlFor="name">全名</Label>
                             <Input id="name" placeholder="张三" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="phone">电话号码</Label>
                            <Input id="phone" placeholder="+86 123 4567 8901" />
                        </div>
                        <Button className="w-full">保存患者</Button>
                         <div className="relative">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t"></span></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">或</span></div>
                        </div>
                        <Button variant="outline" className="w-full"><QrCode className="mr-2 h-4 w-4"/> 扫描二维码</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
        {patients.map((patient, i) => (
            <Card key={i}>
                <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={patient.avatar} alt={patient.name} data-ai-hint="patient portrait" />
                            <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{patient.name}, {patient.age}岁</p>
                            <p className="text-sm text-muted-foreground">{patient.condition}</p>
                        </div>
                    </div>
                     <Button variant="ghost" size="icon"><MessageSquare className="h-5 w-5" /></Button>
                </CardContent>
            </Card>
        ))}
    </div>
);

const KnowledgePage = () => (
    <div className="px-4 space-y-4">
        <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">知识库</h2>
            <Button variant="ghost" size="icon"><Filter className="h-5 w-5"/></Button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
             {knowledgeCategories.map(cat => (
                <Button key={cat} variant={cat === '全部' ? 'default' : 'outline'} size="sm" className="rounded-full flex-shrink-0">{cat}</Button>
             ))}
        </div>
        <div className="space-y-4">
            {articles.map((article, i) => (
                 <Link key={i} href={`/dashboard/mobile/knowledge/${article.slug}`}>
                    <Card className="overflow-hidden">
                        <Image src={article.image} alt={article.title} width={400} height={200} className="w-full h-36 object-cover" data-ai-hint={article.hint}/>
                        <CardContent className="p-3">
                            <Badge variant="secondary">{article.category}</Badge>
                            <h3 className="font-semibold mt-1 truncate">{article.title}</h3>
                            <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
                                <div className="flex items-center gap-1"><Eye className="h-4 w-4"/> {article.views}</div>
                                <Button variant="ghost" size="icon"><Bookmark className="h-5 w-5"/></Button>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    </div>
);

export default function MobilePage() {
  const [activeTab, setActiveTab] = useState("home");
  const [userRole, setUserRole] = useState<UserRole>('patient');
  const [points, setPoints] = useState(120);

  const handleRoleChange = (checked: boolean) => {
    setUserRole(checked ? 'doctor' : 'patient');
  }

  const navItems = [
    { id: "home", label: "首页", icon: Home, component: <HomePage userRole={userRole} /> },
    { id: "activities", label: "活动", icon: Calendar, component: <ActivityPage /> },
    { id: "patients", label: "患者", icon: Users, component: <PatientsPage /> },
    { id: "knowledge", label: "知识库", icon: BookOpen, component: <KnowledgePage /> },
  ];

  const renderContent = () => {
    if (userRole === 'doctor' && activeTab === 'patients') {
        return <PatientsPage />;
    }
    const activeItem = navItems.find(item => item.id === activeTab);
    return activeItem ? activeItem.component : <HomePage userRole={userRole} />;
  }

  return (
    <div className="flex justify-center items-center bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-[420px] h-[800px] bg-background rounded-[40px] shadow-2xl border-8 border-gray-800 flex flex-col overflow-hidden relative">
        
        <div className="flex-1 overflow-y-auto pb-20">
          <div className="p-4 flex justify-between items-center sticky top-0 bg-background/80 backdrop-blur-sm z-10">
            <h1 className="text-2xl font-bold">下午好, {userRole === 'patient' ? "张三" : "史密斯医生"}</h1>
            <Avatar>
              <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="portrait" />
              <AvatarFallback>{userRole === 'patient' ? "Z" : "S"}</AvatarFallback>
            </Avatar>
          </div>
          
          <div className="px-4 mb-4 space-y-4">
             <div className="flex items-center justify-between p-2 rounded-lg bg-muted">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <User className={`h-5 w-5 ${userRole === 'patient' ? 'text-primary' : 'text-muted-foreground'}`}/>
                  <span>患者</span>
                </div>
                <Switch checked={userRole === 'doctor'} onCheckedChange={handleRoleChange} />
                <div className="flex items-center gap-2 text-sm font-medium">
                  <UserPlus className={`h-5 w-5 ${userRole === 'doctor' ? 'text-primary' : 'text-muted-foreground'}`}/>
                  <span>医生</span>
                </div>
            </div>
            
            {userRole === 'doctor' && (
                <Card>
                    <CardContent className="p-3 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <Award className="h-6 w-6 text-amber-500" />
                            <p className="font-semibold">我的积分</p>
                        </div>
                        <p className="text-lg font-bold">{points}</p>
                    </CardContent>
                </Card>
            )}

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input type="text" placeholder="搜索..." className="w-full bg-muted rounded-full pl-10 pr-4 py-2" />
            </div>
          </div>

          {renderContent()}
        </div>

        <div className="absolute bottom-0 left-0 right-0 w-full max-w-[420px] mx-auto bg-background/80 backdrop-blur-sm border-t border-gray-200 rounded-b-[32px]">
          <div className="flex justify-around items-center p-2">
            {navItems.map(item => (
                (userRole === 'patient' && item.id === 'patients') ? null :
                <Button 
                    key={item.id}
                    variant="ghost"
                    className={`flex flex-col h-auto p-1 rounded-lg w-1/4 ${activeTab === item.id ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
                    onClick={() => setActiveTab(item.id)}
                >
                    <item.icon className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">{item.label}</span>
                </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

    