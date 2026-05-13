const express = require("express");
const router = express.Router();

const{
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo,
} = require("../controllers/todoController");

//CREATE 
router.post("/", createTodo);

//READ ALL 
router.get("/", getTodos);

//READ by ID 
router.get("/:id", getTodoById);

//UPDATE by ID 
router.put("/:id", updateTodo);

//DELETE by ID
router.delete("/:id", deleteTodo);

module.exports = router;