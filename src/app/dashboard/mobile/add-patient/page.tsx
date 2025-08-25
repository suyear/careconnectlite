
'use client'

import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, QrCode } from "lucide-react";

export default function AddPatientPage() {
  const router = useRouter();

  return (
    <div className="flex justify-center items-start bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-[420px] h-[800px] bg-background rounded-[40px] shadow-2xl border-8 border-gray-800 flex flex-col overflow-hidden relative">
        
        <header className="p-4 flex items-center sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold mx-auto">添加新患者</h1>
          {/* Spacer to center title */}
          <div className="w-8"></div> 
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">全名</Label>
                    <Input id="name" placeholder="例如：张三" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">电话号码</Label>
                    <Input id="phone" type="tel" placeholder="例如：+86 123 4567 8901" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="age">年龄</Label>
                    <Input id="age" type="number" placeholder="例如：45" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="condition">医疗状况</Label>
                    <Input id="condition" placeholder="例如：高血压" />
                  </div>
            </div>

            <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t"></span></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">或</span></div>
            </div>

            <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">使用患者手机上的二维码快速添加。</p>
                <div className="flex justify-center">
                    <Button variant="outline" size="lg" className="w-full max-w-xs">
                        <QrCode className="mr-2 h-5 w-5"/>
                        扫描二维码
                    </Button>
                </div>
            </div>
        </div>

         <div className="p-4 bg-background border-t">
            <Button className="w-full" size="lg">
                保存患者
            </Button>
        </div>

      </div>
    </div>
  );
}
