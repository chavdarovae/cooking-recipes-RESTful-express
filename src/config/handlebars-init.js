
import handlebars from 'express-handlebars';
import eqHelper from '../views/helpers/eq-helper.js';
import getCountHelper from '../views/helpers/get-count-helper.js';
import isAmongArrHelper from '../views/helpers/is-among-arr-helper.js';
import isOwnerHelper from '../views/helpers/is-owner-helper.js';

export default function handlebarsInit(app) {
    app.engine('hbs', handlebars.engine({ // get view engine 
        extname: 'hbs',
        helpers: {
			getCountHelper: getCountHelper,
			isAmongArrHelper: isAmongArrHelper,
			eqHelper: eqHelper,
			isOwnerHelper: isOwnerHelper
		}
    }));

    app.set('view engine', 'hbs'); // sets view engine and extentions
    app.set('views', './src/views'); // sets view default folder
}