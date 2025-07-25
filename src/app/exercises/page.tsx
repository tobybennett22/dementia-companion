import MemoryGame from "@/components/memory-game";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music, BookAudio, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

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

const entertainmentIdeas = [
    {
        icon: Music,
        title: "Music Therapy",
        description: "Listen to calming music or favorite songs from the past. Music can evoke positive emotions and memories.",
        content: "Try creating a playlist of beloved tunes. Classical music, nature sounds, or oldies can be particularly soothing."

    },
    {
        icon: ImageIcon,
        title: "Photo Memories",
        description: "Look through photo albums or a digital gallery of family and friends. This can be a comforting and grounding activity.",
        image: "https://placehold.co/600x400.png",
        imageHint: "family album"
    },
    {
        icon: BookAudio,
        title: "Listen to a Story",
        description: "Audiobooks or podcasts can be a wonderful way to engage the imagination without the strain of reading.",
        content: "Choose short stories, poems, or familiar books. Many libraries offer free access to audiobooks."
    }
]

export default function ExercisesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Confidence & Entertainment
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Engage in simple, interactive exercises and activities designed to boost confidence, support cognitive function, and provide gentle entertainment.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        <div className="md:col-span-2">
          <DailyAffirmation />
        </div>
        
        <div className="md:col-span-2">
           <MemoryGame />
        </div>

        {entertainmentIdeas.map((idea) => (
            <Card key={idea.title} className="flex flex-col">
                 <CardHeader>
                    <div className="flex items-center gap-4">
                        <idea.icon className="w-8 h-8 text-accent" />
                        <CardTitle className="font-headline">{idea.title}</CardTitle>
                    </div>
                    <CardDescription>{idea.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    {idea.content && <p className="text-muted-foreground">{idea.content}</p>}
                    {idea.image && (
                        <div className="mt-4 aspect-video relative rounded-lg overflow-hidden">
                            <Image src={idea.image} alt={idea.title} fill className="object-cover" data-ai-hint={idea.imageHint}/>
                        </div>
                    )}
                </CardContent>
            </Card>
        ))}

      </div>
    </div>
  );
}
