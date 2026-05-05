const Recipe = require("./models/Recipe");

const createCategory = async (req, res) => {
    try {
        const newCategory = await Category.create(req.body);
        res.status(201).json(newCategory);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}
const getAllRecipes = async (req, res) => {
    try {
        const { difficulty, isVegetarian,category,sort ,order,page,limit   } = req.query;
        const filter ={}

        if(difficulty){
            filter.difficulty = difficulty;
        }
        if(isVegetarian){
            filter.isVegetarian = !!isVegetarian;
        }
        if(category){
            filter.category = category;
        }
        const allRecipes = await Recipe.find().sort({sort : order ==='asc' ? 1 : -1});
        res.status(200).json(allRecipe);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}