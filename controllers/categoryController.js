const Category = require("../models/Category");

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

const getAllCategories = async (req, res) => {
    try {
        const allCategories = await Category.find();
        res.status(200).json(allCategories);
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
        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id, req.body,
            {new: true, runValidators: true}
        );
        if(!updatedCategory) {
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
        const deletedCategory = await Category.findByIdAndDelete(req.params.id);
        if(!deleteCategory) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(deletedCategory);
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

