
import handlebars from 'express-handlebars';

export default function handlebarsInit(app) {
    app.engine('hbs', handlebars.engine({ // get view engine 
        extname: 'hbs',
        helpers: {}
    }));

    app.set('view engine', 'hbs'); // sets view engine and extentions
    app.set('views', './src/views'); // sets view default folder
}