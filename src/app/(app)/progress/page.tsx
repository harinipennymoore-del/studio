import { FeatureUsageChart } from '@/components/charts/feature-usage-chart';
import { InterventionEffectivenessChart } from '@/components/charts/intervention-effectiveness-chart';

export default function ProgressPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl font-headline">My Progress</h1>
        <p className="text-muted-foreground">Track your journey and see what's working.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-1 xl:grid-cols-2">
        <FeatureUsageChart />
        <InterventionEffectivenessChart />
      </div>
    </div>
  );
}
