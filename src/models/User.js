// @ts-nocheck
import bcrypt from "bcryptjs";
import { model, Schema } from "mongoose";
import { SALT_ROUNDS, USER_ROLES } from "../constants.js";



const userSchema = new Schema({
    username: {
        type: String,
        required: [true, 'Username is required!'],
        minLength: [ 5, 'Username should be at least five characters long!'],
    },
    email: {
        type: String,
        required: [true, 'Email is required!'],
        minLength: [ 4, 'Email should be at least 4 character long!'],
    },
    password: {
        type: String,
        required: [true, 'Password is required!'],
		minLength: [ 4, 'Password should be at least four characters long!'],
    },
	role: {
        type: String,
        enum: USER_ROLES,
        required: [true, 'User role is required!'],
    },
});

// hash the password before save
userSchema.pre('save', async function () {
	const hash = await bcrypt.hash(this.password, SALT_ROUNDS);
	this.password = hash;
}); 

const User = model('User', userSchema);

export default User;