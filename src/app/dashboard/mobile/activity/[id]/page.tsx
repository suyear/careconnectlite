
'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Video, Users2, MapPin, Clock, Camera, CheckCircle, Award } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const activities = [
  { id: "1", title: "在线讲座：心脏健康", type: "在线讲座", date: "2023-11-15", time: "19:00", description: "由顶尖心脏病专家主讲，探讨最新的心脏健康维护方法和技术。", image: "https://placehold.co/800x400.png", hint: "doctor presentation" },
  { id: "2", title: "糖尿病管理工作坊", type: "在线课堂", date: "2023-11-20", time: "14:00", description: "一个互动式工作坊，学习如何有效地管理您的糖尿病，改善生活质量。", image: "https://placehold.co/800x400.png", hint: "health workshop" },
  { id: "3", title: "院内研讨会：最新外科技术", type: "线下活动", date: "2023-11-22", time: "09:00", description: "面向外科医生的专业研讨会，介绍最新的微创手术技术。", image: "https://placehold.co/800x400.png", hint: "surgery room", address: "市第一人民医院学术报告厅" },
];


export default function ActivityDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { id } = params;

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [points, setPoints] = useState(120);

  const activity = activities.find(a => a.id === id);

  useEffect(() => {
    if (!isCameraOpen) return;

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        setIsCameraOpen(false);
        toast({
          variant: 'destructive',
          title: '相机访问被拒绝',
          description: '请在您的浏览器设置中启用相机权限，以使用此功能。',
        });
      }
    };

    getCameraPermission();
    
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [isCameraOpen, toast]);

  const handleTakePhoto = () => {
      if (videoRef.current && canvasRef.current) {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const context = canvas.getContext('2d');
          context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
          const dataUrl = canvas.toDataURL('image/png');
          setCapturedImage(dataUrl);
          setIsCameraOpen(false);
      }
  }
  
  const handleUpload = () => {
      // Simulate upload
      toast({
          title: '上传成功!',
          description: '您已成功为本次活动打卡，获得10积分。',
      });
      setPoints(points + 10);
      setCapturedImage(null);
  }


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

        <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-3 py-1.5">
                <Award className="h-5 w-5 text-amber-500" />
                <span className="font-bold text-sm">{points} 积分</span>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
            {isCameraOpen ? (
                 <div className="w-full h-60 bg-black flex items-center justify-center">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    {hasCameraPermission === false && (
                         <Alert variant="destructive" className="m-4">
                            <AlertTitle>需要相机权限</AlertTitle>
                            <AlertDescription>
                                请允许访问相机以使用此功能。
                            </AlertDescription>
                        </Alert>
                    )}
                     <canvas ref={canvasRef} className="hidden"></canvas>
                 </div>
            ) : capturedImage ? (
                <Image src={capturedImage} alt="活动照片预览" width={420} height={240} className="w-full h-60 object-cover" />
            ) : (
                <Image src={activity.image} alt={activity.title} width={420} height={240} className="w-full h-60 object-cover" data-ai-hint={activity.hint} />
            )}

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
                
                {!isOnline && !capturedImage && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Camera className="h-5 w-5" /> 拍照打卡</CardTitle>
                            <CardDescription>上传现场照片，记录您的参与并获取积分。</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button className="w-full" onClick={() => setIsCameraOpen(true)}>
                                <Camera className="mr-2 h-4 w-4" />
                                开始拍照
                            </Button>
                        </CardFooter>
                    </Card>
                )}

                {isCameraOpen && (
                    <Card>
                        <CardContent className="p-4">
                            <Button className="w-full" onClick={handleTakePhoto}>
                                <Camera className="mr-2 h-4 w-4" />
                                拍摄照片
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {capturedImage && (
                    <Card>
                        <CardHeader>
                             <CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> 照片预览</CardTitle>
                             <CardDescription>满意这张照片吗？您可以重新拍摄或直接上传。</CardDescription>
                        </CardHeader>
                         <CardContent className="flex gap-2">
                             <Button variant="outline" className="w-full" onClick={() => { setCapturedImage(null); setIsCameraOpen(true); } }>重新拍摄</Button>
                             <Button className="w-full" onClick={handleUpload}>确认上传</Button>
                         </CardContent>
                    </Card>
                )}
                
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
            <Button className="w-full" size="lg" disabled={isCameraOpen || !!capturedImage}>
                {isOnline ? "提交报名" : "确认报名"}
            </Button>
        </div>
      </div>
    </div>
  );
}

    