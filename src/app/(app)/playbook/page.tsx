import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { playbookEntries } from '@/lib/data';
import { Search } from 'lucide-react';

export default function PlaybookPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl font-headline">Parenting Playbook</h1>
        <p className="text-muted-foreground">Gentle parenting techniques for common toddler challenges.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search for a tantrum type (e.g., 'mealtime')..." className="pl-10" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {playbookEntries.map((entry) => (
          <Card key={entry.id} className="flex flex-col transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-primary">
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
        ))}
      </div>
    </div>
  );
}
