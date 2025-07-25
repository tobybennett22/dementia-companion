import MemoryGame from "@/components/memory-game";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const affirmations = [
  "I am capable and strong.",
  "Every day is a new opportunity.",
  "I am surrounded by love and support.",
  "My memories do not define my worth.",
  "I can handle the challenges of today.",
  "I choose to focus on joy and peace.",
  "I am resourceful and resilient.",
  "I am more than my diagnosis."
];

function DailyAffirmation() {
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const affirmation = affirmations[dayOfYear % affirmations.length];

  return (
    <Card className="bg-primary/20 border-primary/30">
      <CardHeader>
        <CardTitle>Daily Affirmation</CardTitle>
        <CardDescription>A positive thought to start your day.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold text-center italic text-foreground/80 py-4">
          "{affirmation}"
        </p>
      </CardContent>
    </Card>
  );
}

export default function ExercisesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Confidence Exercises
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Engage in simple, interactive exercises designed to boost confidence and support cognitive function.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        <div className="md:col-span-2">
          <DailyAffirmation />
        </div>
        
        <div className="md:col-span-2">
           <MemoryGame />
        </div>
      </div>
    </div>
  );
}
