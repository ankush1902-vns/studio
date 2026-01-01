'use client';

import { useCollection, useFirestore } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils } from 'lucide-react';
import { collection } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Skeleton } from '@/components/ui/skeleton';

export function LiveBookings() {
  const firestore = useFirestore();
  const bookingsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'bookings') : null),
    [firestore]
  );
  const { data: bookings, isLoading } = useCollection(bookingsQuery);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
        <Utensils className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-1/4" />
        ) : (
          <div className="text-2xl font-bold">{bookings?.length ?? 0}</div>
        )}
        <p className="text-xs text-muted-foreground">
          Live count of all meal bookings.
        </p>
      </CardContent>
    </Card>
  );
}
