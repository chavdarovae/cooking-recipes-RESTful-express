import { Router } from "express";
import recipeService from "../services/recipe-service.js";
import { getErrorMessage } from "../utils/error-utils.js";

const homeController = Router();

homeController.get('/', async (req, res) => {
	const pageTitle = 'Home Page';
	try {
		const recipes = await recipeService.getAll().lean();
		res.render('home', { pageTitle , recipes})
    } catch (error) {
		res.render('home', {
			pageTitle,
			errorMsg: getErrorMessage(error),
		});
	}
});

export default homeController;