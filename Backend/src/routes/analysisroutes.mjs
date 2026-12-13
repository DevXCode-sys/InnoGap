import express from "express";
import { analyzeProblem } from "../controllers/analysisController.mjs"; // or .mjs if renamed
import { rateLimiter } from "../middlewares/rateLimiter.mjs"; // or .mjs if renamed

const router = express.Router();

router.post("/analysis", rateLimiter(), analyzeProblem);

export default router;