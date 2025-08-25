
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Upload, FileDown, MoreVertical, Calendar as CalendarIcon, User, Stethoscope } from "lucide-react";

const visits = [
  { patient: "张三", doctor: "艾米丽·卡特博士", hospital: "市立总医院", date: "2023-10-25", status: "已完成", material: "brochure.pdf" },
  { patient: "李四", doctor: "本·亚当斯博士", hospital: "日落医疗中心", date: "2023-10-24", status: "已完成", material: "presentation.pdf" },
  { patient: "王五", doctor: "克洛伊·戴维斯博士", hospital: "山景诊所", date: "2023-10-22", status: "已完成", material: "research_paper.pdf" },
];

export default function VisitsPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>记录一次新的就诊</CardTitle>
            <CardDescription>记录患者与医生的就诊信息。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patient">患者</Label>
              <Select>
                <SelectTrigger id="patient">
                  <SelectValue placeholder="选择一位患者" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="zhang-san">张三</SelectItem>
                  <SelectItem value="li-si">李四</SelectItem>
                  <SelectItem value="wang-wu">王五</SelectItem>
                   <SelectItem value="zhao-liu">赵六</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="doctor">医生</Label>
              <Select>
                <SelectTrigger id="doctor">
                  <SelectValue placeholder="选择一位医生" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dr-carter">艾米丽·卡特博士</SelectItem>
                  <SelectItem value="dr-adams">本·亚当斯博士</SelectItem>
                  <SelectItem value="dr-davis">克洛伊·戴维斯博士</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">就诊日期</Label>
              <Input id="date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">就诊记录</Label>
              <Textarea id="notes" placeholder="例如：讨论了病情和治疗方案..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="materials">上传材料</Label>
              <div className="flex items-center justify-center w-full">
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">点击上传</span>或拖放文件</p>
                        <p className="text-xs text-muted-foreground">图片、PDF等 (最大 10MB)</p>
                    </div>
                    <Input id="dropzone-file" type="file" className="hidden" />
                </label>
              </div> 
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">记录就诊</Button>
          </CardFooter>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>过往就诊记录</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead><User className="inline-block h-4 w-4 mr-1" /> 患者</TableHead>
                  <TableHead><Stethoscope className="inline-block h-4 w-4 mr-1" /> 医生</TableHead>
                  <TableHead><CalendarIcon className="inline-block h-4 w-4 mr-1" /> 日期</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visits.map((visit) => (
                  <TableRow key={visit.doctor}>
                     <TableCell>
                      <div className="font-medium">{visit.patient}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{visit.doctor}</div>
                      <div className="text-sm text-muted-foreground">{visit.hospital}</div>
                    </TableCell>
                    <TableCell>{visit.date}</TableCell>
                    <TableCell><Badge variant="secondary">{visit.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <FileDown className="h-4 w-4" />
                        <span className="sr-only">下载材料</span>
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
      </div>
    </div>
  );
}
