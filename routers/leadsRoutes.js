import express from 'express';
import { getLeads, createLead } from '../controllers/leadsController.js';

const router = express.Router();

router.get('/leads', getLeads);
router.post('/leads', createLead);

export default router;