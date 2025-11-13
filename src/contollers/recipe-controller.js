// @ts-nocheck
import { Router } from "express";
import { authGuard } from "../middleware/auth-middleware.js";
import recipeService from "../services/recipe-service.js";
import { getErrorMessage } from "../utils/error-utils.js";

const recipeController = Router();

recipeController.get("/", async (req, res) => {
    const query = req.query;
    try {
        const recipes = await recipeService.getAll(query);
        res.status(200).json(recipes);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

recipeController.post("/", authGuard, async (req, res) => {
    try {
        const newRecipe = await recipeService.create(
            req.body,
            req?.currUser?.id
        );
        if (!newRecipe) {
            throw new Error("Recipe was not created!");
        }
        res.status(200).json(newRecipe);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

recipeController.get("/:id", authGuard, async (req, res) => {
    try {
        const recipe = await recipeService.getOneById(
            req.params.id,
            req.currUser._id
        );
        res.status(200).json(recipe);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

recipeController.delete("/:id", authGuard, async (req, res) => {
    try {
        const recipe = await recipeService.deleteById(req.params.id);
        res.status(204).json(null);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

recipeController.put("/:id", authGuard, async (req, res) => {
    const entityId = req.params.id;
    try {
        const recipe = await recipeService.updateById(entityId, req.body);
        res.status(200).json(recipe);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

recipeController.get("/:id/recommend", authGuard, async (req, res) => {
    const entityId = req.params.id;
    try {
        await recipeService.isAmongRecommenders(entityId, req.currUser.id);
        const recipe = await recipeService.recommentById(
            entityId,
            req.currUser.id
        );
        res.status(200).json(recipe);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

export default recipeController;
