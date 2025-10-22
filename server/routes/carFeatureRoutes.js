import express from 'express';
import { 
  createFeature, getAllFeatures, getFeatureByID, patchFeature, deleteFeature
} from '../controllers/carFeatureController.js';

const router = express.Router()


router.post('/', createFeature);
router.get('/', getAllFeatures);
router.get('/:featureID', getFeatureByID)
router.patch('/:featureID', patchFeature);
router.delete('/:featureID', deleteFeature)

export default router;