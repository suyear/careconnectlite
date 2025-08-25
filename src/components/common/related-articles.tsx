'use client';
import { suggestRelatedArticles } from '@/ai/flows/suggest-related-articles';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';

type RelatedArticlesProps = {
  articleTitle: string;
  articleContent: string;
};

export function RelatedArticles({ articleTitle, articleContent }: RelatedArticlesProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      try {
        setLoading(true);
        const result = await suggestRelatedArticles({ articleTitle, articleContent });
        setSuggestions(result.relatedArticles);
      } catch (error) {
        console.error("Failed to fetch related articles:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }
    fetchSuggestions();
  }, [articleTitle, articleContent]);

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Lightbulb className="h-5 w-5" />
          Related Articles
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-5 w-3/5" />
            <Skeleton className="h-5 w-4/5" />
          </div>
        ) : (
          <ul className="space-y-2 list-disc list-inside text-primary/80">
            {suggestions.map((title, index) => (
              <li key={index} className="hover:text-primary transition-colors">
                <a href="#" className="underline-offset-4 hover:underline">{title}</a>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
