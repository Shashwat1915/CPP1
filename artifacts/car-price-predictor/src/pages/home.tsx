import React from "react";
import { PriceForm } from "@/components/price-form";
import { PriceResult } from "@/components/price-result";
import { ModelStatsDisplay } from "@/components/model-stats";
import { usePredictPrice } from "@workspace/api-client-react";
import { type PricePredictFormValues } from "@/lib/schemas";
import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Home() {
  const predictMutation = usePredictPrice();

  const handleSubmit = (values: PricePredictFormValues) => {
    predictMutation.mutate({
      data: {
        year: values.year,
        manufacturer: values.manufacturer,
        condition: values.condition,
        fuel: values.fuel,
        odometer: values.odometer,
        title_status: values.title_status,
        transmission: values.transmission,
        drive: values.drive,
        type: values.type,
        paint_color: values.paint_color
      }
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground pb-20">
      <div className="max-w-4xl mx-auto px-4 pt-12 md:pt-20">
        
        <header className="mb-12 border-b border-muted pb-8">
          <div className="flex items-center space-x-3 mb-2 text-primary font-mono text-sm tracking-widest uppercase font-bold">
            <div className="w-2 h-2 bg-primary animate-pulse" />
            <span>Terminal V1.0.4</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-mono font-bold tracking-tighter uppercase">
            Auto<span className="text-primary">Oracle</span>
          </h1>
          <p className="text-muted-foreground mt-4 font-mono max-w-xl">
            Algorithmic vehicle valuation engine. Enter parameters to compute real-time market value based on historical transaction data.
          </p>
        </header>

        <main>
          <div className="bg-card p-6 md:p-8 border border-border shadow-2xl relative">
            {/* Terminal corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/50" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/50" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/50" />
            
            <PriceForm onSubmit={handleSubmit} isPending={predictMutation.isPending} />
          </div>

          {predictMutation.isError && (
            <Alert variant="destructive" className="mt-8 bg-destructive/10 border-destructive text-destructive font-mono">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle className="uppercase tracking-widest font-bold">Valuation Error</AlertTitle>
              <AlertDescription>
                The system encountered an error processing the request. Please try again.
              </AlertDescription>
            </Alert>
          )}

          {predictMutation.isSuccess && predictMutation.data && (
            <PriceResult result={predictMutation.data} />
          )}

          <ModelStatsDisplay />
        </main>
      </div>
    </div>
  );
}
