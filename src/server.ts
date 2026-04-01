import express, { type Request, type Response } from "express";
import helmet from "helmet";

const app = express();
const PORT = Number(process.env.PORT) || 5001;

app.set("trust proxy", true);
app.use(helmet());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    ok: true,
    message: "Hello from Bun + Express",
    time: new Date().toISOString(),
  });
});

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ ok: true });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
