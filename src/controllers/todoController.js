const Todo = require("../models/todoModel");

exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll();
    res.json({ success: true, data: todos });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getTodosById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ success: false, error: "Todo not found" });
    }
    res.json({ success: true, data: todo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;

    if (!title) {
      return res
        .status(400)
        .json({ success: false, error: "Title is required" });
    }

    const todoId = await Todo.create({ title, description, status, priority });
    const todo = await Todo.findById(todoId);

    res.status(201).json({ success: true, data: todo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;
    if (!title) {
      return res
        .status(400)
        .json({ success: false, error: "Title is required" });
    }

    const affectedRows = await Todo.update(req.params.id, {
      title,
      description,
      status,
      priority,
    });

    if (affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Todo not found" });
    }

    const todo = await Todo.findById(req.params.id);
    res.json({ success: true, data: todo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const affectedRows = await Todo.delete(req.params.id);

    if (affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Todo not found" });
    }

    res.json({ success: true, message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getTodosByStatus = async (req,res) => {
    try {
        const { status } = req.params;
        const validStatuses = ['pending', 'inProgress', 'completed'];

        if(!validStatuses.includes(status)){
            res.status(400).json({ success: false, error: 'Invalid status' });
        }
        const todos = await Todo.findByStatus(status);
        res.json({ success: true, data: todos });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};