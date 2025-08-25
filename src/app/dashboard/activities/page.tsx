
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, MoreHorizontal, Video, Users, Hospital, MapPin } from "lucide-react";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

const activities = [
  { title: "在线讲座：心脏病学新疗法", type: "在线讲座", date: "2023-10-26", scope: "所有医生", creator: "管理员" },
  { title: "院内研讨会：外科技术", type: "线下活动", date: "2023-10-28", scope: "市医院", creator: "销售助理" },
  { title: "患者教育研讨会", type: "在线课堂", date: "2023-11-05", scope: "史密斯医生的患者", creator: "史密斯医生" },
];

const hospitals = [
  { name: "市立总医院", value: "city-general" },
  { name: "日落医疗中心", value: "sunset-medical" },
  { name: "山景诊所", value: "mountain-view" },
  { name: "社区健康服务", value: "community-health" },
];


function ActivityCard({ activity }: { activity: typeof activities[0] }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>{activity.title}</CardTitle>
        <CardDescription>由 {activity.creator} 创建</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
            {activity.type.includes('在线') ? <Video className="h-4 w-4" /> : <Users className="h-4 w-4" />}
            <span>{activity.type}</span>
        </div>
        <span>{activity.date}</span>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <span className="text-sm">范围: {activity.scope}</span>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ActivitiesPage() {
  const [activityType, setActivityType] = useState("");
  const [useManualAddress, setUseManualAddress] = useState(false);

  return (
    <Tabs defaultValue="all">
      <div className="flex justify-between items-center">
        <TabsList>
          <TabsTrigger value="all">所有活动</TabsTrigger>
          <TabsTrigger value="create">
            <PlusCircle className="mr-2 h-4 w-4" /> 创建新的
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
            <CardTitle>创建新活动</CardTitle>
            <CardDescription>填写详细信息以安排新活动。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">活动标题</Label>
                <Input id="title" placeholder="例如：在线讲座：心脏病学新知" />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="type">活动类型</Label>
                    <Select onValueChange={setActivityType}>
                      <SelectTrigger id="type">
                        <SelectValue placeholder="选择类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="online-lecture">在线讲座</SelectItem>
                        <SelectItem value="online-classroom">在线课堂</SelectItem>
                        <SelectItem value="offline-activity">线下活动（院内）</SelectItem>
                      </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="scope">活动范围</Label>
                    <Select>
                      <SelectTrigger id="scope">
                        <SelectValue placeholder="选择范围（医院、医生等）" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-hospitals">所有医院</SelectItem>
                        <SelectItem value="city-hospital">市医院</SelectItem>
                        <SelectItem value="all-doctors">所有医生</SelectItem>
                        <SelectItem value="dr-smith">史密斯医生</SelectItem>
                      </SelectContent>
                    </Select>
                </div>
            </div>

            {activityType === 'offline-activity' && (
              <Card className="bg-muted/50 p-4 space-y-4">
                 <div className="flex items-center justify-between">
                    <Label htmlFor="location-type" className="flex items-center gap-2 font-semibold">
                      <MapPin className="h-5 w-5 text-primary" />
                      活动地点
                    </Label>
                    <div className="flex items-center gap-2 text-sm">
                        <Label htmlFor="address-switch">选择医院</Label>
                        <Switch id="address-switch" checked={useManualAddress} onCheckedChange={setUseManualAddress} />
                        <Label htmlFor="address-switch">手动输入</Label>
                    </div>
                </div>

                {useManualAddress ? (
                     <div className="space-y-2">
                        <Label htmlFor="manual-address">详细地址</Label>
                        <Input id="manual-address" placeholder="例如：幸福路123号会议中心" />
                     </div>
                ) : (
                     <div className="space-y-2">
                        <Label htmlFor="hospital-select">选择医院</Label>
                        <Select>
                          <SelectTrigger id="hospital-select">
                            <SelectValue placeholder="从列表中选择一家医院" />
                          </SelectTrigger>
                          <SelectContent>
                            {hospitals.map(h => <SelectItem key={h.value} value={h.value}>{h.name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                     </div>
                )}
              </Card>
            )}

            <div className="space-y-2">
              <Label htmlFor="description">描述</Label>
              <Textarea id="description" placeholder="提供活动的简要描述。" />
            </div>
          </CardContent>
          <CardFooter>
            <Button>创建活动</Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
