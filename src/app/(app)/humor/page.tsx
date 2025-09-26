import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { humorItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HumorPage() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl font-headline">Humor Vault</h1>
        <p className="text-muted-foreground">A quick mental break for when you need it most.</p>
      </div>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {humorItems.map((item) => {
          const placeholder = imageMap.get(item.id);
          return (
            <Card key={item.id} className="break-inside-avoid">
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
            </Card>
          );
        })}
      </div>
    </div>
  );
}
