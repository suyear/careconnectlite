
'use client'

import { useParams, useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bookmark, Share2 } from "lucide-react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const articleData = {
    "understanding-hypertension": {
        slug: "understanding-hypertension",
        title: "了解高血压：病因与治疗",
        description: "了解高血压的综合指南。",
        image: "https://placehold.co/1200x600.png",
        category: "心脏病学",
        readTime: "5 分钟阅读",
        author: "艾米丽·卡特博士",
        authorAvatar: "https://placehold.co/40x40.png",
        publishedDate: "2023年10月26日",
        content: `
    <p>高血压，通常被称为高血压，是一种慢性疾病，动脉血压持续升高。它是冠状动脉疾病、中风、心力衰竭、心房颤动、外周动脉疾病、视力丧失、慢性肾病和痴呆症的主要危险因素。</p>
    <p>血压由两个测量值表示，即收缩压和舒张压，分别是最大和最小压力。静息时正常血压在100-140毫米汞柱（mmHg）收缩压和60-90毫米汞柱舒张压的范围内。如果大多数成年人的血压持续在或高于140/90毫米汞柱，则存在高血压。</p>
    <h3 class="text-xl font-semibold mt-6 mb-3">高血压的病因</h3>
    <p>高血压的病因通常是未知的。在90-95%的病例中，它被描述为原发性（或特发性）高血压。当确定了原因时，该病症被描述为继发性高血压。某些因素会增加患高血压的风险，包括：</p>
    <ul class="list-disc list-inside my-4 space-y-2">
      <li>年龄：高血压的风险随着年龄的增长而增加。</li>
      <li>家族史：高血压有家族遗传倾向。</li>
      <li>超重或肥胖。</li>
      <li>缺乏体育锻炼。</li>
      <li>吸烟。</li>
      <li>饮食中盐（钠）过多。</li>
      <li>饮酒过量。</li>
      <li>压力。</li>
    </ul>
    <h3 class="text-xl font-semibold mt-6 mb-3">治疗和管理</h3>
    <p>改变生活方式是治疗高血压的一线方法。这些包括饮食改变、体育锻炼和减肥。如果改变生活方式不够或无效，则使用降压药。有许多类别的药物可用于治疗高血压，并且可能需要服用不止一种类型。</p>
    <p>与您的医生合作管理您的血压非常重要。定期监测、遵守治疗计划和健康的生活方式可以显着降低与高血压相关的风险。</p>
    `
    },
    "managing-diabetes-effectively": {
        slug: "managing-diabetes-effectively",
        title: "有效管理糖尿病",
        description: "2型糖尿病日常管理的技巧。",
        image: "https://placehold.co/1200x600.png",
        category: "内分泌学",
        readTime: "7 分钟阅读",
        author: "本·亚当斯博士",
        authorAvatar: "https://placehold.co/40x40.png",
        publishedDate: "2023年10月25日",
        content: `
        <p>糖尿病是一种影响身体如何利用血糖（葡萄糖）的疾病。葡萄糖对您的健康至关重要，因为它是大脑的主要能量来源。</p>
        <p>2型糖尿病的根本原因是身体无法有效使用胰岛素。这种胰岛素抵抗现象随着时间的推移而发展，受遗传和生活方式因素的影响。</p>
        <h3 class="text-xl font-semibold mt-6 mb-3">管理技巧</h3>
        <ul class="list-disc list-inside my-4 space-y-2">
            <li>健康饮食：多吃水果、蔬菜和全谷物。</li>
            <li>定期锻炼：每周至少进行150分钟中等强度的有氧运动。</li>
            <li>药物治疗：根据医生的处方服用药物。</li>
            <li>监测血糖：定期检查血糖水平。</li>
        </ul>
        `
    },
    "post-surgery-recovery-guide": {
        slug: "post-surgery-recovery-guide",
        title: "术后恢复指南",
        description: "手术后顺利恢复的最佳实践。",
        image: "https://placehold.co/1200x600.png",
        category: "普外科",
        readTime: "10 分钟阅读",
        author: "克洛伊·戴维斯博士",
        authorAvatar: "https://placehold.co/40x40.png",
        publishedDate: "2023年10月24日",
        content: `
        <p>术后恢复是一个关键时期，适当的护理可以显着影响您的康复结果。遵循医生的指示至关重要。</p>
        <h3 class="text-xl font-semibold mt-6 mb-3">恢复要点</h3>
        <ul class="list-disc list-inside my-4 space-y-2">
            <li>休息：充足的睡眠和休息有助于身体康复。</li>
            <li>疼痛管理：按时服用止痛药。</li>
            <li>伤口护理：保持伤口清洁干燥。</li>
            <li>饮食：保持均衡饮食，多喝水。</li>
            <li>活动：根据医生的建议逐步恢复活动。</li>
        </ul>
        `
    }
};

type Article = typeof articleData[keyof typeof articleData];

function getArticle(slug: string): Article | undefined {
    return articleData[slug as keyof typeof articleData];
}

export default function MobileArticleDetailPage() {
  const router = useRouter();
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const article = getArticle(slug);

  if (!article) {
    return (
        <div className="flex justify-center items-start bg-muted/40 p-4 sm:p-8">
            <div className="w-full max-w-[420px] h-[800px] bg-background rounded-[40px] shadow-2xl border-8 border-gray-800 flex flex-col justify-center items-center relative">
                <p>未找到文章</p>
                 <div className="absolute top-4 left-4 z-10">
                    <Button variant="ghost" size="icon" className="bg-white/50 backdrop-blur-sm rounded-full" onClick={() => router.back()}>
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    )
  }

  return (
    <div className="flex justify-center items-start bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-[420px] h-[800px] bg-background rounded-[40px] shadow-2xl border-8 border-gray-800 flex flex-col overflow-hidden relative">
        <div className="absolute top-4 left-4 z-10">
          <Button variant="ghost" size="icon" className="bg-white/50 backdrop-blur-sm rounded-full" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <Button variant="ghost" size="icon" className="bg-white/50 backdrop-blur-sm rounded-full">
            <Share2 className="h-5 w-5" />
          </Button>
           <Button variant="ghost" size="icon" className="bg-white/50 backdrop-blur-sm rounded-full">
            <Bookmark className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
            <Image src={article.image} alt={article.title} width={420} height={240} className="w-full h-60 object-cover" data-ai-hint="medical article" />
            <article className="p-4">
                <header className="space-y-3 mb-4">
                    <Badge variant="outline">{article.category}</Badge>
                    <h1 className="text-2xl font-bold">{article.title}</h1>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={article.authorAvatar} alt={article.author} data-ai-hint="doctor portrait"/>
                                <AvatarFallback>{article.author.slice(0,1)}</AvatarFallback>
                            </Avatar>
                            <span>{article.author}</span>
                        </div>
                        <span>&middot;</span>
                        <span>{article.publishedDate}</span>
                    </div>
                </header>
                
                <div
                    className="prose prose-sm max-w-none text-foreground/90"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />
            </article>
        </div>
      </div>
    </div>
  );
}
