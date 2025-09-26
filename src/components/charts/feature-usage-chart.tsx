"use client"

import { Bar, BarChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { featureUsageData, featureUsageConfig } from '@/lib/data'

export function FeatureUsageChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Feature Usage</CardTitle>
        <CardDescription>How you're using Calm & Chuckles this month.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={featureUsageConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={featureUsageData} layout="vertical" margin={{ left: 10 }}>
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => featureUsageConfig[value as keyof typeof featureUsageConfig]?.label}
            />
            <XAxis dataKey="value" type="number" hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Bar dataKey="value" radius={5} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
