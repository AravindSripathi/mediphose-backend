import { Router } from "express";
import ProjectController from "../controllers/ProjectController.js";


const router = Router();

router.post('/', ProjectController.createProject);
router.get('/', ProjectController.getAllProjects);
router.get('/:id', ProjectController.getProjectById);

export default router;