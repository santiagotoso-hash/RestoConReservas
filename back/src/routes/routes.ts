import { Router } from "express";

import userRoutes from "./user.routes";
import credentialsRoutes from "./credentials.routes";
import reservationsRoutes from "./reservations.routes";

const router = Router();

router.use("/users", userRoutes);
router.use("/credentials", credentialsRoutes);
router.use("/reservations", reservationsRoutes);


export default router;
