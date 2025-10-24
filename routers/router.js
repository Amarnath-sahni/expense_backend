import { Router } from "express";
import { userLogin, userProfile, usersignup } from "../controllers/user.controller.js";

let router = new Router();

router.use('./signup', usersignup)
router.use('./login', userLogin);
router.use('./profile', userProfile);