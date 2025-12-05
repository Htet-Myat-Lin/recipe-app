import { Router } from 'express';
import {signIn, signOut, signUp} from "../controllers/auth-controller";
import {validateUser} from "../middleware/validate-user";

const router= Router();

router.post('/sign-up', validateUser, signUp)
router.post('/sign-in', signIn)
router.get('/sign-out', signOut)

export default router;