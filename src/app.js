import "dotenv/config";
import express from "express";
import { db } from "./db/index.js";
import route from "./routes/route.js";
const app = express();
const PORT = process.env.PORT | 5000;
app.use(express.json());
app.use(route)

/*app.get("/", (req, res) => { return res.status(200).send("hello world")})*/

app.listen(PORT, _ => { console.log(`server is listen on port: ${PORT}`)})
