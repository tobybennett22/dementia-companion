'use server';

/**
 * @fileOverview Summarizes articles about dementia given a URL.
 *
 * - summarizeArticle - A function that fetches and summarizes an article about dementia.
 * - SummarizeArticleInput - The input type for the summarizeArticle function.
 * - SummarizeArticleOutput - The return type for the summarizeArticle function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeArticleInputSchema = z.object({
  url: z.string().url().describe('The URL of the article to summarize.'),
});
export type SummarizeArticleInput = z.infer<typeof SummarizeArticleInputSchema>;

const SummarizeArticlePromptInputSchema = z.object({
  url: z.string().url(),
  articleText: z.string(),
});

const SummarizeArticleOutputSchema = z.object({
  summary: z.string().describe('A concise, compassionate, easy-to-read summary of the article.'),
});
export type SummarizeArticleOutput = z.infer<typeof SummarizeArticleOutputSchema>;

const MAX_ARTICLE_CHARS = 24_000;

function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '::1' ||
    lower === '[::1]' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  // Block IPv4 private, loopback, and link-local ranges
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }

  return false;
}

function extractReadableText(html: string): string {
  const withoutBlocks = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ');

  const stripped = withoutBlocks
    .replace(/<\/(p|div|li|h[1-6]|tr|br|article|section)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return stripped.slice(0, MAX_ARTICLE_CHARS);
}

async function fetchArticleText(rawUrl: string): Promise<string> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only HTTP and HTTPS URLs are supported.');
  }
  if (isPrivateOrLocalHostname(parsed.hostname)) {
    throw new Error('Private or local network URLs are not allowed.');
  }

  const response = await fetch(parsed.toString(), {
    headers: {
      'User-Agent': 'DementiaCompanionBot/1.0 (+https://localhost)',
      Accept: 'text/html,text/plain;q=0.9,*/*;q=0.1',
    },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Could not load article (HTTP ${response.status}).`);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html') && !contentType.includes('text/plain')) {
    throw new Error('This URL does not point to a readable web page or text article.');
  }

  const body = await response.text();
  const text = contentType.includes('text/plain')
    ? body.trim().slice(0, MAX_ARTICLE_CHARS)
    : extractReadableText(body);

  if (text.length < 100) {
    throw new Error('Not enough readable text could be extracted from that page.');
  }

  return text;
}

export async function summarizeArticle(
  input: SummarizeArticleInput
): Promise<SummarizeArticleOutput> {
  return summarizeArticleFlow(input);
}

const summarizeArticlePrompt = ai.definePrompt({
  name: 'summarizeArticlePrompt',
  input: { schema: SummarizeArticlePromptInputSchema },
  output: { schema: SummarizeArticleOutputSchema },
  prompt: `You are a compassionate health communicator helping people living with dementia and their caregivers understand articles clearly.

Summarize the following article from {{{url}}} in plain, supportive language:
1. Start with a 2-3 sentence plain-language overview.
2. Provide 3-5 short bullet points with the most practical takeaways.
3. Avoid medical jargon where simpler words work.

Article text:
{{{articleText}}}`,
});

const summarizeArticleFlow = ai.defineFlow(
  {
    name: 'summarizeArticleFlow',
    inputSchema: SummarizeArticleInputSchema,
    outputSchema: SummarizeArticleOutputSchema,
  },
  async (input) => {
    const articleText = await fetchArticleText(input.url);
    const { output } = await summarizeArticlePrompt({
      url: input.url,
      articleText,
    });
    return output!;
  }
);
