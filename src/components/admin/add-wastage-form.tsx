"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { menuItems } from "@/lib/data";
import { useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Utensils } from "lucide-react";

const formSchema = z.object({
  menuItemId: z
    .string({ required_error: "Please select a meal." })
    .min(1, "Please select a meal."),
  wastageQuantity: z.coerce
    .number({ required_error: "A quantity is required." })
    .min(0, "Quantity must be zero or more."),
});

export function AddWastageForm() {
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      menuItemId: "",
      wastageQuantity: 0,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore) return;

    const wastageData = {
      menuItemId: values.menuItemId,
      date: new Date().toISOString(),
      wastageQuantity: values.wastageQuantity,
    };

    const wastageCol = collection(firestore, 'wastageAnalytics');
    addDocumentNonBlocking(wastageCol, wastageData);
    
    toast({
      title: "Wastage Data Added",
      description: `Recorded ${values.wastageQuantity} wasted portions for ${menuItems.find(m => m.id === values.menuItemId)?.name}.`,
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Wastage Data</CardTitle>
        <CardDescription>
          Select a meal and enter the number of wasted portions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="menuItemId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meal</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <Utensils className="mr-2 h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Select a meal" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {menuItems.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="wastageQuantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Wasted Portions</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Add Data
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
