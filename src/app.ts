import express from 'express';
import { requestLogger } from './middleware/requestLogger.js';
import router from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { routeHandler } from './middleware/routerHandler.js';


const app = express();

app.use(express.json());

app.use(requestLogger);

app.use('/api', router);

app.use(routeHandler)

app.use(errorHandler);

export default app;

