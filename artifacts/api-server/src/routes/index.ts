import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profilesRouter from "./profiles";
import friendshipsRouter from "./friendships";
import lfgRouter from "./lfg";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profilesRouter);
router.use(friendshipsRouter);
router.use(lfgRouter);

export default router;
