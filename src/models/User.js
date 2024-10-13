// @ts-nocheck
import bcrypt from "bcryptjs";
import { model, Schema } from "mongoose";
import { SALT_ROUNDS } from "../constants.js";



const userSchema = new Schema({
    username: {
        type: String,
        required: [true, 'Username is required!']
    },
    email: {
        type: String,
        required: [true, 'Email is required!']
    },
    password: {
        type: String,
        required: [true, 'Password is required!']
    }
});

// hash the password before save
userSchema.pre('save', async function () {
	const hash = await bcrypt.hash(this.password, SALT_ROUNDS);
	this.password = hash;
}); 

const User = model('User', userSchema);

export default User;