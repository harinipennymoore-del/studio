
'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { playbookEntries } from '@/lib/data';
import { Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function PlaybookPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlaybookEntries = playbookEntries.filter((entry) =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl font-headline">Parenting Playbook</h1>
        <p className="text-muted-foreground">Gentle parenting techniques for common toddler challenges.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search for a tantrum type (e.g., 'mealtime')..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPlaybookEntries.map((entry) => (
          <Dialog key={entry.id}>
            <DialogTrigger asChild>
              <Card className="flex flex-col transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-primary">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <entry.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{entry.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{entry.description}</CardDescription>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                 <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <entry.icon className="w-8 h-8 text-primary" />
                    </div>
                    <DialogTitle className="text-2xl font-bold">{entry.title}</DialogTitle>
                  </div>
              </DialogHeader>
              <DialogDescription className="text-base mb-4">
                Here are some gentle strategies for {entry.title.toLowerCase()}:
              </DialogDescription>
              <ul className="space-y-4 list-disc list-inside text-muted-foreground">
                  {entry.strategies.map((strategy, index) => (
                    <li key={index} className="pl-2">
                      <strong className="font-semibold text-foreground">{strategy.title}:</strong> {strategy.details}
                    </li>
                  ))}
              </ul>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
