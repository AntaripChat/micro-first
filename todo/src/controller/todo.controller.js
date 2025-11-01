import { Todo } from "../model/todo.model.js";


export const createTodo = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;
    try {
    const newTodo = new Todo({ userId, title, description });
    await newTodo.save();
    res.status(201).json({ message: "Todo created successfully", todo: newTodo });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTodosByUser = async (req, res) => {
  const userId  = req.user.id;
  try {
    const todos = await Todo.find({ userId });
    res.status(200).json({ todos });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    const { title, description, completed } = req.body;
    try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      todoId,
        { title, description, completed, updatedAt: Date.now() },
        { new: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo updated successfully", todo: updatedTodo });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteTodo = async (req, res) => {
  const { todoId } = req.params;
    try {   
    const deletedTodo = await Todo.findByIdAndDelete(todoId);
    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};