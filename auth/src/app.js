import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { authRoutes } from './routes/auth.routes.js';

const app = express();



app.use(bodyParser.json());
app.use(cors());
authRoutes(app);

export default app;