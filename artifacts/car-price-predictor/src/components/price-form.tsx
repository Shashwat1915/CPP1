import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pricePredictSchema, type PricePredictFormValues } from "@/lib/schemas";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { 
  MANUFACTURERS, CONDITIONS, FUELS, TITLE_STATUSES, 
  TRANSMISSIONS, DRIVES, TYPES, PAINT_COLORS 
} from "@/lib/constants";
import { Loader2 } from "lucide-react";

interface PriceFormProps {
  onSubmit: (values: PricePredictFormValues) => void;
  isPending: boolean;
}

export function PriceForm({ onSubmit, isPending }: PriceFormProps) {
  const form = useForm<PricePredictFormValues>({
    resolver: zodResolver(pricePredictSchema),
    defaultValues: {
      year: 2018,
      odometer: 50000,
      manufacturer: "toyota",
      condition: "excellent",
      fuel: "gas",
      title_status: "clean",
      transmission: "automatic",
      drive: "fwd",
      type: "sedan",
      paint_color: "silver"
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <h3 className="text-primary border-b border-primary/20 pb-2 uppercase tracking-widest text-sm font-bold">Vehicle Identity</h3>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Year</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="bg-background border-muted font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="manufacturer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Make</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Make" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {MANUFACTURERS.map((m) => (
                          <SelectItem key={m} value={m}>{m.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Body Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Body Type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TYPES.map((t) => (
                          <SelectItem key={t} value={t}>{t.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paint_color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Color</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Color" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {PAINT_COLORS.map((c) => (
                          <SelectItem key={c} value={c}>{c.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-primary border-b border-primary/20 pb-2 uppercase tracking-widest text-sm font-bold">Condition & History</h3>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="odometer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Odometer (mi)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} className="bg-background border-muted font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Condition</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Condition" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CONDITIONS.map((c) => (
                          <SelectItem key={c} value={c}>{c.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title_status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Title Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Title Status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TITLE_STATUSES.map((t) => (
                          <SelectItem key={t} value={t}>{t.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          
          <div className="space-y-6 md:col-span-2 border-t border-muted pt-6">
            <h3 className="text-primary border-b border-primary/20 pb-2 uppercase tracking-widest text-sm font-bold">Drivetrain</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="transmission"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Transmission</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Transmission" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TRANSMISSIONS.map((t) => (
                          <SelectItem key={t} value={t}>{t.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="drive"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Drive Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Drive" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {DRIVES.map((d) => (
                          <SelectItem key={d} value={d}>{d.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="fuel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground uppercase text-xs">Fuel Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-muted font-mono">
                          <SelectValue placeholder="Fuel" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {FUELS.map((f) => (
                          <SelectItem key={f} value={f}>{f.toUpperCase()}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={isPending} 
          className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-lg h-14"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Computing Valuation...
            </>
          ) : (
            "Run Analysis"
          )}
        </Button>
      </form>
    </Form>
  );
}
