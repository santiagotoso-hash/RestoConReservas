import { Router } from "express";
import { credentialsService } from "../services/credentials.service";

const router = Router();

// router.get("/", credentialsService);

router.post("/", credentialsService);

// router.put("/:id", updateCredential);

// router.delete("/:id", deleteCredential);

export default router;
