import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { authMiddleware } from '../middleware/auth-middleware.js';

export default function expressInit(app) {
	app.use(express.json()); // allows to easily read from body
	
	app.use(cors()); // allows everything

    app.use(cookieParser()); // parses cookie values to object

    app.use(authMiddleware); // custom middleware
}
