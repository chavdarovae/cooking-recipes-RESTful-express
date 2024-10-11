import { Router } from "express";
import homeController from "./contollers/home-controller.js";

const routes = Router();

// TODO: Add controllers
routes.use(homeController);

routes.all('*', (req, res) => {
    res.render('home/404', {pageTitle: 'Page not found'})
});

export default routes;