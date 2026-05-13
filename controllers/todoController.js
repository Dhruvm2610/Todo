const Todo = require("../models/Todo");

//Creating a new todo

const createTodo = async (req, res) => {
    try {
        const todo = await Todo.create(req.body);
        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

//Getting all todos
const getTodos = async (req, res) => {
    try{
        const todos = await Todo.findAll();
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({error: error.message })
    }
};

//Getting a single todo by id 

const getTodoById = async (req, res) => {
    try{
        const todo = await Todo.findByPk(req.params.id);

        if(!todo){
            return res.status(404).json({message: "Todo not found"});
        } 
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

//Updating a todo by id 

const updateTodo = async (req, res) => {
    try{
        const todo = await Todo.findByPk(req.params.id);

        if(!todo){
            return res.status(404).json({message: "Todo not found"});
            }
        await todo.update(req.body);
        
        res.status(200).json(todo);
        } catch (error) {
            res.status(500).json({error: error.message});
        }
};

//Deleting a todo by id 

const deleteTodo = async (req,res) => {
    try{
        const todo = await Todo.findByPk(req.params.id);

        if(!todo){
            return res.status(404).json({message: "Todo not found"});
        }

        await todo.destroy();

        res.status(200).json({message: "Todo deleted successfully"});
    } catch (error){
        res.status(500).json({error: error.message});
    }
}

module.exports = {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo,   
};