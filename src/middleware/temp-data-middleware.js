export const tempData = (req, res, next) => {
	
    // sets error that lives for two http req cycles
    res.setError = (message) => {
        req.session.error = {
            message,
            reqCount: 0
        }
    }

    if(req.session?.error) {
        if(req.session.error.reqCount > 0) {
            req.session.error = null;
        } else {
            req.session.error.reqCount++;
			res.locals.errorMsg = req.session.error.message;
        }
    }

    next();
};