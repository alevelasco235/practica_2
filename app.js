import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {test} from "./backend/controllers/controlador.js";
dotenv.config();
mongoose.connect(process.env.url)
.then(()=> console.log("Conecto correctamente"))
.catch((Error)=>console.log(Error))

const app = express();
app.use(cors());
app.listen(4000,()=>console.log("Listo"))
test();