"use client";

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Smile,
  Heart,
  Star,
  Sun,
  Cloud,
  Anchor,
  Plane,
  Gift,
  RefreshCw,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react';

interface IconDefinition {
  pairId: string;
  label: string;
  Icon: LucideIcon;
}

interface CardItem extends IconDefinition {
  uid: number;
}

type Difficulty = 'easy' | 'medium' | 'standard';

const DIFFICULTY_CONFIG: Record<Difficulty, { label: string; pairs: number; colsClass: string }> = {
  easy: { label: 'Easy (6)', pairs: 3, colsClass: 'grid-cols-3' },
  medium: { label: 'Medium (12)', pairs: 6, colsClass: 'grid-cols-3 sm:grid-cols-4' },
  standard: { label: 'Standard (16)', pairs: 8, colsClass: 'grid-cols-4' },
};

const ALL_ICONS: IconDefinition[] = [
  { pairId: 'smile', label: 'Smile', Icon: Smile },
  { pairId: 'heart', label: 'Heart', Icon: Heart },
  { pairId: 'star', label: 'Star', Icon: Star },
  { pairId: 'sun', label: 'Sun', Icon: Sun },
  { pairId: 'cloud', label: 'Cloud', Icon: Cloud },
  { pairId: 'anchor', label: 'Anchor', Icon: Anchor },
  { pairId: 'plane', label: 'Plane', Icon: Plane },
  { pairId: 'gift', label: 'Gift', Icon: Gift },
];

function buildDeck(pairCount: number): CardItem[] {
  const selected = ALL_ICONS.slice(0, pairCount);
  const doubled = [...selected, ...selected].map((item, idx) => ({
    ...item,
    uid: idx,
  }));
  return doubled
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

export default function MemoryGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const resetGame = useCallback((nextDifficulty: Difficulty = difficulty) => {
    const pairCount = DIFFICULTY_CONFIG[nextDifficulty].pairs;
    setCards(buildDeck(pairCount));
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
    setStatusMessage(`Started a new ${nextDifficulty} game with ${pairCount * 2} cards.`);
  }, [difficulty]);

  useEffect(() => {
    resetGame(difficulty);
  }, [difficulty, resetGame]);

  useEffect(() => {
    if (flippedIndices.length !== 2) return;

    const [firstIndex, secondIndex] = flippedIndices;
    const firstCard = cards[firstIndex];
    const secondCard = cards[secondIndex];

    if (!firstCard || !secondCard) return;

    const isMatch = firstCard.pairId === secondCard.pairId;
    if (isMatch) {
      setMatchedPairIds((prev) =>
        prev.includes(firstCard.pairId) ? prev : [...prev, firstCard.pairId]
      );
      setStatusMessage(`Matched ${firstCard.label}!`);
    } else {
      setStatusMessage(`${firstCard.label} and ${secondCard.label} do not match.`);
    }

    const timeout = setTimeout(() => {
      setFlippedIndices([]);
    }, isMatch ? 500 : 1200);

    setMoves((prev) => prev + 1);
    return () => clearTimeout(timeout);
  }, [flippedIndices, cards]);

  const handleCardClick = (index: number) => {
    const card = cards[index];
    if (
      !card ||
      flippedIndices.length === 2 ||
      flippedIndices.includes(index) ||
      matchedPairIds.includes(card.pairId)
    ) {
      return;
    }
    setFlippedIndices((prev) => [...prev, index]);
  };

  const totalPairs = DIFFICULTY_CONFIG[difficulty].pairs;
  const isGameWon = cards.length > 0 && matchedPairIds.length === totalPairs;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Memory Game</CardTitle>
            <CardDescription>Match the pairs of icons at your own pace.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(DIFFICULTY_CONFIG) as Difficulty[]).map((level) => (
              <Button
                key={level}
                type="button"
                size="sm"
                variant={difficulty === level ? 'default' : 'outline'}
                onClick={() => setDifficulty(level)}
                aria-pressed={difficulty === level}
              >
                {DIFFICULTY_CONFIG[level].label}
              </Button>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => resetGame(difficulty)}
              aria-label="Reset Game"
            >
              <RefreshCw className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="sr-only" aria-live="polite">
          {isGameWon
            ? `Congratulations! You completed the game in ${moves} moves.`
            : statusMessage}
        </div>

        {isGameWon ? (
          <div className="text-center py-10 space-y-3">
            <h3 className="text-2xl font-bold text-accent">Congratulations!</h3>
            <p className="text-muted-foreground">
              You matched all {totalPairs} pairs in {moves} moves.
            </p>
            <Button type="button" onClick={() => resetGame(difficulty)} className="mt-2">
              Play Again
            </Button>
          </div>
        ) : (
          <>
            <div className={cn("grid gap-3 sm:gap-4 max-w-xl mx-auto", DIFFICULTY_CONFIG[difficulty].colsClass)}>
              {cards.map((card, index) => {
                const isFlipped = flippedIndices.includes(index);
                const isMatched = matchedPairIds.includes(card.pairId);
                const isRevealed = isFlipped || isMatched;
                const Icon = card.Icon;

                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardClick(index)}
                    disabled={isMatched}
                    aria-pressed={isRevealed}
                    aria-label={
                      isMatched
                        ? `Card ${index + 1}, ${card.label}, matched`
                        : isFlipped
                        ? `Card ${index + 1}, ${card.label}`
                        : `Card ${index + 1}, face down`
                    }
                    className={cn(
                      "relative aspect-square rounded-lg flex items-center justify-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isMatched
                        ? "bg-primary text-primary-foreground opacity-85 cursor-default"
                        : isFlipped
                        ? "bg-primary/85 text-primary-foreground"
                        : "bg-primary/20 hover:bg-primary/35 text-accent cursor-pointer"
                    )}
                    style={{
                      perspective: '1000px',
                      transformStyle: 'preserve-3d',
                      transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <HelpCircle className="w-1/3 h-1/3 opacity-45" />
                    </span>
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <Icon className="w-1/2 h-1/2" />
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-center mt-4 text-sm text-muted-foreground">
              Moves: {moves} &middot; Pairs found: {matchedPairIds.length} / {totalPairs}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
