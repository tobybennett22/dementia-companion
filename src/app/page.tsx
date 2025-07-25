import ArticleSummarizer from '@/components/article-summarizer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Welcome to Dementia Companion
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your compassionate guide to understanding and living with dementia. Here you can find educational resources, support, and tools to help you on your journey.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Article Summarizer</CardTitle>
          <CardDescription>
            Enter the URL of an article about dementia to get a quick summary. This tool helps you stay informed with easy-to-digest information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ArticleSummarizer />
        </CardContent>
      </Card>
    </div>
  );
}
