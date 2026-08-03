import { Router } from 'express';
import { createCRUD } from '../controllers/crudFactory';
import Collection from '../models/Collection';
import { protect } from '../middleware/auth';

const router = Router();
const crud = createCRUD(Collection, 'order');

router.get('/', crud.getAll);
router.get('/:id', crud.getOne);
router.post('/', protect, crud.create);
router.put('/:id', protect, crud.update);
router.delete('/:id', protect, crud.remove);
router.patch('/reorder', protect, crud.reorder);

export default router;
