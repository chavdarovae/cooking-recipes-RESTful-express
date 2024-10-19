import { Router } from "express";
import authController from "./contollers/auth-controller.js";
import homeController from "./contollers/home-controller.js";
import recipeController from "./contollers/recipe-controller.js";

const routes = Router();

// Add controllers
routes.use(homeController);
routes.use('/auth', authController);
routes.use('/recipes', recipeController);



// Add 404 handling
routes.all('*', (req, res) => {
    res.render('home/404', {pageTitle: 'Page not found'})
});

export default routes;