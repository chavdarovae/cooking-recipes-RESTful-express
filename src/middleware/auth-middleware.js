// @ts-nocheck
import { AUTH_COOKIE_NAME } from "../constants.js";
import jwt from "../lib/jwt.js";

export const authMiddlewar = async (req, res, next) => {
	const token = req.cookies[AUTH_COOKIE_NAME];
	if (!token) {
		return next();
	}

	// TODO: validate token
	try {
		const decodedToken = await jwt.verify(token, process.env.JWT_SECRET);
		req.user = decodedToken;
		req.isAuthUser = true;
		
		// allows the templates to see those variables
		res.locals.user = decodedToken;
		res.locals.isAuthUser = true;
	} catch (err) {
		res.clearCookie(AUTH_COOKIE_NAME);
		res.redirect('/auth/login');
	}
	next();
}

export const authGuard = async (req, res, next) => {
	if(!req.isAuthUser) {
		res.redirect('/auth/login');
	}
	newx();
}