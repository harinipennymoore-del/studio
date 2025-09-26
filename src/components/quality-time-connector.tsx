'use client'

import { useState, useEffect } from 'react'
import { Dices } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { qualityTimeActivities } from '@/lib/data'

type Activity = typeof qualityTimeActivities[0]

export function QualityTimeConnector() {
  const [activity, setActivity] = useState<Activity | null>(null)

  const getRandomActivity = () => {
    const randomIndex = Math.floor(Math.random() * qualityTimeActivities.length)
    setActivity(qualityTimeActivities[randomIndex])
  }

  useEffect(() => {
    // Set initial activity on client side to avoid hydration mismatch
    getRandomActivity()
  }, [])

  return (
    <Card className="flex flex-col h-full bg-secondary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl text-accent-foreground font-headline">Quality Time Connector</CardTitle>
            <CardDescription className="mt-1">Simple, zero-prep activities</CardDescription>
          </div>
          <div className="p-3 rounded-full bg-accent/80">
            <Dices className="w-6 h-6 text-accent-foreground" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        {activity ? (
          <div className="p-6 text-center bg-background/70 rounded-xl h-full flex flex-col justify-center items-center">
            <activity.icon className="w-12 h-12 mx-auto text-muted-foreground" />
            <h3 className="mt-4 text-xl font-bold">{activity.title}</h3>
            <p className="mt-2 text-muted-foreground">{activity.description}</p>
          </div>
        ) : (
          <div className="p-6 text-center bg-muted rounded-xl animate-pulse h-full flex flex-col justify-center items-center">
            <div className="w-12 h-12 mx-auto bg-gray-300 rounded-full"></div>
            <div className="h-6 mt-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
            <div className="h-4 mt-2 bg-gray-300 rounded w-full mx-auto"></div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={getRandomActivity} variant="outline" className="w-full text-base">
          <Dices className="w-4 h-4 mr-2" />
          Generate New Activity
        </Button>
      </CardFooter>
    </Card>
  )
}
