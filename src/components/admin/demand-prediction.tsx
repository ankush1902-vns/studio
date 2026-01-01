'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lightbulb, Loader2 } from 'lucide-react';
import { useCollection, useDoc, useFirestore, useUser } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { useState, useTransition } from 'react';
import { optimizeMeals } from '@/app/actions';
import { menuItems } from '@/lib/data';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';


type PredictionData = {
    name: string;
    predicted: number;
}

export function DemandPrediction() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [predictionData, setPredictionData] = useState<PredictionData[] | null>(null);

  const adminRoleRef = useMemoFirebase(
    () => (firestore && user ? doc(firestore, 'roles_admin', user.uid) : null),
    [firestore, user]
  );
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);
  const isAdmin = !!adminRole;

  const bookingsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'bookings') : null),
    [firestore, isAdmin]
  );
  const { data: bookings, isLoading: bookingsLoading } = useCollection(bookingsQuery);
  
  const showLoading = isUserLoading || isAdminLoading || bookingsLoading;

  const handlePrediction = () => {
    if (!bookings) return;

    startTransition(async () => {
        try {
            const historicalMealData = bookings.reduce((acc, booking) => {
                const mealName = menuItems.find(mi => mi.id === booking.menuItemId)?.name || 'Unknown Meal';
                const date = new Date(booking.bookingTime).toLocaleDateString();
                const key = `${date} - ${mealName}`;
                acc[key] = (acc[key] || 0) + 1;
                return acc;
            }, {} as Record<string, number>);
            
            const historicalDataString = Object.entries(historicalMealData).map(([key, count]) => `${key}: ${count}`).join('\n');
            const currentMenuString = menuItems.map(mi => mi.name).join(', ');

            const result = await optimizeMeals({
                historicalMealData: historicalDataString || "No historical data available.",
                currentMenu: currentMenuString,
                date: new Date().toISOString().split('T')[0],
            });

            // A bit of parsing to get it into chart format. This could be improved with a better AI output structure.
            const parsedPredictions = result.optimizedQuantities.split(',').map(p => {
                const [name, quantity] = p.trim().split(':');
                return { name: name.trim(), predicted: parseInt(quantity, 10) || 0 };
            });
            setPredictionData(parsedPredictions);

        } catch (error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'Prediction Failed',
                description: 'Could not generate demand predictions.'
            })
        }
    });
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            AI Demand Prediction
          </CardTitle>
          <Lightbulb className="h-4 w-4 text-muted-foreground" />
        </div>
        <CardDescription>Generate demand predictions based on historical data.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Button onClick={handlePrediction} disabled={isPending || showLoading || !isAdmin}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Generate Todays Prediction
        </Button>
        
        {!isAdmin && !showLoading && (
            <p className="text-xs text-center text-muted-foreground">
                You must be an admin to generate predictions.
            </p>
        )}

        <div className="h-[120px]">
          {isPending || showLoading ? (
            <div className="flex h-full items-center justify-around px-4">
              <Skeleton className="h-20 w-8" />
              <Skeleton className="h-16 w-8" />
              <Skeleton className="h-12 w-8" />
              <Skeleton className="h-20 w-8" />
            </div>
          ) : predictionData ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={predictionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Bar dataKey="predicted" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
             <div className="flex items-center justify-center h-full">
                <p className="text-sm text-muted-foreground">{isAdmin ? 'Click generate to see predictions.' : ''}</p>
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
