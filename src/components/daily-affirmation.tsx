"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Volume2 } from "lucide-react";

const affirmations = [
  "I am capable and strong.",
  "Every day is a new opportunity.",
  "I am surrounded by love and support.",
  "My memories do not define my worth.",
  "I can handle the challenges of today.",
  "I choose to focus on joy and peace.",
  "I am resourceful and resilient.",
  "I am more than my diagnosis.",
];

export default function DailyAffirmation() {
  const [index, setIndex] = React.useState(0);
  const [canSpeak, setCanSpeak] = React.useState(false);

  React.useEffect(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    setIndex(dayOfYear % affirmations.length);
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const affirmation = affirmations[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % affirmations.length);
  };

  const handleReadAloud = () => {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(affirmation);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Card className="bg-primary/20 border-primary/30">
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Daily Affirmation</CardTitle>
          <CardDescription>A positive thought to start your day.</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          {canSpeak && (
            <Button type="button" variant="outline" size="sm" onClick={handleReadAloud}>
              <Volume2 className="h-4 w-4 mr-1.5" />
              Read Aloud
            </Button>
          )}
          <Button type="button" variant="outline" size="sm" onClick={handleNext}>
            <RefreshCw className="h-4 w-4 mr-1.5" />
            Next
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold text-center italic text-foreground/85 py-4">
          &ldquo;{affirmation}&rdquo;
        </p>
      </CardContent>
    </Card>
  );
}
