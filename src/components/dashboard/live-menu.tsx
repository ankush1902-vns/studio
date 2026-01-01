import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { menuItems } from "@/lib/data";
import { Leaf, Flame, Vegan } from "lucide-react";

export function LiveMenu() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline">Today's Live Menu</CardTitle>
        <CardDescription>What's cooking in the canteen right now.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8">
          {menuItems.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-start gap-4">
              <Image
                src={item.image.imageUrl}
                alt={item.name}
                width={150}
                height={100}
                className="rounded-lg object-cover aspect-[3/2] w-full sm:w-[150px] flex-shrink-0"
                data-ai-hint={item.image.imageHint}
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{item.name}</h3>
                  <Badge variant={item.type === 'non-veg' ? 'destructive' : 'secondary'} className="capitalize flex gap-1.5 items-center shrink-0">
                    {item.type === 'veg' && <Leaf className="h-3 w-3" />}
                    {item.type === 'non-veg' && <Flame className="h-3 w-3" />}
                    {item.type === 'vegan' && <Vegan className="h-3 w-3" />}
                    {item.type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                <Accordion type="single" collapsible className="w-full mt-2">
                  <AccordionItem value="item-1" className="border-none">
                    <AccordionTrigger className="text-sm py-1 hover:no-underline [&[data-state=open]>svg]:text-primary">
                      More details
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="text-xs text-muted-foreground space-y-2">
                        <p><strong>Ingredients:</strong> {item.ingredients.join(', ')}</p>
                        <div className="flex gap-4">
                          <span><strong>Calories:</strong> {item.nutrition.calories}kcal</span>
                          <span><strong>Protein:</strong> {item.nutrition.protein}g</span>
                          <span><strong>Carbs:</strong> {item.nutrition.carbs}g</span>
                          <span><strong>Fat:</strong> {item.nutrition.fat}g</span>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
