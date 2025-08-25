
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlusCircle, MoreVertical, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const doctors = [
  { name: "艾米丽·卡特博士", specialty: "心脏病学", hospital: "市立总医院", avatar: "https://placehold.co/40x40.png" },
  { name: "本·亚当斯博士", specialty: "内分泌学", hospital: "日落医疗中心", avatar: "https://placehold.co/40x40.png" },
  { name: "克洛伊·戴维斯博士", specialty: "普外科", hospital: "山景诊所", avatar: "https://placehold.co/40x40.png" },
  { name: "管理员医生", specialty: "预防保健", hospital: "社区健康服务", avatar: "https://placehold.co/40x40.png" },
];

export default function DoctorsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>医生管理</CardTitle>
          <CardDescription>查看、添加和管理您的医生。</CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> 添加医生</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle>添加新医生</DialogTitle>
              <DialogDescription>
                填写以下信息以添加新医生。
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">姓名</Label>
                <Input id="name" placeholder="例如：约翰·多伊医生" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="specialty" className="text-right">专业</Label>
                <Input id="specialty" placeholder="例如：心脏病学" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="hospital" className="text-right">医院</Label>
                 <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="选择医院" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="city-general">市立总医院</SelectItem>
                    <SelectItem value="sunset-medical">日落医疗中心</SelectItem>
                    <SelectItem value="mountain-view">山景诊所</SelectItem>
                     <SelectItem value="community-health">社区健康服务</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">保存医生</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="relative mb-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索医生..." className="pl-8" />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>医生</TableHead>
              <TableHead>专业</TableHead>
              <TableHead>医院</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {doctors.map((doctor) => (
              <TableRow key={doctor.name}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={doctor.avatar} alt={doctor.name} data-ai-hint="doctor portrait" />
                      <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{doctor.name}</div>
                  </div>
                </TableCell>
                <TableCell>{doctor.specialty}</TableCell>
                <TableCell>{doctor.hospital}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">更多</span>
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
