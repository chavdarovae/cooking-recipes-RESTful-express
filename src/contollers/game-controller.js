// @ts-nocheck
import { Router } from "express";
import { PLATFORM_LIST } from "../constants.js";
import { authGuard } from "../middleware/auth-middleware.js";
import gameService from "../services/game-service.js";
import { getErrorMessage } from "../utils/error-utils.js";

const gameController = Router();
const platformList = PLATFORM_LIST;

/**
 * Get all 
 */
gameController.get('/', async (req, res) => {
	const pageTitle = 'Game Catalog';
	try {
        const games = await gameService.getAll().lean(); //lean is a query only method, so it should happen before lean
		res.render('games', {
			pageTitle,
			games,
			platformList
		});
	} catch (error) {
		res.render('games', {
			pageTitle,
			errorMsg: getErrorMessage(error),
			platformList
		});
	}
});


/**
 * Get filtered
 */
gameController.get('/search', async (req, res) => {
	const query = req.query;
	const pageTitle = 'Game Search';
	try {
        const games = await gameService.getAll(req.query).lean(); //lean is a query only method, so it should happen before lean
		res.render('games/search', {
			pageTitle,
			games,
			query,
			platformList
		});
	} catch (error) {
		res.render('games/search', {
			pageTitle,
			errorMsg: getErrorMessage(error),
			query,
			platformList
		});
	}
});

/**
 * Create
 */
gameController.get('/create', authGuard,  (req, res) => {
	res.render('games/create', { pageTitle: 'Game create', platformList});
});

gameController.post('/create', authGuard, async (req, res) => {
	try {
        const game = await gameService.create(req.body, req?.currUser?.id);
		if (!game) {
            throw new Error('Game was not created!');
        }
		res.redirect('/games');
    } catch (error) {
		res.render('games/create', {
			pageTitle: 'Game create',
			errorMsg: getErrorMessage(error),
			platformList,
			game: req.body
		});
    }
});

/**
 * Details
 */
gameController.get('/:id/details', async (req, res) => {
	const {id} = req.params;
	
	try {
		const game = await gameService.getOneById(id);
		res.render('games/details', { 
			pageTitle: 'Game details',
			game
		});
	} catch (error) {
		res.setError(getErrorMessage(error));
		res.redirect('/games');
	}
});

/**
 * Edit
 */
gameController.get('/:id/edit', authGuard, async (req, res) => {
	const {id} = req.params;
	try {
		const game = await gameService.getOneById(id, req?.currUser?.id);
		res.render('games/edit', { 
			pageTitle: 'Game edit',
			game,
			isEditMode: true,
			platformList
		});
	} catch (error) {
		res.setError(getErrorMessage(error));
		res.redirect(`/games/${id}/details`);
	}
});

gameController.post('/:id/edit', authGuard, async (req, res) => {
	const {id} = req.params;
	try {
		await gameService.getOneById(id, req?.currUser?.id);
		await gameService.updateById(id, req.body);
		res.redirect(`/games/${id}/details`);
	} catch (error) {
		res.render('games/create', {
			pageTitle: 'Game edit',
			errorMsg: getErrorMessage(error),
			game: req.body
		});
	}
});

/**
 * Delete
 */
gameController.get('/:id/delete', authGuard, async (req, res) => {
	const {id} = req.params;
	try {
		await gameService.getOneById(id, req?.currUser?.id);
		await gameService.deleteById(id);
		res.redirect('/games');
	} catch (error) {
		res.setError(getErrorMessage(error));
		res.redirect(`/games/${id}/details`);
	}
});

/**
 * Vote
 */
gameController.get('/:id/buy', authGuard, async (req, res) => {
	const {id} = req.params;
	try {
		await gameService.isAmongBuyers(id, req?.currUser?.id);
		await gameService.buyGame(id, req?.currUser?.id);
	} catch (error) {
		res.setError(getErrorMessage(error));
	}
	res.redirect(`/games/${id}/details`);
});

export default gameController;