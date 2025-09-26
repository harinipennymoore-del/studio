import { EmergencyButton } from '@/components/emergency-button';
import { QualityTimeConnector } from '@/components/quality-time-connector';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl font-headline">Welcome, Parent!</h1>
        <p className="text-muted-foreground">Quick tools to find your calm and connect.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <EmergencyButton />
        <QualityTimeConnector />
      </div>
    </div>
  );
}
