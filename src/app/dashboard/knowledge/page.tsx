'use client'

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, PlusCircle, Bookmark, History } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const articles = [
  { slug: "understanding-hypertension", title: "了解高血压：病因与治疗", description: "全面了解高血压的综合指南。", image: "https://placehold.co/600x400.png", category: "心脏病学", readTime: "5 分钟阅读", author: "艾米丽·卡特博士", hint: "heart health" },
  { slug: "managing-diabetes-effectively", title: "有效管理糖尿病", description: "2型糖尿病日常管理的技巧。", image: "https://placehold.co/600x400.png", category: "内分泌学", readTime: "7 分钟阅读", author: "本·亚当斯博士", hint: "healthy food" },
  { slug: "post-surgery-recovery-guide", title: "术后恢复指南", description: "手术后顺利恢复的最佳实践。", image: "https://placehold.co/600x400.png", category: "普外科", readTime: "10 分钟阅读", author: "克洛伊·戴维斯博士", hint: "hospital recovery" },
  { slug: "the-importance-of-regular-checkups", title: "定期体检的重要性", description: "为什么不应跳过年度体检。", image: "https://placehold.co/600x400.png", category: "预防保健", readTime: "4 分钟阅读", author: "管理员医生", hint: "doctor checkup" },
];

const categories = ["全部", "心脏病学", "内分泌学", "预防保健", "普外科"];

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">知识库</h1>
            <p className="text-muted-foreground">查找医学专家分享的文章和资源。</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline"><History className="mr-2 h-4 w-4" /> 历史</Button>
            <Button variant="outline"><Bookmark className="mr-2 h-4 w-4" /> 已保存</Button>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> 上传文章</Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="搜索文章..." className="pl-10 h-12 text-lg" />
        </div>
      </div>
      
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map(category => (
            <Button key={category} variant={category === "全部" ? "default" : "outline"} className="rounded-full">
                {category}
            </Button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Link key={article.slug} href={`/dashboard/knowledge/${article.slug}`}>
            <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <Image src={article.image} alt={article.title} width={600} height={400} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={article.hint}/>
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <p className="text-sm font-medium text-primary">{article.category}</p>
                <h3 className="text-lg font-semibold mt-1 mb-2 leading-snug">{article.title}</h3>
                <p className="text-sm text-muted-foreground">{article.description}</p>
              </CardContent>
              <CardFooter className="p-4 bg-muted/50 text-xs text-muted-foreground flex justify-between">
                <span>由 {article.author}</span>
                <span>{article.readTime}</span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
