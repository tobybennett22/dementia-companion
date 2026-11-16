"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, RotateCcw, Trash2 } from "lucide-react";

interface RoutineItem {
  id: string;
  label: string;
  done: boolean;
}

const DEFAULT_ITEMS: RoutineItem[] = [
  { id: "water", label: "Drink a glass of water", done: false },
  { id: "meds", label: "Take morning medication", done: false },
  { id: "meal", label: "Eat a nourishing meal", done: false },
  { id: "walk", label: "Enjoy a short walk or gentle stretching", done: false },
  { id: "connect", label: "Call or chat with a friend or family member", done: false },
];

const STORAGE_KEY = "dementia-companion-routine";

export default function DailyRoutineChecklist() {
  const [items, setItems] = React.useState<RoutineItem[]>(DEFAULT_ITEMS);
  const [newLabel, setNewLabel] = React.useState("");

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RoutineItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const saveItems = (next: RoutineItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleItem = (id: string) => {
    saveItems(items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLabel.trim();
    if (!trimmed) return;
    saveItems([...items, { id: `${Date.now()}`, label: trimmed, done: false }]);
    setNewLabel("");
  };

  const removeItem = (id: string) => {
    saveItems(items.filter((item) => item.id !== id));
  };

  const resetChecks = () => {
    saveItems(items.map((item) => ({ ...item, done: false })));
  };

  const completedCount = items.filter((i) => i.done).length;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="font-headline">Daily Routine Checklist</CardTitle>
          <CardDescription>
            {completedCount} of {items.length} completed today (saved on this device).
          </CardDescription>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={resetChecks}>
          <RotateCcw className="h-4 w-4 mr-1.5" />
          Uncheck All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2.5 bg-background/60"
            >
              <label className="flex items-center gap-3 cursor-pointer flex-grow">
                <Checkbox
                  checked={item.done}
                  onCheckedChange={() => toggleItem(item.id)}
                />
                <span className={item.done ? "line-through text-muted-foreground" : ""}>
                  {item.label}
                </span>
              </label>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.label}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>

        <form onSubmit={addItem} className="flex flex-col sm:flex-row gap-2">
          <Input
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Add a daily step (e.g., Water the plants)"
            aria-label="New daily routine step"
          />
          <Button type="submit" variant="secondary" className="shrink-0">
            <Plus className="h-4 w-4 mr-1.5" />
            Add Step
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
