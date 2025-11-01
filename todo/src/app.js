import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { todoRoutes } from "./routes/todo.routes.js";
const app = express();
app.use(bodyParser.json());
app.use(cors());
todoRoutes(app);

export default app;