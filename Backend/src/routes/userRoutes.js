import { Router } from "express";
import {registerUser} from "../controllers/UserController.js"
import {checkLoggedUser} from "../controllers/UserController.js"



const userRoutes = Router();

userRoutes.route("/register").post(registerUser);
userRoutes.route("/login").post(checkLoggedUser);

export { userRoutes };
