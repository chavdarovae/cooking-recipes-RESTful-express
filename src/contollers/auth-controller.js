// @ts-nocheck
import { Router } from "express";
import { AUTH_COOKIE_NAME, USER_ROLES } from "../constants.js";
import authService from "../services/auth-service.js";
import { getErrorMessage } from "../utils/error-utils.js";
import { authGuard } from "../middleware/auth-middleware.js";

const authController = Router();

/**
 * ownAccount
 */
authController.get("/ownAccount", async (req, res) => {
    if (!req?.currUser?.email) {
        return res.status(401).end();
    }
    try {
        const user = await authService.getOwnAccount(req?.currUser?.email);
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * allAccount
 */
authController.get("/accounts", authGuard, async (req, res) => {
    if (!req?.currUser?.email) {
        return res.status(401).end();
    }
    const query = req.query;
    try {
        const user = await authService.getAllAccounts(query);
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * getAccountById
 */
authController.get("/accounts/:id", authGuard, async (req, res) => {
    if (req?.currUser?.role !== USER_ROLES[USER_ROLES.length - 1]) {
        return res.status(403).end();
    }
    try {
        const user = await authService.getOneById(req.params.id);
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * updateAccountById
 */
authController.put("/accounts/:id", authGuard, async (req, res) => {
    if (req?.currUser?.role !== USER_ROLES[USER_ROLES.length - 1]) {
        return res.status(403).end();
    }
    const entityId = req.params.id;
    try {
        const user = await authService.updateOneById(entityId, req.body);
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * deleteAccountById
 */
authController.delete("/accounts/:id", authGuard, async (req, res) => {
    if (req?.currUser?.role !== USER_ROLES[USER_ROLES.length - 1]) {
        return res.status(403).end();
    }
    const entityId = req.params.id;
    try {
        const user = await authService.deleteOneById(entityId, req.body);
        res.status(200).json(null);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * Register
 */
authController.post("/register", async (req, res) => {
    // get input
    const { email, password, username } = req.body;

    try {
        const { newUser, token } = await authService.register(
            username,
            email,
            password
        );

        addTokenToCookie(AUTH_COOKIE_NAME, token, res);
        res.status(200).json(newUser);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * Login
 */
authController.post("/login", async (req, res) => {
    // get input
    const { email, password } = req.body;
    try {
        const { user, token } = await authService.login(email, password);
        addTokenToCookie(AUTH_COOKIE_NAME, token, res);
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ errorMsg: getErrorMessage(error) });
    }
});

/**
 * Logout
 */
authController.get("/logout", (req, res) => {
    res.clearCookie(AUTH_COOKIE_NAME);
    res.status(200).end();
});

/**
 * Dev paths
 */
authController.get("/isAuth", (req, res) => {
    res.json(req.user);
});

/**
 * Private functions
 */
function addTokenToCookie(cookieName, token, res) {
    res.cookie(AUTH_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: null,
        secure: false,
    });
}

export default authController;
