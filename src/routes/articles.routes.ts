import { Router } from "express";
import { ArticleController } from "../controllers/ArticleController";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
const controller = new ArticleController();

router.get("/articles", controller.list);
router.get("/articles/:id", controller.findById);
router.post("/articles", authMiddleware, controller.create);
router.put("/articles/:id", authMiddleware, controller.update);
router.delete("/articles/:id", authMiddleware, controller.delete);

export { router as articlesRouter };
