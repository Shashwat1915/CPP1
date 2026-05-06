import React from "react";
import { useGetModelStats, getGetModelStatsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity } from "lucide-react";

export function ModelStatsDisplay() {
  const { data: stats, isLoading, isError } = useGetModelStats({ 
    query: { queryKey: getGetModelStatsQueryKey() } 
  });

  if (isLoading) {
    return <Skeleton className="h-24 w-full bg-muted/50" />;
  }

  if (isError || !stats) {
    return null;
  }

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  return (
    <Card className="bg-background border-muted rounded-none border-x-0 sm:border-x sm:rounded-md mt-12 mb-8">
      <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center text-primary">
          <Activity className="h-4 w-4 mr-2 animate-pulse" />
          <span className="uppercase tracking-widest font-bold">System Status: Active</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted-foreground">
          <div>
            <span className="uppercase mr-2">Model</span>
            <span className="text-foreground">{stats.model_name}</span>
          </div>
          <div>
            <span className="uppercase mr-2">R² Score</span>
            <span className="text-foreground">{stats.r2_score.toFixed(3)}</span>
          </div>
          <div>
            <span className="uppercase mr-2">RMSE</span>
            <span className="text-foreground">{formatter.format(stats.rmse)}</span>
          </div>
          <div>
            <span className="uppercase mr-2">MAE</span>
            <span className="text-foreground">{formatter.format(stats.mae)}</span>
          </div>
          <div>
            <span className="uppercase mr-2">Training Data</span>
            <span className="text-foreground">{stats.training_samples.toLocaleString()} records</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
