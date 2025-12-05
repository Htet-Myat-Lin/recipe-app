import { Router } from 'express';
import {getUser} from "../controllers/user-controller";
import {requireAuth} from "../middleware/auth";
const router = Router();

router.get('/get-user', requireAuth, getUser);

export default router;