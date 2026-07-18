import { Router } from "express";
import ResourceController from "../controllers/ResourceController.js";


const router = Router();

router.post('/', ResourceController.createResource);
router.get('/', ResourceController.getAllResources);
router.get('/:id', ResourceController.getResourceById);

export default router;