"use client"

import { Line, LineChart, XAxis, YAxis, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { interventionEffectivenessData, interventionEffectivenessConfig } from "@/lib/data"

export function InterventionEffectivenessChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Intervention Effectiveness</CardTitle>
        <CardDescription>Average calming score (out of 5) for each method over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={interventionEffectivenessConfig} className="min-h-[300px] w-full">
          <LineChart accessibilityLayer data={interventionEffectivenessData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <XAxis dataKey="month" />
            <YAxis domain={[0, 5]} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line type="monotone" dataKey="Belly Breathing" stroke="var(--color-Belly Breathing)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Funny Song" stroke="var(--color-Funny Song)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Calm Soundscape" stroke="var(--color-Calm Soundscape)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
