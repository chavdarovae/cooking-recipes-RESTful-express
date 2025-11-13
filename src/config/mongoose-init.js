import mongoose from "mongoose";

export default async function mongooseInit() {
    const dbUrl =
        process.env.DB_URL ||
        process.env.DB_URL_LOCAL ||
        "mongodb://localhost:27017";
    const dbName = process.env.DB_NAME || "cooking-recipes";

    mongoose
        .connect(dbUrl, { dbName })
        .then(() => console.log(`Successfully connected to ${dbName}`))
        .catch((err) => console.log(`Connection to ${dbName} failed: ${err}`));
}
