import MemoryGame from "@/components/memory-game";
import DailyAffirmation from "@/components/daily-affirmation";
import PhotoMemories from "@/components/photo-memories";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music, BookAudio, Image as ImageIcon } from "lucide-react";

export default function ExercisesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Confidence &amp; Entertainment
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

        <Card className="flex flex-col md:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-4">
              <ImageIcon className="w-8 h-8 text-accent" />
              <div>
                <CardTitle className="font-headline">Photo Memories</CardTitle>
                <CardDescription>
                  Look through familiar photos of family, friends, and favorite places.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <PhotoMemories />
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Music className="w-8 h-8 text-accent" />
              <CardTitle className="font-headline">Music Therapy</CardTitle>
            </div>
            <CardDescription>
              Listen to calming music or favorite songs from the past. Music can evoke positive emotions and memories.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">
              Try creating a playlist of beloved tunes. Classical music, nature sounds, or favorite songs from younger years can be particularly soothing.
            </p>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <BookAudio className="w-8 h-8 text-accent" />
              <CardTitle className="font-headline">Listen to a Story</CardTitle>
            </div>
            <CardDescription>
              Audiobooks or podcasts can be a wonderful way to engage the imagination without the strain of reading.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">
              Choose short stories, poems, or familiar books. Many local libraries offer free access to audiobooks.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
