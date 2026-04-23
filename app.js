import express from 'express';
import 'dotenv/config';
import morgan from 'morgan';
import router from './routes/routes.js';
const app = express();


app.use(express.json());
app.use(morgan('dev'));
app.use('/api', router);


export default app;