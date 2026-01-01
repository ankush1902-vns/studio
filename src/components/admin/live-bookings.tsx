'use client';

import { useCollection, useDoc, useFirestore, useUser } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Utensils } from 'lucide-react';
import { collection, doc, query, orderBy, limit } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Skeleton } from '@/components/ui/skeleton';
import { menuItems } from '@/lib/data';

export function LiveBookings() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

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
  const { data: bookings, isLoading: isBookingsLoading } = useCollection(bookingsQuery);

  const recentBookingsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? query(collection(firestore, 'bookings'), orderBy('bookingTime', 'desc'), limit(5)) : null),
    [firestore, isAdmin]
  );
  const { data: recentBookings, isLoading: isRecentBookingsLoading } = useCollection(recentBookingsQuery);

  const showLoadingState = isUserLoading || isAdminLoading || isBookingsLoading || isRecentBookingsLoading;
  const canShowData = !showLoadingState && user && isAdmin;

  const getMealName = (menuItemId: string) => {
    return menuItems.find(item => item.id === menuItemId)?.name || 'Unknown Meal';
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
        </div>
         <CardDescription>Live count of all meal bookings and the 5 most recent.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {showLoadingState && <Skeleton className="h-8 w-1/4" />}
        {canShowData && <div className="text-3xl font-bold">{bookings?.length ?? 0}</div>}
        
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
        
        {canShowData && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Recent Bookings</h4>
            {recentBookings && recentBookings.length > 0 ? (
              <ul className="space-y-1 text-xs text-muted-foreground">
                {recentBookings.map((booking) => (
                  <li key={booking.id} className="flex justify-between">
                    <span>{getMealName(booking.menuItemId)}</span>
                    <span className="font-mono text-xs">{new Date(booking.bookingTime).toLocaleTimeString()}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">No recent bookings.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
