import express from 'express';
import { 
  createOption, getAllOptions, getOptionByID, patchOption, deleteOption
} from '../controllers/optionsController.js';

const router = express.Router()


router.post('/', createOption);
router.get('/', getAllOptions);
router.get('/:optionID', getOptionByID)
router.patch('/:optionID', patchOption);
router.delete('/:optionID', deleteOption)

export default router;