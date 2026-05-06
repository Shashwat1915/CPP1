import { Router, type IRouter } from "express";
import { predictCarPrice } from "../lib/predictor";
import { PredictPriceBody, PredictPriceResponse, GetModelStatsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/predict", async (req, res): Promise<void> => {
  const parsed = PredictPriceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const result = predictCarPrice(parsed.data);

  res.json(PredictPriceResponse.parse(result));
});

router.get("/model-stats", async (_req, res): Promise<void> => {
  const stats = GetModelStatsResponse.parse({
    model_name: "Random Forest Regressor",
    r2_score: 0.7779,
    rmse: 7085.34,
    mae: 3717.0,
    training_samples: 69478,
    features_used: [
      "car_age",
      "manufacturer",
      "condition",
      "fuel",
      "odometer",
      "title_status",
      "transmission",
      "drive",
      "type",
      "paint_color",
    ],
    best_performing_model: "Random Forest (R² = 0.778)",
  });

  res.json(stats);
});

export default router;
