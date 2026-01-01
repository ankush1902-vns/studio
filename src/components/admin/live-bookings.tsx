'use client';

import {
  useCollection,
  useDoc,
  useFirestore,
  useUser,
} from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils } from 'lucide-react';
import { collection, doc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Skeleton } from '@/components/ui/skeleton';

export function LiveBookings() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  // Check if the current user is an admin
  const adminRoleRef = useMemoFirebase(
    () => (firestore && user ? doc(firestore, 'roles_admin', user.uid) : null),
    [firestore, user]
  );
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);
  const isAdmin = !!adminRole;

  // Only fetch bookings if the user is an admin
  const bookingsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'bookings') : null),
    [firestore, isAdmin]
  );
  const { data: bookings, isLoading: isBookingsLoading } =
    useCollection(bookingsQuery);

  const showLoadingState = isUserLoading || isAdminLoading || isBookingsLoading;
  const canShowData = !showLoadingState && user && isAdmin;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
        <Utensils className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {showLoadingState && <Skeleton className="h-8 w-1/4" />}
        {canShowData && <div className="text-2xl font-bold">{bookings?.length ?? 0}</div>}
        {!user && !isUserLoading && (
           <p className="text-xs text-muted-foreground">
             Please log in to view bookings.
           </p>
        )}
        {user && !isAdmin && !isAdminLoading && (
           <p className="text-xs text-muted-foreground">
             You do not have permission to view bookings.
           </p>
        )}
        
        {user && isAdmin && (
            <p className="text-xs text-muted-foreground">
              Live count of all meal bookings.
            </p>
        )}
      </CardContent>
    </Card>
  );
}
