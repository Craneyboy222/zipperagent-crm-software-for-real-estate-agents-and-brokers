import express from 'express';
import propertiesRoutes from './properties';
import leadsRoutes from './leads';
import campaignsRoutes from './campaigns';
import newslettersRoutes from './newsletters';
import demosRoutes from './demos';
import analyticsRoutes from './analytics';

const router = express.Router();

router.use('/properties', propertiesRoutes);
router.use('/leads', leadsRoutes);
router.use('/campaigns', campaignsRoutes);
router.use('/newsletters', newslettersRoutes);
router.use('/demos', demosRoutes);
router.use('/analytics', analyticsRoutes);

export default router;