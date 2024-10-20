// @ts-nocheck
import 'dotenv/config';
import express from 'express';
import expressInit from './config/express-init.js';
import handlebarsInit from './config/handlebars-init.js';
import mongooseInit from './config/mongoose-init.js';
import routes from './routes.js';

const app = express();

const port = process.env.PORT || 3000;


mongooseInit(); // Setup DB
handlebarsInit(app); // Setup view engine
expressInit(app); // Setup express

app.use(routes); // Setup routing

app.listen(port, ()=> {console.log(`Server is running on port http://localhost:${port}`)});