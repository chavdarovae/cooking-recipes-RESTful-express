// @ts-nocheck
import Game from "../models/Game.js";

const gameService = {
	getAll(query) {
		const filter = {};

		if (query?.name) {
			filter.name = { $regex: new RegExp(query?.name, 'i') };
		}
		if (query?.platform) {
			filter.platform = query?.platform; 
		}
		return Game.find(filter);
	},
	async getOneById(id, ownerId) {
		const game = await Game.findById(id).populate('boughtBy', 'owner').lean(); // populate is a query only method

        if (!game) {
            throw new Error('Game not found!');
        }
		if (ownerId && ownerId !== game?.owner?._id?.toString() ) {
			throw new Error('You are not authorised for this operation!');
		}

        return game;
	},
	create(game, ownerId) {
		return Game.create({ ...game, owner: ownerId });
	},
	updateById(id, game) {
		return Game.findByIdAndUpdate(id, game, { runValidators: true });
	},
	deleteById(id) {
		return Game.findByIdAndDelete(id);
	},
	buyGame(id, buyerId) {
		return Game.findOneAndUpdate({ _id: id }, { $addToSet: { boughtBy: buyerId } });
	},
	async isAmongBuyers(entityId, currUserId) {
		const game = await this.getOneById(entityId);
		if (currUserId === game?.owner?._id?.toString()) {
			throw new Error('You are not authorised for this operation!');
		}
		if (game?.boughtBy?.map(v => v._id.toString())?.includes(currUserId)) {
			throw new Error('You have already bought Game!');
		}
	}
}

export default gameService;

