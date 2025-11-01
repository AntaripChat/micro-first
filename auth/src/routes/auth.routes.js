import { signUp,login } from "../controller/auth.controller.js";
import { validateSignUp, validateLogin } from "../middleware/validateAuth.js";

export const authRoutes = (app) => {
    app.post("/signup",validateSignUp, signUp);
    app.post("/login",validateLogin, login);
}