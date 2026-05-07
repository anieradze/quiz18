const mongoose = require("mongoose");
const Recipe = require("./Recipe");

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
        },
        slug: {
            type: String,
            unique: true,
        },
        description: String,
    },
    {
        timestamps: true,
    }
);

categorySchema.pre('save', async function (next) {
    try {
        this.slug = this.name.trim().toLowerCase().replace(" ", '-');
        next();
    } catch (err) {
        next(err);
    }
});

categorySchema.pre("findOneAndDelete", async function (next) {
    try {
        const categoryId = this.getQuery()._id;
        await Recipe.deleteMany({category: categoryId});
        next();
    } catch (err) {
        next(err);
    }
});

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
