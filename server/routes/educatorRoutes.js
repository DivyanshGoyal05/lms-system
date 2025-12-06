import { requireAuth } from '@clerk/express';
import express from 'express';
import { addCourse, educatorDashboardData } from '../controllers/educatorController.js';

const educatorRouter = express.Router();

educatorRouter.get('/dashboard', requireAuth(), educatorDashboardData);
educatorRouter.post('/add-course', requireAuth(), addCourse);

export default educatorRouter;
