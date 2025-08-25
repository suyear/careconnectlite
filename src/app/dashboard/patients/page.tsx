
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
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

const doctors = [
  { id: "dr-carter", name: "艾米丽·卡特博士" },
  { id: "dr-adams", name: "本·亚当斯博士" },
  { id: "dr-davis", name: "克洛伊·戴维斯博士" },
  { id: "dr-admin", name: "管理员医生" },
];

const patients = [
  { name: "张三", age: 45, condition: "高血压", lastVisit: "2023-10-15", avatar: "https://placehold.co/40x40.png", doctors: ["艾米丽·卡特博士"] },
  { name: "李四", age: 62, condition: "2型糖尿病", lastVisit: "2023-10-20", avatar: "https://placehold.co/40x40.png", doctors: ["本·亚当斯博士"] },
  { name: "王五", age: 58, condition: "心律失常", lastVisit: "2023-09-30", avatar: "https://placehold.co/40x40.png", doctors: ["艾米丽·卡特博士", "克洛伊·戴维斯博士"] },
  { name: "赵六", age: 71, condition: "术后恢复", lastVisit: "2023-10-22", avatar: "https://placehold.co/40x40.png", doctors: ["克洛伊·戴维斯博士"] },
];

export default function PatientsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>患者管理</CardTitle>
          <CardDescription>查看、添加和管理您的患者。</CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> 添加患者</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>添加新患者</DialogTitle>
              <DialogDescription>
                选择一种方法将新患者添加到您的列表中。
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="manual" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="manual">手动输入</TabsTrigger>
                <TabsTrigger value="import">批量导入</TabsTrigger>
                <TabsTrigger value="qr">扫描二维码</TabsTrigger>
              </TabsList>
              <TabsContent value="manual" className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">全名</Label>
                    <Input id="name" placeholder="张三" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">电话号码</Label>
                    <Input id="phone" placeholder="+86 123 4567 8901" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">年龄</Label>
                    <Input id="age" type="number" placeholder="45" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="condition">医疗状况</Label>
                    <Input id="condition" placeholder="高血压" />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label>关联医生</Label>
                  <Card className="p-4 bg-muted/50 max-h-40 overflow-y-auto">
                    <div className="space-y-3">
                      {doctors.map((doctor) => (
                        <div key={doctor.id} className="flex items-center space-x-2">
                          <Checkbox id={doctor.id} />
                          <Label htmlFor={doctor.id} className="font-normal">{doctor.name}</Label>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
                <DialogFooter>
                  <Button type="submit" className="mt-4">保存患者</Button>
                </DialogFooter>
              </TabsContent>
              <TabsContent value="import" className="mt-4">
                 <div className="flex items-center justify-center w-full">
                    <label htmlFor="import-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-10 h-10 mb-4 text-muted-foreground" />
                            <p className="mb-2 text-lg text-muted-foreground"><span className="font-semibold">点击上传</span>或拖放</p>
                            <p className="text-sm text-muted-foreground">CSV 或 Excel 文件</p>
                        </div>
                        <Input id="import-file" type="file" className="hidden" />
                    </label>
                  </div>
              </TabsContent>
              <TabsContent value="qr" className="mt-4 flex flex-col items-center justify-center space-y-4 p-8">
                <QrCode className="h-32 w-32 text-muted-foreground"/>
                <p className="text-center text-muted-foreground">扫描患者的二维码可立即添加。</p>
                <Button variant="outline">打开相机</Button>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="relative mb-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索患者..." className="pl-8" />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>患者</TableHead>
              <TableHead>状况</TableHead>
              <TableHead>关联医生</TableHead>
              <TableHead>上次就诊</TableHead>
              <TableHead className="text-right">操作</TableHead>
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
                      <div className="text-sm text-muted-foreground">年龄: {patient.age}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{patient.condition}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {patient.doctors.map(doc => <Badge key={doc} variant="secondary">{doc}</Badge>)}
                  </div>
                </TableCell>
                <TableCell>{patient.lastVisit}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <MessageSquare className="h-4 w-4" />
                    <span className="sr-only">信息</span>
                  </Button>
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
