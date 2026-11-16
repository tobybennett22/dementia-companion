import DailyRoutineChecklist from "@/components/daily-routine-checklist";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, ListChecks, NotebookText, Puzzle, Smile, Map } from "lucide-react";

const strategies = [
  {
    icon: Calendar,
    title: "Establish a Routine",
    description: "A consistent daily schedule for meals, medication, and activities can reduce confusion and provide a sense of security."
  },
  {
    icon: ListChecks,
    title: "Simplify Tasks",
    description: "Break down complex tasks into smaller, manageable steps. This helps prevent feeling overwhelmed and fosters a sense of accomplishment."
  },
  {
    icon: NotebookText,
    title: "Use Memory Aids",
    description: "Utilize calendars, to-do lists, sticky notes, and labeled photos to help with memory and daily orientation."
  },
  {
    icon: Map,
    title: "Create a Safe Environment",
    description: "Modify the home to ensure safety: remove tripping hazards, install grab bars, and ensure good lighting."
  },
  {
    icon: Puzzle,
    title: "Stay Mentally Active",
    description: "Engage in puzzles, games, reading, or hobbies that stimulate the brain and can help maintain cognitive function."
  },
  {
    icon: Smile,
    title: "Focus on Social Engagement",
    description: "Regular interaction with friends, family, and support groups can combat isolation and improve mood and well-being."
  }
];

export default function StrategiesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Independence Strategies
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Practical tips and strategies for people living with dementia to help maintain independence and quality of life.
        </p>
      </div>

      <DailyRoutineChecklist />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {strategies.map((strategy, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
              <div className="p-3 rounded-full bg-primary/20 text-primary-foreground">
                <strategy.icon className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="font-headline">{strategy.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{strategy.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
