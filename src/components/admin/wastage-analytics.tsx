'use client';

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Skeleton } from '../ui/skeleton';
import { useMemo } from 'react';

export function WastageAnalytics() {
  const firestore = useFirestore();
  const wastageQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'wastageAnalytics') : null),
    [firestore]
  );
  const { data: wastageData, isLoading } = useCollection(wastageQuery);

  const chartData = useMemo(() => {
    if (!wastageData) return [];
    return wastageData
        .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map(item => ({
            date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            wasted: item.wastageQuantity
        }));
  }, [wastageData]);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
            Food Wastage Analytics
            </CardTitle>
            <Trash2 className="h-4 w-4 text-muted-foreground" />
        </div>
        <CardDescription>Trend of wasted meal portions over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[150px]">
          {isLoading && (
             <div className="flex h-full items-end justify-around px-4">
                <Skeleton className="h-12 w-4" />
                <Skeleton className="h-20 w-4" />
                <Skeleton className="h-10 w-4" />
                <Skeleton className="h-16 w-4" />
                <Skeleton className="h-24 w-4" />
             </div>
          )}
          {!isLoading && chartData && chartData.length > 0 && (
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                <Tooltip
                    contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    }}
                />
                <Line type="monotone" dataKey="wasted" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} />
                </LineChart>
            </ResponsiveContainer>
          )}
          {!isLoading && (!chartData || chartData.length === 0) && (
             <div className="flex h-full items-center justify-center">
                <p className="text-sm text-muted-foreground">No wastage data available.</p>
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
