'use server';

/**
 * @fileOverview Provides article suggestions related to the currently viewed article.
 *
 * - suggestRelatedArticles - A function that suggests related articles.
 * - SuggestRelatedArticlesInput - The input type for the suggestRelatedArticles function.
 * - SuggestRelatedArticlesOutput - The return type for the suggestRelatedArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedArticlesInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The content of the article for which to suggest related articles.'),
  articleTitle: z.string().describe('The title of the article.'),
});

export type SuggestRelatedArticlesInput = z.infer<typeof SuggestRelatedArticlesInputSchema>;

const SuggestRelatedArticlesOutputSchema = z.object({
  relatedArticles: z
    .array(z.string())
    .describe('A list of titles of related articles.'),
});

export type SuggestRelatedArticlesOutput = z.infer<typeof SuggestRelatedArticlesOutputSchema>;

export async function suggestRelatedArticles(input: SuggestRelatedArticlesInput): Promise<SuggestRelatedArticlesOutput> {
  return suggestRelatedArticlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedArticlesPrompt',
  input: {schema: SuggestRelatedArticlesInputSchema},
  output: {schema: SuggestRelatedArticlesOutputSchema},
  prompt: `You are an expert medical article curator.

  Given the following article, suggest 3 related articles.

  Article title: {{{articleTitle}}}
  Article content: {{{articleContent}}}

  Related articles:`,
});

const suggestRelatedArticlesFlow = ai.defineFlow(
  {
    name: 'suggestRelatedArticlesFlow',
    inputSchema: SuggestRelatedArticlesInputSchema,
    outputSchema: SuggestRelatedArticlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
