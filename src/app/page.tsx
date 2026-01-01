import { Header } from '@/components/layout/header';
import { CrowdStatus } from '@/components/dashboard/crowd-status';
import { LiveMenu } from '@/components/dashboard/live-menu';
import { MealPrebooking } from '@/components/dashboard/meal-prebooking';
import { FeedbackForm } from '@/components/dashboard/feedback-form';
import { MealSuggestions } from '@/components/dashboard/meal-suggestions';
import { WasteReduction } from '@/components/dashboard/waste-reduction';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-muted/30 p-4 sm:p-6 md:p-8">
        <div className="mx-auto grid w-full max-w-screen-xl grid-cols-1 gap-6 lg:grid-cols-12">
          
          <div className="lg:col-span-12">
            <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">
              Your Canteen Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening at the canteen today.</p>
          </div>
          
          <div className="lg:col-span-8">
            <LiveMenu />
          </div>
          
          <div className="lg:col-span-4 flex flex-col gap-6">
            <CrowdStatus />
            <FeedbackForm />
          </div>
          
          <div className="lg:col-span-12">
            <MealPrebooking />
          </div>
          
          <div className="lg:col-span-6">
            <MealSuggestions />
          </div>

          <div className="lg:col-span-6">
            <WasteReduction />
          </div>

        </div>
      </main>
    </div>
  );
}
