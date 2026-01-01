'use client';

import { Header } from '@/components/layout/header';
import { LiveBookings } from '@/components/admin/live-bookings';
import { DemandPrediction } from '@/components/admin/demand-prediction';
import { WastageAnalytics } from '@/components/admin/wastage-analytics';
import { AddWastageForm } from '@/components/admin/add-wastage-form';

export default function AdminDashboard() {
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
            <div className="flex flex-col gap-6">
              <WastageAnalytics />
              <AddWastageForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
