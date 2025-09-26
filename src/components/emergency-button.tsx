'use client';

import { Zap } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function EmergencyButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-col h-full transition-all duration-300 cursor-pointer hover:shadow-xl hover:-translate-y-1 hover:border-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl text-primary font-headline">Toddler Soother</CardTitle>
                <CardDescription className="mt-1">For immediate calm</CardDescription>
              </div>
              <div className="p-3 rounded-full bg-primary/10">
                <Zap className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col justify-between flex-grow">
            <p className="text-muted-foreground">
              Launch a short, guided 'belly breath' animation to help your little one find their center.
            </p>
            <Button size="lg" className="w-full mt-4 text-lg">
              Activate Emergency Calm
            </Button>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md h-[450px] flex flex-col items-center justify-center text-center">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Take a Deep Breath</DialogTitle>
          <DialogDescription>
            Follow the circle. Breathe in... and breathe out.
          </DialogDescription>
        </DialogHeader>
        <div className="relative w-48 h-48 mt-8">
          <div className="breathing-circle"></div>
          <div className="breathing-text"></div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
