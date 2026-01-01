
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDoc, useFirestore, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Header } from '@/components/layout/header';
import { LiveBookings } from '@/components/admin/live-bookings';
import { DemandPrediction } from '@/components/admin/demand-prediction';
import { WastageAnalytics } from '@/components/admin/wastage-analytics';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboard() {
  const router = useRouter();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const adminRoleRef = useMemoFirebase(
    () => (firestore && user ? doc(firestore, 'roles_admin', user.uid) : null),
    [firestore, user]
  );
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);

  const isAdmin = !!adminRole;
  const isLoading = isUserLoading || isAdminLoading;

  useEffect(() => {
    // If loading is finished and there's no user or the user is not an admin, redirect.
    if (!isLoading && (!user || !isAdmin)) {
      router.replace('/login');
    }
  }, [isLoading, user, isAdmin, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="mx-auto w-full max-w-screen-xl">
            <Skeleton className="h-9 w-64 mb-2" />
            <Skeleton className="h-5 w-80 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <Skeleton className="h-48 rounded-lg" />
              <Skeleton className="h-64 rounded-lg" />
              <Skeleton className="h-64 rounded-lg" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Only render the dashboard if the user is an admin
  if (user && isAdmin) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex-1 bg-muted/30 p-4 sm:p-6 md:p-8">
          <div className="mx-auto grid w-full max-w-screen-xl grid-cols-1 gap-6">
            <div className="lg:col-span-12">
              <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground mt-1">
                Live insights into canteen operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <LiveBookings />
              <DemandPrediction />
              <WastageAnalytics />
            </div>
          </div>
        </main>
      </div>
    );
  }
  
  // Render nothing or a redirecting message while redirect happens
  return null;
}
