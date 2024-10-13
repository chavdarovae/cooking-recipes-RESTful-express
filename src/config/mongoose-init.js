
import mongoose from 'mongoose';

export default async function mongooseInit() {
	const dbUrl = process.env.DB_ENV || 'mongodb://localhost:27017/';
	const dbName = process.env.DB_NAME || 'test';

	mongoose.connect(dbUrl, {dbName}) 
		.then(() => console.log(`Successfully connected to ${dbName}`))
		.catch((err) => console.log(`Connection to ${dbName} failed: ${err}`));
}