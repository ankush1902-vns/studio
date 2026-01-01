
'use client';

import { UtensilsCrossed, LogOut, LogIn, UserCog } from 'lucide-react';
import Link from 'next/link';
import { useAuth, useDoc, useFirestore, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '../ui/button';
import { useMemoFirebase } from '@/firebase/provider';
import { doc } from 'firebase/firestore';

export function Header() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const adminRoleRef = useMemoFirebase(
    () => (firestore && user ? doc(firestore, 'roles_admin', user.uid) : null),
    [firestore, user]
  );
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);
  const isAdmin = !!adminRole;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Signed Out',
        description: "You have been successfully signed out.",
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'There was an error signing you out.',
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card">
      <div className="container mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6 md:px-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold font-headline">
          <div className="bg-primary text-primary-foreground flex h-10 w-10 items-center justify-center rounded-lg shadow-md">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <span className="text-xl tracking-tight">Campus Cuisine Connect</span>
        </Link>

        <div className="flex items-center gap-2">
            {!isUserLoading && isAdmin && (
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/admin">
                        <UserCog className="mr-2 h-4 w-4" />
                        Admin
                    </Link>
                </Button>
            )}
            {!isUserLoading && user ? (
                <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
                </Button>
            ) : !isUserLoading && !user ? (
                <Button variant="outline" size="sm" asChild>
                <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Login
                </Link>
                </Button>
            ) : null}
        </div>

      </div>
    </header>
  );
}
