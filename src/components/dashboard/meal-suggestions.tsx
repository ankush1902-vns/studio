"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { suggestMeals } from "@/app/actions";
import { Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  dietaryPreferences: z.string().min(3, "Please describe your preferences."),
  pastChoices: z.string().min(3, "Please describe your past choices."),
});

export function MealSuggestions() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreferences: "Vegetarian, prefers spicy food",
      pastChoices: "Liked pasta salad, disliked bland soups",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      try {
        const { suggestions } = await suggestMeals(values);
        setResult(suggestions);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "An error occurred",
          description: "Could not fetch meal suggestions. Please try again.",
        });
      }
    });
  }

  return (
    <Card className="h-full shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="text-primary" />
          AI Meal Suggestions
        </CardTitle>
        <CardDescription>Get personalized meal ideas based on your tastes.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="dietaryPreferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Preferences</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Vegetarian, no nuts" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pastChoices"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Past Likes/Dislikes</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Loved the curry, hated the stew" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate Suggestions
            </Button>
          </form>
        </Form>
        {result && (
            <div className="mt-6 rounded-lg border bg-secondary/50 p-4">
                <h4 className="font-semibold mb-2">Suggestions for you:</h4>
                <p className="text-sm text-secondary-foreground whitespace-pre-wrap">{result}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
