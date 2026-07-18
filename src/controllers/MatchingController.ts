import { NextFunction } from "express";
import MatchingService from "../services/MatchingService.js";


class MatchingController {
  // Method to handle matching logic
    async matchUsers(req: any, res: any, next: NextFunction): Promise<void> {
        try {

        const result = await MatchingService.matchingResource(req.params.id);

        res.status(200).json({
            success: true,
            data: result,
        });
        } catch (error) {
            next(error);
        }
    }
}

export default new MatchingController();