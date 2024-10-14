// @ts-nocheck
import { model, Schema, Types } from "mongoose";
import { PLATFORM_LIST } from "../constants.js";

const gameSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required!'],
		minLength: [ 4, 'Name should be at least four characters!'],
    },
	image: {
        type: String,
        required: [true, 'Image is required!'],
		validate: [/^https?:\/\//, 'Image url should start with https:// or http://'],
    },
	price: {
        type: Number,
        required: [true, 'Price is required!'],
		min: [0, 'Price should be a positive number']
    },
	description: {
        type: String,
        required: [true, 'Description is required!'],
		minLength: [10, 'Description should be at least ten characters!'],
    },
	genre: {
        type: String,
        required: [true, 'Genre is required!'],
		minLength: [ 2, 'Genre should be at least two characters!'],
    },
	platform: {
        type: String,
		enum: PLATFORM_LIST,
        required: [true, 'platform is required!']
    },
	boughtBy: [
        {
            type: Types.ObjectId,
        	ref: 'User'
        }
    ],
    owner: {
        type: Types.ObjectId,
        ref: 'User'
    }
},
{
    toJSON: { virtuals: true }, // Include virtuals when converting to JSON
    toObject: { virtuals: true } // Include virtuals when converting to plain object
});


const Game = model('Game', gameSchema);

export default Game;