import express from 'express';
import { 
  createExpansionRequest, 
  getExpansionList, 
  applyForRole, 
  getApplicationsForFounder, 
  acceptApplicant, 
  rejectApplicant,
  getStartupTeam
} from '../controllers/expansionController.js';

const router = express.Router();

router.post('/create', createExpansionRequest);
router.get('/list', getExpansionList);
router.post('/apply', applyForRole);
router.get('/applications/:requestId?', getApplicationsForFounder);
router.post('/accept', acceptApplicant);
router.post('/reject', rejectApplicant);
router.get('/team', getStartupTeam);

export default router;
