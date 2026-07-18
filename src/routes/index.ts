import { Router } from 'express';

import projectRoutes from './projectRoutes.js';
import resourceRoutes from './resourceRoutes.js'
import matchingRoutes from './matchingRoutes.js'


const router = Router();

router.use('/projects', projectRoutes);
router.use('/resources', resourceRoutes);
router.use('/projects', matchingRoutes);

export default router;