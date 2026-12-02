import express from "express";
import path from "path";
import { authRoutes } from "./routes/auth.routes";
import { articlesRouter } from "./routes/articles.routes";

const app = express();

app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use(authRoutes);
app.use(articlesRouter);

export default app;