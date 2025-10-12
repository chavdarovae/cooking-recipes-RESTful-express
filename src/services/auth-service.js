// @ts-nocheck
import bcrypt from "bcryptjs";
import jwt from "../lib/jwt.js";
import User from "../models/User.js";

const authService = {
	getOwnAccount: async (email) => {
		// get user from db
		const user = await User.findOne({email});

		// throw error if user does not exist
		if(!user) {
			throw new Error('No such registered user!');
		}

		return user;
	},
	getAllAccounts: async () => {
		// get user from db
		const accounts = await User.find();
	
		return accounts;
	},
	register: async (username, email, password) => {
		// Check for occupied username or email
		const user = await User.findOne({email});

		// throw error if user does not exist
		if(user) {
			throw new Error('Username already exisss!');
		}
		const newUser = await User.create({
			username,
			email,
			password,
			role: 'USER'
		});

		const token = await generateToken(newUser)

		return {newUser, token};
	},
	login: async (email, password) => {
		// get user from db
		const user = await User.findOne({email});

		// throw error if user does not exist
		if(!user) {
			throw new Error('No such registered user!');
		}

		// check password correct
		const isValidPass  = await bcrypt.compare(password, user.password);
		if (!isValidPass) {
			throw new Error('Incorrect password!');
		}
		const token = await generateToken(user)

		return {user, token};
	},
	logout: () => {

	},
}

async function generateToken (user) { // return token 
	// Generate token
	const payload  = {
		id: user._id,
		email: user.email,
		username: user.username,
		role: user.role
	};
	const headers = { expiresIn: '2h' };
	const token = await jwt.sign(payload, process.env.JWT_SECRET, headers);
	return token;
}

export default authService;

