import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RelatedArticles } from "@/components/common/related-articles";
import { Bookmark, Share2 } from "lucide-react";
import Image from "next/image";

const articleData = {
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
};

async function getArticle(slug: string) {
    // In a real app, you'd fetch this from a CMS or database.
    return articleData;
}

export default async function ArticlePage({ params }: { params: { slug:string } }) {
  const article = await getArticle(params.slug);

  if (!article) {
    return <div>找不到文章</div>;
  }
  
  // This is a simplified way to get plain text for the AI suggestion.
  // In a real app, you might want a more robust way to handle this.
  const plainTextContent = article.content.replace(/<[^>]*>/g, ' ');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <article className="lg:col-span-2 bg-card p-4 sm:p-6 rounded-lg shadow-sm">
            <header className="space-y-4 mb-6">
                <Badge variant="outline">{article.category}</Badge>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">{article.title}</h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={article.authorAvatar} alt={article.author} data-ai-hint="doctor portrait"/>
                            <AvatarFallback>{article.author.slice(0,1)}</AvatarFallback>
                        </Avatar>
                        <span>{article.author}</span>
                    </div>
                    <span className="hidden sm:inline">&middot;</span>
                    <span>{article.publishedDate}</span>
                    <span className="hidden sm:inline">&middot;</span>
                    <span>{article.readTime}</span>
                </div>
            </header>
            
            <Image
                src={article.image}
                alt={article.title}
                width={1200}
                height={600}
                className="w-full rounded-lg mb-8 object-cover"
                data-ai-hint="medical procedure"
            />
            
            <div
                className="prose prose-lg max-w-none text-foreground/90"
                dangerouslySetInnerHTML={{ __html: article.content }}
            />
            
            <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">您觉得这篇文章有帮助吗？</p>
                <div className="flex gap-2">
                    <Button variant="outline"><Bookmark className="mr-2 h-4 w-4" /> 保存文章</Button>
                    <Button variant="outline"><Share2 className="mr-2 h-4 w-4" /> 分享</Button>
                </div>
            </div>
        </article>

        <aside className="lg:col-span-1 space-y-6 sticky top-20 self-start">
          <RelatedArticles articleTitle={article.title} articleContent={plainTextContent} />
        </aside>
      </div>
    </div>
  );
}
