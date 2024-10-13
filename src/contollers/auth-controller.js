// @ts-nocheck
import { Router } from "express";
import { AUTH_COOKIE_NAME } from "../constants.js";
import authService from "../services/auth-service.js";
import { getErrorMessage } from "../utils/error-utils.js";

const authController = Router();


// register 
authController.get('/register', (req, res) => {
    res.render('auth/register', { pageTitle: 'Registration Page' });
});

authController.post('/register', async(req, res) => {
	// get input 
	const {username, email, password, rePassword} = req.body;

	try {
		// call auth service register
		const token = await authService.register(username, email, password, rePassword);
		
		// add token to cookie
		res.cookie(AUTH_COOKIE_NAME, token);
		
		//redirect to home
		res.redirect('/');
	} catch (error) {
		res.status(422).render('auth/register', { pageTitle: 'Registration Page', errorMsg: getErrorMessage(error)});
	}
});


// login 

authController.get('/login', (req, res) => {
    res.render('auth/login', {pageTitle: 'Login Page'});
});


authController.post('/login', async (req, res) => {
	// get input 
	const {email, password} = req.body;
    try {
		// call auth service login
		const token = await authService.login(email, password);

		// add token to cookie
		res.cookie(AUTH_COOKIE_NAME, token);

		//redirect to home
		res.redirect('/');
	} catch (error) {
		res.status(422).render('auth/login', { pageTitle: 'Login Page', errorMsg: getErrorMessage(error), email });
	}
});


// logout
authController.get('/logout',(req, res) => {
	res.clearCookie(AUTH_COOKIE_NAME);
	res.redirect('/');
});


authController.get('/isAuth',(req, res) => {
	res.json(req.user);
});

export default authController;