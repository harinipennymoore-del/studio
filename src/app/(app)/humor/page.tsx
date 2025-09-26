
'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { humorItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function HumorPage() {
  const imageMap = new Map(PlaceHolderImages.map((img) => [img.id, img]));
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

  const handleCardClick = (id: string) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl font-headline">Humor Vault</h1>
        <p className="text-muted-foreground">A quick mental break for when you need it most. Click a card!</p>
      </div>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {humorItems.map((item) => {
          const placeholder = imageMap.get(item.id);
          const isFlipped = flippedCards.has(item.id);

          return (
            <div key={item.id} className="[perspective:1000px]" onClick={() => handleCardClick(item.id)}>
              <Card
                className={cn(
                  'break-inside-avoid cursor-pointer transition-transform duration-700 [transform-style:preserve-3d]',
                  isFlipped && '[transform:rotateY(180deg)]'
                )}
              >
                {/* Front of card */}
                <div className="[backface-visibility:hidden] w-full h-full">
                  {placeholder && (
                    <CardContent className="p-0">
                      <Image
                        src={placeholder.imageUrl}
                        alt={placeholder.description}
                        data-ai-hint={placeholder.imageHint}
                        width={500}
                        height={500}
                        className="object-cover w-full h-auto rounded-t-lg"
                      />
                    </CardContent>
                  )}
                  <CardFooter className="p-4">
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                  </CardFooter>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden] bg-card rounded-lg flex items-center justify-center p-4">
                   <CardContent className="text-center">
                    <p className="text-lg font-medium text-foreground">{item.content}</p>
                  </CardContent>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
