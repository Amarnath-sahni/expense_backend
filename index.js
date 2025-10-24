import  { connectdb }  from "./config/database.js";
import express from 'express';
import { userLogin, usersignup } from "./controllers/user.controller.js";

connectdb();
let app = express();

app.use('/api', usersignup)