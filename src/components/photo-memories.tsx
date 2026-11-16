"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImagePlus, Trash2 } from "lucide-react";

interface MemoryPhoto {
  id: string;
  dataUrl: string;
  caption: string;
}

const STORAGE_KEY = "dementia-companion-photos";
const MAX_PHOTOS = 6;

export default function PhotoMemories() {
  const [photos, setPhotos] = React.useState<MemoryPhoto[]>([]);
  const [caption, setCaption] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MemoryPhoto[];
        if (Array.isArray(parsed)) setPhotos(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persistPhotos = (next: MemoryPhoto[]) => {
    setPhotos(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setError(null);
    } catch {
      setError("Browser storage is full. Try removing an older photo first.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (photos.length >= MAX_PHOTOS) {
      setError(`You can save up to ${MAX_PHOTOS} photos here.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const next: MemoryPhoto[] = [
        ...photos,
        {
          id: `${Date.now()}`,
          dataUrl: reader.result,
          caption: caption.trim() || file.name.replace(/\.[^.]+$/, ""),
        },
      ];
      persistPhotos(next);
      setCaption("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = (id: string) => {
    persistPhotos(photos.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Optional caption (e.g., Sunday picnic)"
          aria-label="Photo caption"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload a family photo"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0"
        >
          <ImagePlus className="h-4 w-4 mr-2" />
          Add Photo
        </Button>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {photos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          Add favorite family or nature photos from this device. They stay private in your browser.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="group relative rounded-lg overflow-hidden border border-border bg-background"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.dataUrl}
                alt={photo.caption}
                className="w-full h-40 object-cover"
              />
              <figcaption className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
                <span className="truncate">{photo.caption}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => removePhoto(photo.id)}
                  aria-label={`Remove ${photo.caption}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
