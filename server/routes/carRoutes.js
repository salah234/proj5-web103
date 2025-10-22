import express from 'express';
import { 
  createCar, getAllCars, getCarByID, patchUpdateCar, deleteCar 
} from '../controllers/carController.js';

const router = express.Router()


router.post('/', createCar);
router.get('/', getAllCars);
router.get('/:carID', getCarByID)
router.patch('/:carID', patchUpdateCar);
router.delete('/:carID', deleteCar)


export default router;