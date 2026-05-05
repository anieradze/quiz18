const Category = require("./models/Category");

const createRecipe = async (req, res) => {
    try {
        const newRecipe = await Recipe.create(req.body);
        res.status(201).json(newRecipe);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}

const getAllCategories = async (req, res) => {
    try {
        const allCategories = await Category.find();
        res.status(200).json(allCategory);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.find(req.params.id);
        if (!category) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(category);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}

const updateCategory = async (req, res) => {
    try {
        const updatedcategory = await Category.findByIdAndUpdate(
            req.params.id, req.body,
            {new: true, runValidators: true}
        );
        if(!updatedcategory) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(updatedCategory);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}

const deleteCategory = async (req, res) => {
    try {
        const deletedcategory = await Category.findByIdAndDelete(req.params.id);
        if(!deletedcategory) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(deletedcategory);
    } catch (err) {
        res.status(400).json({
            message: err.message,
        })
    }
}

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
}

