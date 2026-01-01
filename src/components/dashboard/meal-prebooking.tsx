"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { CalendarIcon, Clock, Utensils } from "lucide-react";
import { format } from "date-fns";
import { menuItems } from "@/lib/data";
import { useAuth, useFirestore, useUser } from "@/firebase";
import { collection } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { useEffect } from "react";

const formSchema = z.object({
  meal: z.string({ required_error: "Please select a meal." }).min(1, "Please select a meal."),
  date: z.date({ required_error: "A date is required." }),
  time: z.string({ required_error: "Please select a time." }).min(1, "Please select a time."),
});

export function MealPrebooking() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      meal: "",
      time: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: "You must be signed in to book a meal. Please wait a moment and try again.",
      });
      if (!isUserLoading) {
        initiateAnonymousSignIn(auth);
      }
      return;
    }

    if (!firestore) return;

    const bookingData = {
      studentId: user.uid,
      menuItemId: values.meal,
      bookingTime: new Date().toISOString(),
      pickupTime: new Date(`${format(values.date, "yyyy-MM-dd")}T${values.time.split(' ')[0]}:00`).toISOString(),
      status: "booked",
    };

    const bookingsCol = collection(firestore, 'bookings');
    addDocumentNonBlocking(bookingsCol, bookingData);
    
    toast({
      title: "Meal Booked!",
      description: `Your ${menuItems.find(m => m.id === values.meal)?.name} is booked for ${format(values.date, "PPP")} at ${values.time}.`,
    });
    form.reset();
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline">Pre-book Your Meal</CardTitle>
        <CardDescription>Skip the queue and guarantee your meal. Bookings can be made up to 7 days in advance.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="meal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Meal</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <Utensils className="mr-2 h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Select a meal" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {menuItems.map(item => (
                          <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col pt-2">
                    <FormLabel className="sr-only">Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0)) || date > new Date(new Date().setDate(new Date().getDate() + 7))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time Slot</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Select a time" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="12:00 PM">12:00 PM - 1:00 PM</SelectItem>
                        <SelectItem value="1:00 PM">1:00 PM - 2:00 PM</SelectItem>
                        <SelectItem value="7:00 PM">7:00 PM - 8:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isUserLoading}>Book My Meal</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
