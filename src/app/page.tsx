import Link from 'next/link';
import ArticleSummarizer from '@/components/article-summarizer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpenText, HeartHandshake, Users, Sparkles, ArrowRight } from 'lucide-react';

const quickSections = [
  {
    href: '/education',
    title: 'Dementia Education',
    description: 'Learn about different types of dementia, common symptoms, and what to expect.',
    icon: BookOpenText,
  },
  {
    href: '/strategies',
    title: 'Independence Strategies',
    description: 'Practical daily tips, safety ideas, and an interactive routine checklist.',
    icon: HeartHandshake,
  },
  {
    href: '/support',
    title: 'Support Directory',
    description: 'Direct helplines, caregiver support groups, and trusted online resources.',
    icon: Users,
  },
  {
    href: '/exercises',
    title: 'Confidence Exercises',
    description: 'Daily affirmations, a gentle memory game, music, and photo memories.',
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Welcome to Dementia Companion
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
          Your compassionate guide to understanding and living with dementia. Explore clear educational resources, practical daily tools, and trusted support.
        </p>
      </div>

      <section aria-labelledby="quick-access-heading" className="space-y-4">
        <h2 id="quick-access-heading" className="text-xl font-semibold font-headline">
          Explore Guides &amp; Tools
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {quickSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Card className="h-full transition-colors group-hover:border-accent/60 group-hover:bg-card/80">
                <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-full bg-primary/25 text-accent">
                      <section.icon className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-lg font-headline">{section.title}</CardTitle>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent shrink-0 mt-1" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Article Summarizer</CardTitle>
          <CardDescription>
            Paste the URL of an article about dementia to get a clear, easy-to-digest summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ArticleSummarizer />
        </CardContent>
      </Card>
    </div>
  );
}
