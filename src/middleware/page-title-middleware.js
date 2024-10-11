const pageTitleMiddleware = (title) => (req, res, next) => {
    res.locals.pageTitle = title || 'Home Page';
    next();
}

export default pageTitleMiddleware;