"use client";

import { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function CrowdStatus() {
  const [crowdLevel, setCrowdLevel] = useState(50);
  const [statusText, setStatusText] = useState("Moderate");

  useEffect(() => {
    // Initial random value to avoid hydration mismatch
    const initialLevel = Math.floor(Math.random() * 101);
    setCrowdLevel(initialLevel);
    updateStatusText(initialLevel);

    const interval = setInterval(() => {
      const newLevel = Math.floor(Math.random() * 101);
      setCrowdLevel(newLevel);
      updateStatusText(newLevel);
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const updateStatusText = (level: number) => {
    if (level < 33) {
      setStatusText("Not Busy");
    } else if (level < 66) {
      setStatusText("Moderate");
    } else {
      setStatusText("Very Busy");
    }
  };

  return (
    <Card className="h-full shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium font-headline">Live Canteen Crowd</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{statusText}</div>
        <p className="text-xs text-muted-foreground">{crowdLevel}% capacity</p>
        <Progress value={crowdLevel} className="mt-4 h-2" />
        <p className="text-xs text-muted-foreground mt-2">Last updated just now</p>
      </CardContent>
    </Card>
  );
}
