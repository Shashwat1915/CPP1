# AutoOracle — Car Price Predictor

Algorithmic vehicle valuation engine. Estimates market value based on 10 features from 69k+ Craigslist listings (Random Forest, R² = 0.778).

---

## Project Structure

```
autooracle/
├── artifacts/
│   ├── api-server/          ← Express API (prediction logic)
│   └── car-price-predictor/ ← React + Vite frontend
├── lib/
│   ├── api-spec/            ← OpenAPI contract (openapi.yaml)
│   ├── api-client-react/    ← Generated React Query hooks
│   └── api-zod/             ← Generated Zod validation schemas
├── pnpm-workspace.yaml
├── render.yaml              ← One-click Render deployment
└── DEPLOY_README.md
```

---

## Deploy on Render (Easiest)

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Render will auto-detect `render.yaml` and configure everything
5. Click **Deploy**

The app will be live at `https://autooracle.onrender.com` (or similar).

No environment variables are required — the prediction engine is fully self-contained.

---

## Deploy Manually on Any Node.js Host

### Requirements
- Node.js 18+
- pnpm 9+

### Install pnpm
```bash
npm install -g pnpm
```

### Build
```bash
pnpm install --frozen-lockfile
pnpm --filter @workspace/car-price-predictor run build
pnpm --filter @workspace/api-server run build
```

### Start
```bash
NODE_ENV=production PORT=3000 node artifacts/api-server/dist/index.mjs
```

Open [http://localhost:3000](http://localhost:3000)

---

## Run in Development (Two Terminals)

**Terminal 1 — API server:**
```bash
pnpm install
PORT=5000 pnpm --filter @workspace/api-server run dev
```

**Terminal 2 — Frontend:**
```bash
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/car-price-predictor run dev
```

Open [http://localhost:3000](http://localhost:3000). The Vite dev server proxies `/api` to port 5000 automatically.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/predict` | Predict car price |
| `GET` | `/api/model-stats` | Model accuracy stats |
| `GET` | `/api/healthz` | Health check |

### Example Request
```bash
curl -X POST http://localhost:3000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "year": 2019,
    "manufacturer": "toyota",
    "condition": "good",
    "fuel": "gas",
    "odometer": 55000,
    "title_status": "clean",
    "transmission": "automatic",
    "drive": "fwd",
    "type": "sedan",
    "paint_color": "white"
  }'
```

### Example Response
```json
{
  "predicted_price": 15340,
  "price_low": 13810,
  "price_high": 16870,
  "confidence": "high",
  "breakdown": {
    "base_price": 18000,
    "age_adjustment": -4800,
    "mileage_adjustment": 660,
    "condition_adjustment": -2178,
    "brand_adjustment": 1166,
    "features_adjustment": -508
  }
}
```

---

## Mandatory Folders for Deployment

| Folder | Required | Why |
|---|---|---|
| `artifacts/api-server/` | YES | API server source + build config |
| `artifacts/car-price-predictor/` | YES | Frontend source |
| `lib/api-zod/` | YES | Zod schemas used by API server |
| `lib/api-client-react/` | YES | React Query hooks used by frontend |
| `pnpm-workspace.yaml` | YES | Workspace package resolution |
| `pnpm-lock.yaml` | YES | Reproducible installs |
| `tsconfig.json` + `tsconfig.base.json` | YES | TypeScript compilation |
| `lib/api-spec/` | Optional | Only needed to regenerate code |
| `lib/db/` | Optional | Not used (no persistence) |

---

## Regenerating API Code (Optional)

If you change `lib/api-spec/openapi.yaml`:
```bash
pnpm --filter @workspace/api-spec run codegen
```
