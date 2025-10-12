import { Router } from "express";
import recipeService from "../services/recipe-service.js";
import authService from "../services/auth-service.js";
import { getErrorMessage } from "../utils/error-utils.js";

const homeController = Router();

homeController.get('/', async (req, res) => {
	const pageTitle = 'Home Page';
	try {
		const users = (await authService.getAllAccounts())?.length ?? 0;
		const recipes = (await recipeService.getAll())?.length ?? 0;
		res.status(200).json({
			users,
			recipes,
		});
    } catch (error) {
		res.status(400).json({errorMsg: getErrorMessage(error)});
	}
});

export default homeController;