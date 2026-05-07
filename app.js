require("dotenv").config();

var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

const connectDB = require("./db");
connectDB();

var indexRouter = require("./routes/index");
const categoryRoutes = require("./routes/categoryRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

var app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        const duration = Date.now() - start;
        res.setHeader("X-Response-Time", `${duration}ms`);
    });
    next();
});

app.use("/", indexRouter);
app.use("/categories", categoryRoutes);
app.use("/recipes", recipeRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: err.message,
        });
    }
    if (err.name === "CastError") {
        return res.status(404).json({
            message: "Resource not found",
        });
    }
    res.status(500).json({
        message: "Internal server error",
    });
});

module.exports = app;
