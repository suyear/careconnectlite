'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreVertical, Search, Hospital } from "lucide-react";

const hospitals = [
  { name: "市立总医院", address: "健康大道123号", doctors: 25 },
  { name: "日落医疗中心", address: "日落大道456号", doctors: 15 },
  { name: "山景诊所", address: "山景路789号", doctors: 8 },
  { name: "社区健康服务", address: "社区广场1号", doctors: 12 },
];

export default function HospitalsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>医院管理</CardTitle>
          <CardDescription>查看、添加和管理您的医院。</CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> 添加医院</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle>添加新医院</DialogTitle>
              <DialogDescription>
                填写以下信息以添加新医院。
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">医院名称</Label>
                <Input id="name" placeholder="例如：市立总医院" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">地址</Label>
                <Input id="address" placeholder="例如：健康大道123号" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">保存医院</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="relative mb-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索医院..." className="pl-8" />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>医院名称</TableHead>
              <TableHead>地址</TableHead>
              <TableHead>医生数量</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {hospitals.map((hospital) => (
              <TableRow key={hospital.name}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                        <Hospital className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="font-medium">{hospital.name}</div>
                  </div>
                </TableCell>
                <TableCell>{hospital.address}</TableCell>
                <TableCell>{hospital.doctors}</TableCell>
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
