import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card">
      <div className="container mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6 md:px-8">
        <Link
          href="#"
          className="flex items-center gap-3 text-lg font-semibold font-headline"
        >
          <div className="bg-primary text-primary-foreground flex h-10 w-10 items-center justify-center rounded-lg shadow-md">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <span className="text-xl tracking-tight">Campus Cuisine Connect</span>
        </Link>
      </div>
    </header>
  );
}
