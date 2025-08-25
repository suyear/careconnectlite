import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RelatedArticles } from "@/components/common/related-articles";
import { Bookmark, Share2 } from "lucide-react";
import Image from "next/image";

const articleData = {
    slug: "understanding-hypertension",
    title: "Understanding Hypertension: Causes and Treatments",
    description: "A comprehensive guide to understanding high blood pressure.",
    image: "https://placehold.co/1200x600.png",
    category: "Cardiology",
    readTime: "5 min read",
    author: "Dr. Emily Carter",
    authorAvatar: "https://placehold.co/40x40.png",
    publishedDate: "October 26, 2023",
    content: `
<p>Hypertension, commonly known as high blood pressure, is a chronic medical condition in which the blood pressure in the arteries is persistently elevated. It is a major risk factor for coronary artery disease, stroke, heart failure, atrial fibrillation, peripheral arterial disease, vision loss, chronic kidney disease, and dementia.</p>
<p>Blood pressure is expressed by two measurements, the systolic and diastolic pressures, which are the maximum and minimum pressures, respectively. Normal blood pressure at rest is within the range of 100–140 millimeters of mercury (mmHg) systolic and 60–90 mmHg diastolic. High blood pressure is present if it is persistently at or above 140/90 mmHg for most adults.</p>
<h3 class="text-xl font-semibold mt-6 mb-3">Causes of Hypertension</h3>
<p>The cause of hypertension is often unknown. In 90–95% of cases, it is described as primary (or essential) hypertension. When a cause is identified, the condition is described as secondary hypertension. Certain factors increase the risk of developing hypertension, including:</p>
<ul class="list-disc list-inside my-4 space-y-2">
  <li>Age: The risk of high blood pressure increases with age.</li>
  <li>Family history: High blood pressure tends to run in families.</li>
  <li>Being overweight or obese.</li>
  <li>Not being physically active.</li>
  <li>Using tobacco.</li>
  <li>Too much salt (sodium) in your diet.</li>
  <li>Drinking too much alcohol.</li>
  <li>Stress.</li>
</ul>
<h3 class="text-xl font-semibold mt-6 mb-3">Treatment and Management</h3>
<p>Lifestyle changes are the first line of treatment for hypertension. These include dietary changes, physical exercise, and weight loss. If lifestyle changes are not enough or not effective, then blood pressure medications are used. There are many classes of medications for treating high blood pressure, and it may be necessary to take more than one type.</p>
<p>It's important to work with your doctor to manage your blood pressure. Regular monitoring, adherence to treatment plans, and a healthy lifestyle can significantly reduce the risks associated with hypertension.</p>
`
};

async function getArticle(slug: string) {
    return articleData;
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticle(params.slug);

  if (!article) {
    return <div>Article not found</div>;
  }
  
  const plainTextContent = article.content.replace(/<[^>]*>/g, ' ');

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <article className="lg:col-span-2">
            <header className="space-y-4 mb-8">
                <Badge variant="outline">{article.category}</Badge>
                <h1 className="text-4xl font-bold tracking-tight text-primary">{article.title}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={article.authorAvatar} alt={article.author} data-ai-hint="doctor portrait"/>
                            <AvatarFallback>{article.author.slice(0,1)}</AvatarFallback>
                        </Avatar>
                        <span>{article.author}</span>
                    </div>
                    <span>&middot;</span>
                    <span>{article.publishedDate}</span>
                    <span>&middot;</span>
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
                className="space-y-4 text-lg text-foreground/90"
                dangerouslySetInnerHTML={{ __html: article.content }}
            />
            
            <div className="mt-8 pt-6 border-t flex justify-between items-center">
                <p className="text-sm text-muted-foreground">Did you find this article helpful?</p>
                <div className="flex gap-2">
                    <Button variant="outline"><Bookmark className="mr-2 h-4 w-4" /> Save Article</Button>
                    <Button variant="outline"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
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
