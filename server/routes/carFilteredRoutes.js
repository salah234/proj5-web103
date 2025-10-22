import express from 'express';
import { 
  createCarFeatures, getCarFeatures, deleteCarFeature
} from '../controllers/carFilteredController.js';

const router = express.Router()


router.post('/', createCarFeatures);
router.get('/:carID', getCarFeatures);
router.delete('/:id', deleteCarFeature)

export default router;