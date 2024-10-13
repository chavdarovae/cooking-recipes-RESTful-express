import { Router } from "express";
import authController from "./contollers/auth-controller.js";
import homeController from "./contollers/home-controller.js";

const routes = Router();

// Add controllers
routes.use(homeController);
routes.use('/auth', authController);



// Add 404 handling
routes.all('*', (req, res) => {
    res.render('home/404', {pageTitle: 'Page not found'})
});

export default routes;