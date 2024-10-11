// @ts-nocheck
import express from 'express';
import handlebars from 'express-handlebars';
import mongoose from 'mongoose';
import routes from './routes.js';

const app = express();
// setup db
const url = 'mongodb://localhost:27017';
mongoose.connect(url, {dbName: 'volcanos'}) // TODO: change db name
    .then(() => console.log('Successfully connected to DB!'))
    .catch((err) => console.log(`Connection to DB failed: ${err}`));

// set view engine 
app.engine('hbs', handlebars.engine({
    extname: 'hbs'
}));
app.set('views', 'src/views');
app.set('view engine', 'hbs');

// middleware
app.use('/static', express.static('src/public'));
app.use(express.urlencoded({extended: false}));
app.use(routes);

app.listen(3000, ()=>{ console.log('Server is running on port http://localhost:3000')});