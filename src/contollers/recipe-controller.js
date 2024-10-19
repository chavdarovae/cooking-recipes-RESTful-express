// @ts-nocheck
import { Router } from "express";
import { authGuard } from "../middleware/auth-middleware.js";
import recipeService from "../services/recipe-service.js";
import { getErrorMessage } from "../utils/error-utils.js";

const recipeController = Router();

recipeController.get('/', async (req, res) => {
	const pageTitle = 'Recipe Catalog';
	try {
		const recipes = await recipeService.getAll().lean();
		res.render('recipes', {pageTitle, recipes})
	} catch (error) {
		res.render('recipes', {
			pageTitle,
			errorMsg: getErrorMessage(error),
		});
	}
});


recipeController.get('/search', async (req, res) => {
	const pageTitle = 'Recipe Search';
	const query = req.query;
	try {
		const recipes = await recipeService.getAll(query).lean();
		res.render('recipes/search', {pageTitle, recipes, query})
	} catch (error) {
		res.render('recipes/search', {
			pageTitle,
			errorMsg: getErrorMessage(error),
		});
	}
});

recipeController.get('/create', authGuard, (req, res) => {
	const pageTitle = 'Recipe create';
    res.render('recipes/create', { pageTitle})
});

recipeController.post('/create', authGuard, async (req, res) => {
	const pageTitle = 'Recipe create';
	try {
		const newRecipe = await recipeService.create(req.body, req?.currUser?.id);
		if (!newRecipe) {
            throw new Error('Recipe was not created!');
        }
		res.redirect('/recipes');
	} catch (error) {
		res.render('recipes/create', {
			pageTitle,
			errorMsg: getErrorMessage(error),
			recipe: req.body
		});
	}
});

recipeController.get('/:id/details', authGuard, async (req, res) => {
	const pageTitle = 'Recipe details';
	try {
		const recipe = await recipeService.getOneById(req.params.id, req.currUser._id);
		res.render('recipes/details', { pageTitle, recipe });
	} catch (error) {
		res.setError(getErrorMessage(error));
		res.redirect('/recipes');
	}
});

recipeController.get('/:id/delete', authGuard, async (req, res) => {
	try {
		const recipe = await recipeService.deleteById(req.params.id);
		res.redirect('/recipes');
	} catch (error) {
		res.setError(getErrorMessage(error));
		res.redirect('/recipes');
	}
});

recipeController.get('/:id/edit', authGuard, async (req, res) => {
	const pageTitle = 'Recipe edit';
	try {
		const recipe = await recipeService.getOneById(req.params.id);
		res.render('recipes/edit', { pageTitle, recipe});
	} catch (error) {
		res.setError(getErrorMessage(error));
		res.redirect('/recipes');
	}
});


recipeController.post('/:id/edit', authGuard, async (req, res) => {
	const pageTitle = 'Recipe edit';
	const entityId = req.params.id;
	try {
		const recipe = await recipeService.updateById(entityId, req.body);
		res.render('recipes/details', {pageTitle: 'Recipe details', recipe});
	} catch (error) {
		res.render('recipes/edit', {
			pageTitle,
			errorMsg: getErrorMessage(error),
			recipe: req.body
		});
	}
});


recipeController.get('/:id/recommend', authGuard, async (req, res) => {
	const entityId = req.params.id;
	try {
		await recipeService.isAmongRecommenders(entityId, req.currUser.id);
		const recipe = await recipeService.recommentById(entityId, req.currUser.id);
		res.render('recipes/details', {pageTitle: 'Recipe details', recipe});
	} catch (error) {
		res.render(`recipes/details`, {
			pageTitle: 'Recipe detail',
			errorMsg: getErrorMessage(error),
			recipe: req.body
		});
	}
});

export default recipeController;