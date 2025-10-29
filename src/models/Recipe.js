// @ts-nocheck
import { model, Schema, Types } from "mongoose";



const recipeSchema = new Schema({
    title: {
        type: String,
        required: [true, 'The title is required!'],
        minLength: [ 2, 'The title should be at least 2 characters long!'],
    },
	ingredients: {
        type: String,
        required: [true, 'The ingredients is required!'],
        minLength: [ 10, 'The ingredients should be at least 10 characters long!'],
		maxLength: [ 400, 'The description should be at most 200 characters long!'],
    },
	instructions: {
        type: String,
        required: [true, 'The instructions is required!'],
        minLength: [ 10, 'The instructions should be at least 10 characters long!'],
    },
	description: {
        type: String,
        required: [true, 'The description is required!'],
        minLength: [ 10, 'The description should be at least 10 characters long!'],
        maxLength: [ 100, 'The description should be at most 100 characters long!'],
    },
	image: {
        type: String,
		required: [true, 'The image is required!'],
		validate: [/^https?:\/\//, 'Image url should start with https:// or http://'],
    },
	recommendList: [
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

const Recipe = model('Recipe', recipeSchema);

export default Recipe;