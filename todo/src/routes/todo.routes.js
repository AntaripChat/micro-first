import { createTodo,getTodosByUser,updateTodo,deleteTodo } from "../controller/todo.controller.js";
import verifyToken from "../middleware/auth.js";

export const todoRoutes = (app) => {
    app.post("/todos",verifyToken, createTodo);
    app.get("/todos/user/",verifyToken, getTodosByUser);
    app.put("/todos/:todoId",verifyToken, updateTodo);
    app.delete("/todos/:todoId",verifyToken, deleteTodo);
}