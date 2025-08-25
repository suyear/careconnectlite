'use client'

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, PlusCircle, Bookmark, History } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const articles = [
  { slug: "understanding-hypertension", title: "Understanding Hypertension: Causes and Treatments", description: "A comprehensive guide to understanding high blood pressure.", image: "https://placehold.co/600x400.png", category: "Cardiology", readTime: "5 min read", author: "Dr. Emily Carter", hint: "heart health" },
  { slug: "managing-diabetes-effectively", title: "Managing Diabetes Effectively", description: "Tips for daily management of type 2 diabetes.", image: "https://placehold.co/600x400.png", category: "Endocrinology", readTime: "7 min read", author: "Dr. Ben Adams", hint: "healthy food" },
  { slug: "post-surgery-recovery-guide", title: "Post-Surgery Recovery Guide", description: "Best practices for a smooth recovery after surgery.", image: "https://placehold.co/600x400.png", category: "General Surgery", readTime: "10 min read", author: "Dr. Chloe Davis", hint: "hospital recovery" },
  { slug: "the-importance-of-regular-checkups", title: "The Importance of Regular Check-ups", description: "Why you shouldn't skip your annual physical exam.", image: "https://placehold.co/600x400.png", category: "Preventive Care", readTime: "4 min read", author: "Dr. Admin", hint: "doctor checkup" },
];

const categories = ["All", "Cardiology", "Endocrinology", "Preventive Care", "General Surgery"];

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
            <p className="text-muted-foreground">Find articles and resources shared by medical experts.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline"><History className="mr-2 h-4 w-4" /> History</Button>
            <Button variant="outline"><Bookmark className="mr-2 h-4 w-4" /> Saved</Button>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Upload Article</Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search articles..." className="pl-10 h-12 text-lg" />
        </div>
      </div>
      
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map(category => (
            <Button key={category} variant={category === "All" ? "default" : "outline"} className="rounded-full">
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
                <span>By {article.author}</span>
                <span>{article.readTime}</span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
