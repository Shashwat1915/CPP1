import React, { useMemo } from "react";
import { type CarPriceEstimate } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Badge } from "@/components/ui/badge";

interface PriceResultProps {
  result: CarPriceEstimate;
}

export function PriceResult({ result }: PriceResultProps) {
  const breakdownData = useMemo(() => {
    const { breakdown } = result;
    return [
      { name: "Base", value: breakdown.base_price, fill: "hsl(var(--muted-foreground))" },
      { name: "Age", value: breakdown.age_adjustment, fill: breakdown.age_adjustment > 0 ? "hsl(var(--primary))" : "hsl(var(--destructive))" },
      { name: "Mileage", value: breakdown.mileage_adjustment, fill: breakdown.mileage_adjustment > 0 ? "hsl(var(--primary))" : "hsl(var(--destructive))" },
      { name: "Condition", value: breakdown.condition_adjustment, fill: breakdown.condition_adjustment > 0 ? "hsl(var(--primary))" : "hsl(var(--destructive))" },
      { name: "Brand", value: breakdown.brand_adjustment, fill: breakdown.brand_adjustment > 0 ? "hsl(var(--primary))" : "hsl(var(--destructive))" },
      { name: "Features", value: breakdown.features_adjustment, fill: breakdown.features_adjustment > 0 ? "hsl(var(--primary))" : "hsl(var(--destructive))" },
    ];
  }, [result]);

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out mt-12">
      <Card className="border-primary bg-background shadow-[0_0_15px_rgba(0,255,102,0.1)]">
        <CardContent className="p-8 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 pattern-diagonal-lines pattern-bg-transparent pattern-primary/10 pattern-size-4 opacity-50" />
          
          <Badge 
            variant="outline" 
            className={`absolute top-4 right-4 uppercase tracking-widest font-mono font-bold
              ${result.confidence === 'high' ? 'border-primary text-primary' : 
                result.confidence === 'medium' ? 'border-yellow-500 text-yellow-500' : 'border-destructive text-destructive'}`}
          >
            {result.confidence} Confidence
          </Badge>

          <p className="text-muted-foreground uppercase tracking-widest text-sm font-bold mb-2 relative z-10">Estimated Valuation</p>
          <h2 className="text-6xl md:text-7xl font-mono font-bold text-primary tracking-tighter drop-shadow-[0_0_10px_rgba(0,255,102,0.5)] relative z-10">
            {formatter.format(result.predicted_price)}
          </h2>
          
          <div className="mt-4 flex items-center justify-center space-x-4 relative z-10 w-full max-w-md">
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Low</p>
              <p className="font-mono text-lg">{formatter.format(result.price_low)}</p>
            </div>
            <div className="h-2 flex-grow bg-muted relative rounded-full overflow-hidden">
              <div className="absolute inset-y-0 left-1/4 right-1/4 bg-primary/30" />
              <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-primary transform -translate-x-1/2 shadow-[0_0_5px_rgba(0,255,102,1)]" />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">High</p>
              <p className="font-mono text-lg">{formatter.format(result.price_high)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 border-muted">
        <CardHeader>
          <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Valuation Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breakdownData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" vertical={false} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tick={{ fontFamily: 'var(--font-mono)', fontSize: 10 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" tickFormatter={(val) => `$${val/1000}k`} tick={{ fontFamily: 'var(--font-mono)', fontSize: 10 }} />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--muted)/0.3)' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', fontFamily: 'var(--font-mono)' }}
                  formatter={(value: number) => [formatter.format(value), "Value"]}
                />
                <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" />
                <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                  {breakdownData.map((entry, index) => (
                    <cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
