import cookieParser from 'cookie-parser';
import express from 'express';
import expressSession from 'express-session';
import { authMiddleware } from '../middleware/auth-middleware.js';
import { tempData } from '../middleware/temp-data-middleware.js';

export default function expressInit(app) {
    app.use('/static', express.static('src/public')); // sets up static folder

    app.use(express.urlencoded({extended: false})); // allows to easily read from body

    app.use(cookieParser()); // parses cookie values to object

    app.use(authMiddleware); // custom middleware

	app.use(expressSession({
        secret: process.env.SESSION_SECRET || 'amiSomeSessionSecret',
        resave: false,
        saveUninitialized: true,
        cookie: { secure: false }
    }));

    app.use(tempData); // allows for error handling without redirecting
}
