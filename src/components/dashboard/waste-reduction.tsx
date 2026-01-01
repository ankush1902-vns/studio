"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { optimizeMeals } from "@/app/actions";
import { Trash2, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  historicalMealData: z.string().min(10, "Please provide historical data."),
  currentMenu: z.string().min(10, "Please provide the current menu."),
});

type OptimizeResult = {
    optimizedQuantities: string;
    reasoning: string;
}

export function WasteReduction() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<OptimizeResult | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      historicalMealData: "Monday: Pasta - 50, Curry - 30, Salad - 20.\nTuesday: Pasta - 60, Curry - 25, Salad - 22.",
      currentMenu: "Pasta, Curry, Salad",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      try {
        const res = await optimizeMeals({
          ...values,
          date: format(new Date(), "yyyy-MM-dd"),
        });
        setResult(res);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "An error occurred",
          description: "Could not optimize quantities. Please try again.",
        });
      }
    });
  }

  return (
    <Card className="h-full shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Trash2 className="text-primary" />
          AI Waste Reduction Tool
        </CardTitle>
        <CardDescription>Optimize meal prep quantities for today to reduce waste.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="historicalMealData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Meal booking history..." {...field} rows={3} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentMenu"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Menu</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Today's menu items..." {...field} rows={2}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash2 className="mr-2 h-4 w-4" />}
              Optimize Quantities
            </Button>
          </form>
        </Form>
        {result && (
            <div className="mt-6 space-y-4">
                <div className="rounded-lg border bg-secondary/50 p-4">
                    <h4 className="font-semibold mb-2">Optimized Quantities:</h4>
                    <p className="text-sm text-secondary-foreground whitespace-pre-wrap">{result.optimizedQuantities}</p>
                </div>
                <div className="rounded-lg border bg-secondary/50 p-4">
                    <h4 className="font-semibold mb-2">Reasoning:</h4>
                    <p className="text-sm text-secondary-foreground whitespace-pre-wrap">{result.reasoning}</p>
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
