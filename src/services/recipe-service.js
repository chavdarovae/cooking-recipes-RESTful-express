// @ts-nocheck

import Recipe from "../models/Recipe.js";
import mongoose from "mongoose";

const recipeService = {
    getAll(query) {
        const filter = {};

        if (query?.search) {
            filter.title = {
                $regex: new RegExp(query?.search.toLowerCase()),
                $options: "i",
            };
        }

        if (query?.owner) {
            filter.owner = new mongoose.Types.ObjectId(query?.owner);
        }

        return Recipe.find(filter);
    },
    async getOneById(id, ownerId) {
        const recipe = await Recipe.findById(id)
            .populate("recommendList", "owner")
            .lean(); // populate is a query only method

        if (!recipe) {
            throw new Error("This recipe was not found!");
        }
        if (ownerId && ownerId !== recipe?.owner?._id?.toString()) {
            throw new Error("You are not authorised for this operation!");
        }

        return recipe;
    },
    async create(recipe, ownerId) {
        return Recipe.create({ ...recipe, owner: ownerId });
    },
    async deleteById(id) {
        return Recipe.findByIdAndDelete(id);
    },
    async updateById(id, editedRecipe) {
        const { _id, owner, __v, ...cleanData } = editedRecipe;
        return Recipe.findByIdAndUpdate(id, cleanData, {
            new: true,
            runValidators: true,
        }).lean();
    },
    async recommentById(id, currUserId) {
        return Recipe.findByIdAndUpdate(
            { _id: id },
            { $addToSet: { recommendList: currUserId } },
            { new: true }
        ).lean();
    },
    async isAmongRecommenders(entityId, currUserId) {
        const recipe = await this.getOneById(entityId);
        if (currUserId === recipe?.owner?._id?.toString()) {
            throw new Error("You are not authorised for this operation!");
        }
        if (
            recipe?.recommendList
                ?.map((v) => v._id.toString())
                ?.includes(currUserId)
        ) {
            throw new Error("You have already recommended this recipe!");
        }
    },
};

export default recipeService;
