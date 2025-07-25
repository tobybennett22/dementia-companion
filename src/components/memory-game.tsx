"use client";

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Smile, Heart, Star, Sun, Cloud, Anchor, Plane, Gift } from 'lucide-react';
import { RefreshCw } from 'lucide-react';

const icons = [Smile, Heart, Star, Sun, Cloud, Anchor, Plane, Gift];
const gameIcons = [...icons, ...icons];

const shuffleArray = (array: any[]) => {
  return array.map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
};

export default function MemoryGame() {
  const [shuffledIcons, setShuffledIcons] = useState<any[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<any[]>([]);
  const [moves, setMoves] = useState(0);

  const resetGame = () => {
    setShuffledIcons(shuffleArray(gameIcons));
    setFlippedIndices([]);
    setMatchedPairs([]);
    setMoves(0);
  };
  
  useEffect(() => {
    resetGame();
  }, []);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      const firstIcon = shuffledIcons[firstIndex];
      const secondIcon = shuffledIcons[secondIndex];

      if (firstIcon === secondIcon) {
        setMatchedPairs(prev => [...prev, firstIcon]);
      }

      const timeout = setTimeout(() => {
        setFlippedIndices([]);
      }, 1200);

      setMoves(prev => prev + 1);
      return () => clearTimeout(timeout);
    }
  }, [flippedIndices, shuffledIcons]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || flippedIndices.includes(index) || matchedPairs.includes(shuffledIcons[index])) {
      return;
    }
    setFlippedIndices(prev => [...prev, index]);
  };
  
  const isGameWon = matchedPairs.length === icons.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Memory Game</CardTitle>
                <CardDescription>Match the pairs of icons.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={resetGame}>
                <RefreshCw className="h-5 w-5" />
                <span className="sr-only">Reset Game</span>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isGameWon ? (
          <div className="text-center py-10">
            <h3 className="text-2xl font-bold text-accent">Congratulations!</h3>
            <p className="text-muted-foreground">You completed the game in {moves} moves.</p>
            <Button onClick={resetGame} className="mt-4">Play Again</Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-4 gap-4">
              {shuffledIcons.map((Icon, index) => {
                const isFlipped = flippedIndices.includes(index);
                const isMatched = matchedPairs.includes(Icon);
                return (
                  <div
                    key={index}
                    className={cn(
                      "aspect-square rounded-lg flex items-center justify-center cursor-pointer transition-transform duration-300",
                      isFlipped || isMatched ? "bg-primary/80" : "bg-primary/20 hover:bg-primary/40"
                    )}
                    onClick={() => handleCardClick(index)}
                    style={{ transformStyle: 'preserve-3d', transform: isFlipped || isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                  >
                    <div className="absolute w-full h-full flex items-center justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                      <Icon className="w-1/2 h-1/2 text-primary-foreground" />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-center mt-4 text-muted-foreground">Moves: {moves}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
