const express = require("express");
const db = require("./config/db");
require("./models/Todo");

const todoRoutes = require("./routes/todoRoutes");

const app = express();
app.use(express.json());

app.use("/todos", todoRoutes);

db.authenticate()
    .then(() => {
        console.log("Database connected successfully");
        return db.sync();
    })
    .then(() => {
        console.log("Tables created successfully");
    })
    .catch((err) => {
        console.log("Database error:", err);
    });

app.listen(3000, () => {
    console.log("server is running on port 3000");
});