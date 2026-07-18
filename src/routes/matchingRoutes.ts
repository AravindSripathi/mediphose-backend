import { Router } from "express";
import MatchingController from "../controllers/MatchingController.js";


const router = Router();

router.get('/:id/match', MatchingController.matchUsers);

export default router;