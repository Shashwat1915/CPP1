import { z } from "zod";

export const pricePredictSchema = z.object({
  year: z.coerce.number().int().min(1991).max(2025),
  manufacturer: z.string().min(1),
  condition: z.string().min(1),
  fuel: z.string().min(1),
  odometer: z.coerce.number().int().min(0),
  title_status: z.string().min(1),
  transmission: z.string().min(1),
  drive: z.string().min(1),
  type: z.string().min(1),
  paint_color: z.string().min(1),
});

export type PricePredictFormValues = z.infer<typeof pricePredictSchema>;
