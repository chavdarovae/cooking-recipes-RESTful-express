// @ts-nocheck
import { AUTH_COOKIE_NAME } from "../constants.js";
import jwt from "../lib/jwt.js";

export const authMiddleware = async (req, res, next) => {
	const token = req.cookies[AUTH_COOKIE_NAME];
	if (!token) {
		return next();
	}

	// validate token
	try {
		const decodedToken = await jwt.verify(token, process.env.JWT_SECRET);
		req.currUser = decodedToken;
		req.isCurrUserAuth = true;

		// allows the templates to see those variables
		res.locals.currUser = decodedToken;
		res.locals.isCurrUserAuth = true;
	} catch (err) {
		res.clearCookie(AUTH_COOKIE_NAME);
		res.redirect('/auth/login');
	}
	next();
}

export const authGuard = async (req, res, next) => {
	if(!req.isCurrUserAuth) {
		res.redirect('/auth/login');
	}
	next();
}