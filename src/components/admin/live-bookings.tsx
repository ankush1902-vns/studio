'use client';

import { useCollection, useFirestore, useUser } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils } from 'lucide-react';
import { collection } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Skeleton } from '@/components/ui/skeleton';

export function LiveBookings() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const bookingsQuery = useMemoFirebase(
    () => (firestore && user ? collection(firestore, 'bookings') : null),
    [firestore, user]
  );
  const { data: bookings, isLoading } = useCollection(bookingsQuery);

  const showLoadingState = isUserLoading || isLoading;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
        <Utensils className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {showLoadingState ? (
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
